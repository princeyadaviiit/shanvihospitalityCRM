import { TemplateConfig } from '../types';

export const roadTripTemplate: TemplateConfig = {
  id: 'road-trip',
  name: 'Road Trip',
  tripStyles: ['road-trip'],
  accentColor: '#8b5cf6',
  darkAccentColor: '#a78bfa',
  titleStyle: 'casual',
  sectionOrder: [
    'header',
    'tripFacts',
    'days',
    'accommodation',
    'inclusions',
    'exclusions',
    'pricing',
    'notes',
  ],
  visibleSections: {
    dates: true,
    accommodation: true,
    activities: true,
    flights: false,
    inclusions: true,
    exclusions: true,
    pricing: true,
    notes: true,
    vehicleDetails: true,
  },
  defaultNotes: [
    'Vehicle type and specifications provided in inclusions',
    'Fuel and toll charges as per actuals',
    'Driver accommodation and meals included',
  ],
  emphasis: 'Vehicle details, transfers, and daily routes',
  description: 'Road journey focused format highlighting vehicle and route details',
};
