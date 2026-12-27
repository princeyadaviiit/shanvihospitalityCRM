import { selectTemplate } from '../lib/itinerary-templates/selector';
import { Itinerary, ItineraryDay, ItineraryLineItem, Lead } from '@prisma/client';

type ItineraryWithRelations = Itinerary & {
  days: (ItineraryDay & {
    lineItems: ItineraryLineItem[];
  })[];
};

describe('Template Selection', () => {
  const baseItinerary: ItineraryWithRelations = {
    id: 'test-1',
    companyId: 'company-1',
    leadId: 'lead-1',
    title: 'Test Trip',
    destination: 'Test Destination',
    startDate: new Date('2026-09-01'),
    endDate: new Date('2026-09-07'),
    markup: 0,
    totalCost: 0,
    finalPrice: 0,
    currency: 'INR',
    adultsCount: 2,
    childrenCount: 0,
    childrenAges: null,
    tripStyle: null,
    templateId: null,
    inclusions: null,
    exclusions: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    days: [],
  };

  const baseLead: Lead = {
    id: 'lead-1',
    companyId: 'company-1',
    name: 'Test User',
    email: 'test@example.com',
    phone: '1234567890',
    destination: 'Test Destination',
    paxCount: 2,
    status: 'ENQUIRY',
    quotedPrice: 0,
    currency: 'INR',
    source: 'manual',
    assignedAgentId: null,
    createdById: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  describe('Priority 1: Manual Template Choice', () => {
    it('should return manually selected template when templateId is set', () => {
      const itinerary = {
        ...baseItinerary,
        templateId: 'honeymoon',
        childrenCount: 2, // Even with children, manual choice wins
      };
      expect(selectTemplate(itinerary)).toBe('honeymoon');
    });

    it('should ignore invalid templateId and fall through to other logic', () => {
      const itinerary = {
        ...baseItinerary,
        templateId: 'invalid-template-id',
        childrenCount: 1,
      };
      expect(selectTemplate(itinerary)).toBe('family');
    });
  });

  describe('Priority 2: Explicit tripStyle', () => {
    it('should select honeymoon template when tripStyle is honeymoon', () => {
      const itinerary = {
        ...baseItinerary,
        tripStyle: 'honeymoon',
      };
      expect(selectTemplate(itinerary)).toBe('honeymoon');
    });

    it('should select family template when tripStyle is family', () => {
      const itinerary = {
        ...baseItinerary,
        tripStyle: 'family',
      };
      expect(selectTemplate(itinerary)).toBe('family');
    });

    it('should select business template when tripStyle is business', () => {
      const itinerary = {
        ...baseItinerary,
        tripStyle: 'business',
      };
      expect(selectTemplate(itinerary)).toBe('business');
    });

    it('should select visa template when tripStyle is visa', () => {
      const itinerary = {
        ...baseItinerary,
        tripStyle: 'visa',
      };
      expect(selectTemplate(itinerary)).toBe('visa');
    });
  });

  describe('Priority 3: Data Signals - Children', () => {
    it('should select family template when children are present', () => {
      const itinerary = {
        ...baseItinerary,
        childrenCount: 2,
        childrenAges: JSON.stringify([5, 8]),
      };
      expect(selectTemplate(itinerary)).toBe('family');
    });

    it('should not select family template when childrenCount is 0', () => {
      const itinerary = {
        ...baseItinerary,
        childrenCount: 0,
      };
      expect(selectTemplate(itinerary)).toBe('classic');
    });
  });

  describe('Priority 3: Data Signals - Honeymoon Keywords', () => {
    it('should select honeymoon template when title contains "honeymoon"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Romantic Honeymoon in Maldives',
      };
      expect(selectTemplate(itinerary)).toBe('honeymoon');
    });

    it('should select honeymoon template when title contains "romantic"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Romantic Getaway to Paris',
      };
      expect(selectTemplate(itinerary)).toBe('honeymoon');
    });

    it('should select honeymoon template when destination contains honeymoon keyword', () => {
      const itinerary = {
        ...baseItinerary,
        destination: 'Couple Special Package - Goa',
      };
      expect(selectTemplate(itinerary)).toBe('honeymoon');
    });

    it('should be case-insensitive for honeymoon keywords', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'HONEYMOON PACKAGE',
      };
      expect(selectTemplate(itinerary)).toBe('honeymoon');
    });
  });

  describe('Priority 3: Data Signals - Visa Keywords', () => {
    it('should select visa template when title contains "visa"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Visa Application Itinerary',
      };
      expect(selectTemplate(itinerary)).toBe('visa');
    });

    it('should select visa template when title contains "embassy"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Embassy Submission Documents',
      };
      expect(selectTemplate(itinerary)).toBe('visa');
    });
  });

  describe('Priority 3: Data Signals - Business Keywords', () => {
    it('should select business template when title contains "business"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Business Trip to Mumbai',
      };
      expect(selectTemplate(itinerary)).toBe('business');
    });

    it('should select business template when title contains "corporate"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Corporate Conference Trip',
      };
      expect(selectTemplate(itinerary)).toBe('business');
    });

    it('should select business template when title contains "meeting"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Client Meeting in Delhi',
      };
      expect(selectTemplate(itinerary)).toBe('business');
    });
  });

  describe('Priority 3: Data Signals - School/Group Keywords', () => {
    it('should select school-group template when title contains "school"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'School Educational Trip',
      };
      expect(selectTemplate(itinerary)).toBe('school-group');
    });

    it('should select school-group template when title contains "student"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Student Exchange Program',
      };
      expect(selectTemplate(itinerary)).toBe('school-group');
    });

    it('should select school-group template when title contains "group"', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Group Tour Package',
      };
      expect(selectTemplate(itinerary)).toBe('school-group');
    });
  });

  describe('Priority 3: Data Signals - Road Trip Vehicle Pattern', () => {
    it('should select road-trip template when most days have transport with vehicle', () => {
      const itinerary: ItineraryWithRelations = {
        ...baseItinerary,
        days: [
          {
            id: 'day-1',
            itineraryId: 'test-1',
            dayNumber: 1,
            title: 'Day 1',
            description: 'First day',
            createdAt: new Date(),
            updatedAt: new Date(),
            lineItems: [
              {
                id: 'item-1',
                dayId: 'day-1',
                category: 'TRANSPORT',
                description: 'Delhi to Jaipur',
                cost: 5000,
                vehicleType: 'SUV',
                transferType: 'One Way',
                hotelName: null,
                hotelStarRating: null,
                mealPlan: null,
                roomType: null,
                checkInDate: null,
                checkOutDate: null,
                nightsCount: null,
                startTime: null,
                activityType: null,
                paxCount: null,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
            ],
          },
          {
            id: 'day-2',
            itineraryId: 'test-1',
            dayNumber: 2,
            title: 'Day 2',
            description: 'Second day',
            createdAt: new Date(),
            updatedAt: new Date(),
            lineItems: [
              {
                id: 'item-2',
                dayId: 'day-2',
                category: 'TRANSPORT',
                description: 'Jaipur to Udaipur',
                cost: 6000,
                vehicleType: 'Sedan',
                transferType: 'One Way',
                hotelName: null,
                hotelStarRating: null,
                mealPlan: null,
                roomType: null,
                checkInDate: null,
                checkOutDate: null,
                nightsCount: null,
                startTime: null,
                activityType: null,
                paxCount: null,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
            ],
          },
        ],
      };
      expect(selectTemplate(itinerary)).toBe('road-trip');
    });

    it('should not select road-trip when vehicle count is below threshold', () => {
      const itinerary: ItineraryWithRelations = {
        ...baseItinerary,
        days: [
          {
            id: 'day-1',
            itineraryId: 'test-1',
            dayNumber: 1,
            title: 'Day 1',
            description: 'First day',
            createdAt: new Date(),
            updatedAt: new Date(),
            lineItems: [
              {
                id: 'item-1',
                dayId: 'day-1',
                category: 'TRANSPORT',
                description: 'Airport transfer',
                cost: 2000,
                vehicleType: 'Sedan',
                transferType: 'One Way',
                hotelName: null,
                hotelStarRating: null,
                mealPlan: null,
                roomType: null,
                checkInDate: null,
                checkOutDate: null,
                nightsCount: null,
                startTime: null,
                activityType: null,
                paxCount: null,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
            ],
          },
          {
            id: 'day-2',
            itineraryId: 'test-1',
            dayNumber: 2,
            title: 'Day 2',
            description: 'Second day',
            createdAt: new Date(),
            updatedAt: new Date(),
            lineItems: [],
          },
          {
            id: 'day-3',
            itineraryId: 'test-1',
            dayNumber: 3,
            title: 'Day 3',
            description: 'Third day',
            createdAt: new Date(),
            updatedAt: new Date(),
            lineItems: [],
          },
        ],
      };
      expect(selectTemplate(itinerary)).toBe('classic');
    });
  });

  describe('Priority 3: Data Signals - High Pax Count', () => {
    it('should select school-group template when pax count is 10 or more', () => {
      const lead = {
        ...baseLead,
        paxCount: 15,
      };
      expect(selectTemplate(baseItinerary, lead)).toBe('school-group');
    });

    it('should not select school-group when pax count is below 10', () => {
      const lead = {
        ...baseLead,
        paxCount: 8,
      };
      expect(selectTemplate(baseItinerary, lead)).toBe('classic');
    });
  });

  describe('Priority 4: Classic Fallback', () => {
    it('should return classic template when no signals match', () => {
      const itinerary = {
        ...baseItinerary,
        title: 'Regular Trip to Goa',
        destination: 'Goa',
      };
      expect(selectTemplate(itinerary)).toBe('classic');
    });

    it('should return classic template when itinerary has minimal data', () => {
      expect(selectTemplate(baseItinerary)).toBe('classic');
    });
  });

  describe('Manual Choice Persistence', () => {
    it('should not override manual template choice even when data signals suggest otherwise', () => {
      const itinerary: ItineraryWithRelations = {
        ...baseItinerary,
        templateId: 'business',
        title: 'Honeymoon in Maldives',
        childrenCount: 2,
        days: [
          {
            id: 'day-1',
            itineraryId: 'test-1',
            dayNumber: 1,
            title: 'Day 1',
            description: 'First day',
            createdAt: new Date(),
            updatedAt: new Date(),
            lineItems: [
              {
                id: 'item-1',
                dayId: 'day-1',
                category: 'TRANSPORT',
                description: 'Road trip',
                cost: 5000,
                vehicleType: 'SUV',
                transferType: 'One Way',
                hotelName: null,
                hotelStarRating: null,
                mealPlan: null,
                roomType: null,
                checkInDate: null,
                checkOutDate: null,
                nightsCount: null,
                startTime: null,
                activityType: null,
                paxCount: null,
                createdAt: new Date(),
                updatedAt: new Date(),
              },
            ],
          },
        ],
      };
      const lead = {
        ...baseLead,
        paxCount: 20,
      };

      // Even though there are honeymoon keywords, children, vehicles, and high pax count,
      // manual choice of 'business' should persist
      expect(selectTemplate(itinerary, lead)).toBe('business');
    });
  });
});
