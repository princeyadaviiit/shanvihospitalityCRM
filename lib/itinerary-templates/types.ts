export type TripStyle =
  | 'honeymoon'
  | 'family'
  | 'business'
  | 'school-group'
  | 'road-trip'
  | 'visa';

export type TitleStyle = 'formal' | 'casual' | 'elegant';

export interface VisibleSections {
  dates: boolean;
  accommodation: boolean;
  activities: boolean;
  flights: boolean;
  inclusions: boolean;
  exclusions: boolean;
  pricing: boolean;
  notes: boolean;
  emergencyContacts?: boolean;
  vehicleDetails?: boolean;
  groupSize?: boolean;
}

export interface TemplateConfig {
  id: string;
  name: string;
  tripStyles?: TripStyle[];
  accentColor: string;
  darkAccentColor: string;
  titleStyle: TitleStyle;
  sectionOrder: string[];
  visibleSections: VisibleSections;
  defaultNotes?: string[];
  emphasis: string;
  description: string;
}

export interface TemplateRegistry {
  [key: string]: TemplateConfig;
}
