import { TemplateConfig } from '../itinerary-templates/types';

export interface CompanyInfo {
  name: string;
  gstNumber?: string;
  phone: string;
  email: string;
  address: string;
}

export interface TripFacts {
  destinations: string[];
  duration: string;
  travelers?: string;
  groupSize?: number;
  vehicleType?: string;
}

export interface ActivityItem {
  time?: string;
  description: string;
  cost?: number;
  category: string;
  notes?: string;
}

export interface DaySection {
  dayNumber: number;
  title: string;
  description?: string;
  activities: ActivityItem[];
}

export interface HotelSection {
  name: string;
  starRating?: number;
  address?: string;
  checkIn?: Date;
  checkOut?: Date;
  nights?: number;
  roomType?: string;
  mealPlan?: string;
}

export interface FlightSection {
  description: string;
  departureTime?: string;
  arrivalTime?: string;
}

export interface PricingSection {
  totalPrice: number;
  currency: string;
  formattedPrice: string;
}

export interface ItineraryDocument {
  header: {
    title: string;
    dateRange: string;
    company: CompanyInfo;
  };
  tripFacts: TripFacts;
  days: DaySection[];
  accommodations: HotelSection[];
  flights: FlightSection[];
  inclusions: string[];
  exclusions: string[];
  pricing: PricingSection;
  notes: string[];
  template: TemplateConfig;
  metadata: {
    generatedAt: Date;
    leadId: string;
    itineraryId: string;
  };
}
