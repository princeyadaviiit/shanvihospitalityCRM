import { classicTemplate } from './templates/classic';
import { honeymoonTemplate } from './templates/honeymoon';
import { familyTemplate } from './templates/family';
import { businessTemplate } from './templates/business';
import { schoolGroupTemplate } from './templates/school-group';
import { roadTripTemplate } from './templates/road-trip';
import { visaTemplate } from './templates/visa';
import { TemplateRegistry } from './types';

export const templateRegistry: TemplateRegistry = {
  classic: classicTemplate,
  honeymoon: honeymoonTemplate,
  family: familyTemplate,
  business: businessTemplate,
  'school-group': schoolGroupTemplate,
  'road-trip': roadTripTemplate,
  visa: visaTemplate,
};

export function getTemplate(templateId: string) {
  return templateRegistry[templateId] || templateRegistry.classic;
}

export function getAllTemplates() {
  return Object.values(templateRegistry);
}

export { classicTemplate, honeymoonTemplate, familyTemplate, businessTemplate, schoolGroupTemplate, roadTripTemplate, visaTemplate };
export * from './types';
export { selectTemplate } from './selector';
