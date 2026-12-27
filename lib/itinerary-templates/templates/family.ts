import { TemplateConfig } from '../types';

export const familyTemplate: TemplateConfig = {
  id: 'family',
  name: 'Family Holiday',
  tripStyles: ['family'],
  accentColor: '#10b981',
  darkAccentColor: '#34d399',
  titleStyle: 'casual',
  sectionOrder: [
    'header',
    'tripFacts',
    'days',
    'accommodation',
    'flights',
    'inclusions',
    'exclusions',
    'pricing',
    'notes',
  ],
  visibleSections: {
    dates: true,
    accommodation: true,
    activities: true,
    flights: true,
    inclusions: true,
    exclusions: true,
    pricing: true,
    notes: true,
  },
  defaultNotes: [
    'Child-friendly activities scheduled with appropriate pacing',
    'Meal arrangements suitable for children available',
    'Extra beds and child care services can be arranged on request',
  ],
  emphasis: 'Family-friendly pacing with child-appropriate activities',
  description: 'Designed for families with children, emphasizing comfort and suitable activities',
};
