-- Add template-related fields to itineraries table
-- Migration: Add tripStyle and templateId for template-based document generation

-- Add tripStyle field (optional categorization: honeymoon, family, business, etc.)
ALTER TABLE itineraries ADD COLUMN trip_style VARCHAR(50);

-- Add templateId field (optional manual template selection)
ALTER TABLE itineraries ADD COLUMN template_id VARCHAR(50);

-- Create index for filtering by trip style
CREATE INDEX idx_itineraries_trip_style ON itineraries(trip_style);

-- Comments for documentation
COMMENT ON COLUMN itineraries.trip_style IS 'Trip category for automatic template selection: honeymoon, family, business, school-group, road-trip, visa';
COMMENT ON COLUMN itineraries.template_id IS 'Manual template choice - when set, overrides automatic selection';
