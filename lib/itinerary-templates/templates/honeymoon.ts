import { TemplateConfig } from '../types';

export const honeymoonTemplate: TemplateConfig = {
  id: 'honeymoon',
  name: 'Honeymoon',
  tripStyles: ['honeymoon'],
  accentColor: '#ec4899',
  darkAccentColor: '#f472b6',
  titleStyle: 'elegant',
  sectionOrder: [
    'header',
    'tripFacts',
    'accommodation',
    'days',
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
    'Special arrangements for honeymooners available on request',
    'Romantic dining experiences can be arranged at select properties',
  ],
  emphasis: 'Romantic accommodations and relaxed experiences',
  description: 'Elegant layout emphasizing stays and special experiences for couples',
};
