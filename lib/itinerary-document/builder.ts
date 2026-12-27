import { Itinerary, ItineraryDay, ItineraryLineItem, Lead, Company } from '@prisma/client';
import { getTemplate } from '../itinerary-templates';
import { selectTemplate } from '../itinerary-templates/selector';
import { SHANVI_COMPANY_INFO } from '../packages-data';
import {
  ItineraryDocument,
  CompanyInfo,
  TripFacts,
  DaySection,
  HotelSection,
  FlightSection,
  PricingSection,
  ActivityItem,
} from './model';

type ItineraryWithRelations = Itinerary & {
  days: (ItineraryDay & {
    lineItems: ItineraryLineItem[];
  })[];
  lead?: Lead;
  company?: Company;
};

function formatDateRange(startDate?: Date | null, endDate?: Date | null): string {
  if (!startDate && !endDate) {
    return 'Dates to be confirmed';
  }

  const options: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  };

  if (startDate && endDate) {
    return `${startDate.toLocaleDateString('en-US', options)} - ${endDate.toLocaleDateString('en-US', options)}`;
  }

  if (startDate) {
    return `From ${startDate.toLocaleDateString('en-US', options)}`;
  }

  return 'Dates to be confirmed';
}

function calculateDuration(startDate?: Date | null, endDate?: Date | null, daysCount?: number): string {
  if (daysCount) {
    const nights = daysCount - 1;
    return `${daysCount} Days / ${nights} Nights`;
  }

  if (startDate && endDate) {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    const nights = diffDays - 1;
    return `${diffDays} Days / ${nights} Nights`;
  }

  return 'Duration to be confirmed';
}

function formatCurrency(amount: number, currency: string): string {
  if (currency === 'INR') {
    return `INR ${amount.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
  } else if (currency === 'USD') {
    return `USD ${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }
  return `${currency} ${amount.toFixed(2)}`;
}

function getCompanyInfo(company?: Company): CompanyInfo {
  return {
    name: company?.name || SHANVI_COMPANY_INFO.name,
    gstNumber: company?.gstNumber || SHANVI_COMPANY_INFO.gstNumber,
    phone: SHANVI_COMPANY_INFO.primaryPhone,
    email: SHANVI_COMPANY_INFO.email,
    address: SHANVI_COMPANY_INFO.address.fullAddress,
  };
}

function extractHotels(itinerary: ItineraryWithRelations): HotelSection[] {
  const hotels: HotelSection[] = [];

  for (const day of itinerary.days) {
    for (const item of day.lineItems) {
      if (item.category === 'ACCOMMODATION' && item.hotelName) {
        hotels.push({
          name: item.hotelName,
          starRating: item.hotelStarRating || undefined,
          address: undefined,
          checkIn: item.checkInDate || undefined,
          checkOut: item.checkOutDate || undefined,
          nights: item.nightsCount || undefined,
          roomType: item.roomType || undefined,
          mealPlan: item.mealPlan || undefined,
        });
      }
    }
  }

  return hotels;
}

function extractFlights(itinerary: ItineraryWithRelations): FlightSection[] {
  const flights: FlightSection[] = [];

  for (const day of itinerary.days) {
    for (const item of day.lineItems) {
      if (item.category === 'TRANSPORT' && item.description.toLowerCase().includes('flight')) {
        flights.push({
          description: item.description,
          departureTime: item.startTime || undefined,
          arrivalTime: undefined,
        });
      }
    }
  }

  return flights;
}

function buildDaySections(itinerary: ItineraryWithRelations): DaySection[] {
  return itinerary.days.map((day) => {
    const activities: ActivityItem[] = day.lineItems.map((item) => ({
      time: item.startTime || undefined,
      description: item.description,
      category: item.category,
      notes: undefined,
      // CRITICAL: Never expose line item costs in client documents
    }));

    return {
      dayNumber: day.dayNumber,
      title: day.title,
      description: day.description || undefined,
      activities,
    };
  });
}

export function buildItineraryDocument(
  itinerary: ItineraryWithRelations,
  lead?: Lead
): ItineraryDocument {
  // Select appropriate template
  const templateId = selectTemplate(itinerary, lead);
  const template = getTemplate(templateId);

  // Build trip facts
  const travelers: string[] = [];
  if (itinerary.adultsCount && itinerary.adultsCount > 0) {
    travelers.push(`${itinerary.adultsCount} Adult${itinerary.adultsCount > 1 ? 's' : ''}`);
  }
  if (itinerary.childrenCount && itinerary.childrenCount > 0) {
    const ages = itinerary.childrenAges ? ` (Ages: ${itinerary.childrenAges})` : '';
    travelers.push(`${itinerary.childrenCount} Child${itinerary.childrenCount > 1 ? 'ren' : ''}${ages}`);
  }

  const tripFacts: TripFacts = {
    destinations: [itinerary.destination],
    duration: calculateDuration(itinerary.startDate, itinerary.endDate, itinerary.days.length),
    travelers: travelers.length > 0 ? travelers.join(', ') : undefined,
    groupSize: lead?.paxCount || undefined,
  };

  // Extract vehicle details for road trip template
  if (template.visibleSections.vehicleDetails) {
    const vehicles = itinerary.days.flatMap(day =>
      day.lineItems
        .filter(item => item.category === 'TRANSPORT' && item.vehicleType)
        .map(item => item.vehicleType)
    );
    if (vehicles.length > 0) {
      tripFacts.vehicleType = vehicles[0] || undefined;
    }
  }

  // Parse inclusions and exclusions
  const inclusions: string[] = itinerary.inclusions
    ? JSON.parse(itinerary.inclusions)
    : [];
  const exclusions: string[] = itinerary.exclusions
    ? JSON.parse(itinerary.exclusions)
    : [];

  // Build pricing section - ONLY show finalPrice, never totalCost or markup
  const pricing: PricingSection = {
    totalPrice: itinerary.finalPrice,
    currency: itinerary.currency,
    formattedPrice: formatCurrency(itinerary.finalPrice, itinerary.currency),
  };

  // Extract sections
  const days = buildDaySections(itinerary);
  const accommodations = extractHotels(itinerary);
  const flights = extractFlights(itinerary);

  // Build notes from template defaults
  const notes: string[] = [...(template.defaultNotes || [])];

  return {
    header: {
      title: itinerary.title,
      dateRange: formatDateRange(itinerary.startDate, itinerary.endDate),
      company: getCompanyInfo(itinerary.company),
    },
    tripFacts,
    days,
    accommodations,
    flights,
    inclusions,
    exclusions,
    pricing,
    notes,
    template,
    metadata: {
      generatedAt: new Date(),
      leadId: itinerary.leadId,
      itineraryId: itinerary.id,
    },
  };
}

export function shouldShowSection(
  document: ItineraryDocument,
  sectionName: keyof typeof document.template.visibleSections
): boolean {
  // Check template visibility setting
  if (!document.template.visibleSections[sectionName]) {
    return false;
  }

  // Hide empty sections
  switch (sectionName) {
    case 'accommodation':
      return document.accommodations.length > 0;
    case 'flights':
      return document.flights.length > 0;
    case 'inclusions':
      return document.inclusions.length > 0;
    case 'exclusions':
      return document.exclusions.length > 0;
    case 'notes':
      return document.notes.length > 0;
    case 'pricing':
      return document.pricing.totalPrice > 0;
    case 'activities':
      return document.days.some(day => day.activities.length > 0);
    default:
      return true;
  }
}
