import { TemplateConfig } from '../types';

export const businessTemplate: TemplateConfig = {
  id: 'business',
  name: 'Business Travel',
  tripStyles: ['business'],
  accentColor: '#6366f1',
  darkAccentColor: '#818cf8',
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
    'Business center and conference facilities available at hotel',
    'Airport transfers included for all segments',
  ],
  emphasis: 'Compact schedule with precise timings and transfers',
  description: 'Professional format for business trips with time-focused layout',
};
