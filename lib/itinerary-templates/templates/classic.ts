import { TemplateConfig } from '../types';

export const classicTemplate: TemplateConfig = {
  id: 'classic',
  name: 'Classic',
  accentColor: '#2563eb',
  darkAccentColor: '#3b82f6',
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
  emphasis: 'Balanced day-by-day plan with all essential details',
  description: 'A comprehensive itinerary format suitable for most trip types',
};
