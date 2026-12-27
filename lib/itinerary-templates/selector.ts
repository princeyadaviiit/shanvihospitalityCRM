import { Itinerary, ItineraryDay, ItineraryLineItem, Lead } from '@prisma/client';
import { templateRegistry } from './index';
import { TripStyle } from './types';

type ItineraryWithRelations = Itinerary & {
  days: (ItineraryDay & {
    lineItems: ItineraryLineItem[];
  })[];
};

export function selectTemplate(
  itinerary: ItineraryWithRelations,
  lead?: Lead
): string {
  // Priority 1: Manual template choice (never override user's explicit selection)
  if (itinerary.templateId && templateRegistry[itinerary.templateId]) {
    return itinerary.templateId;
  }

  // Priority 2: Explicit tripStyle field
  if (itinerary.tripStyle) {
    const matchingTemplate = Object.values(templateRegistry).find(
      template => template.tripStyles?.includes(itinerary.tripStyle as TripStyle)
    );
    if (matchingTemplate) {
      return matchingTemplate.id;
    }
  }

  // Priority 3: Data signals - analyze itinerary and lead data

  // Signal: Children present → Family template
  if (itinerary.childrenCount && itinerary.childrenCount > 0) {
    return 'family';
  }

  // Signal: Title/destination contains honeymoon keywords
  const honeymoonKeywords = ['honeymoon', 'romantic', 'couple', 'wedding'];
  const titleLower = itinerary.title.toLowerCase();
  const destinationLower = itinerary.destination.toLowerCase();
  if (honeymoonKeywords.some(keyword =>
    titleLower.includes(keyword) || destinationLower.includes(keyword)
  )) {
    return 'honeymoon';
  }

  // Signal: Title contains visa/embassy keywords → Visa template
  const visaKeywords = ['visa', 'embassy', 'consulate', 'application'];
  if (visaKeywords.some(keyword => titleLower.includes(keyword))) {
    return 'visa';
  }

  // Signal: Title contains business keywords → Business template
  const businessKeywords = ['business', 'corporate', 'conference', 'meeting'];
  if (businessKeywords.some(keyword => titleLower.includes(keyword))) {
    return 'business';
  }

  // Signal: Title contains school/group keywords → School/Group template
  const groupKeywords = ['school', 'student', 'group', 'educational', 'college'];
  if (groupKeywords.some(keyword => titleLower.includes(keyword))) {
    return 'school-group';
  }

  // Signal: Multiple vehicle/transport line items → Road trip template
  const vehicleCount = itinerary.days.reduce((count, day) => {
    return count + day.lineItems.filter(item =>
      item.category === 'TRANSPORT' && item.vehicleType
    ).length;
  }, 0);

  // If more than 50% of days have transport with vehicle details, it's likely a road trip
  if (itinerary.days.length > 0 && vehicleCount >= itinerary.days.length * 0.5) {
    return 'road-trip';
  }

  // Signal: High pax count suggests group travel
  if (lead && lead.paxCount >= 10) {
    return 'school-group';
  }

  // Priority 4: Classic fallback for everything else
  return 'classic';
}
