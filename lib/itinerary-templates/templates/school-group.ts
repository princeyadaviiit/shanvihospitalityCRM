import { TemplateConfig } from '../types';

export const schoolGroupTemplate: TemplateConfig = {
  id: 'school-group',
  name: 'School or Group Trip',
  tripStyles: ['school-group'],
  accentColor: '#f59e0b',
  darkAccentColor: '#fbbf24',
  titleStyle: 'formal',
  sectionOrder: [
    'header',
    'tripFacts',
    'days',
    'accommodation',
    'flights',
    'inclusions',
    'exclusions',
    'notes',
  ],
  visibleSections: {
    dates: true,
    accommodation: true,
    activities: true,
    flights: true,
    inclusions: true,
    exclusions: true,
    pricing: false,
    notes: true,
    emergencyContacts: true,
    groupSize: true,
  },
  defaultNotes: [
    'Group coordinator details to be provided before departure',
    'Emergency contact information available 24/7',
    'All activities supervised by trained personnel',
  ],
  emphasis: 'Group size, timings, and emergency contacts',
  description: 'Structured format for educational trips and group tours with safety emphasis',
};
