import { TemplateConfig } from '../types';

export const visaTemplate: TemplateConfig = {
  id: 'visa',
  name: 'Visa Application',
  tripStyles: ['visa'],
  accentColor: '#0f172a',
  darkAccentColor: '#475569',
  titleStyle: 'formal',
  sectionOrder: [
    'header',
    'tripFacts',
    'days',
    'accommodation',
    'flights',
    'notes',
  ],
  visibleSections: {
    dates: true,
    accommodation: true,
    activities: true,
    flights: true,
    inclusions: false,
    exclusions: false,
    pricing: false,
    notes: true,
  },
  defaultNotes: [
    'This itinerary is for visa application purposes only',
    'All bookings subject to visa approval',
  ],
  emphasis: 'Formal date-wise schedule with stays, no pricing',
  description: 'Official format suitable for embassy visa applications',
};
