/**
 * Template Selector Logic Tests
 * Tests the automatic template selection based on itinerary data
 */

import { selectTemplate } from '../lib/itinerary-templates/selector';
import { Itinerary, ItineraryDay, ItineraryLineItem, Lead } from '@prisma/client';

type ItineraryWithRelations = Itinerary & {
  days: (ItineraryDay & {
    lineItems: ItineraryLineItem[];
  })[];
};

function assert(condition: boolean, testName: string, detail?: any) {
  if (condition) {
    console.log(`✅ PASS: ${testName}`);
    return true;
  } else {
    console.error(`❌ FAIL: ${testName}`, detail || '');
    return false;
  }
}

export async function runTemplateSelectorTests() {
  console.log('====================================================');
  console.log('TEMPLATE SELECTOR UNIT TESTS');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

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

  // Test 1: Manual template choice takes priority
  console.log('Test Group: Manual Template Choice (Priority 1)');
  const result1 = assert(
    selectTemplate({ ...baseItinerary, templateId: 'honeymoon', childrenCount: 2 }) === 'honeymoon',
    'Manual template choice overrides all signals (even children present)'
  );
  passed += result1 ? 1 : 0;
  failed += result1 ? 0 : 1;

  const result2 = assert(
    selectTemplate({ ...baseItinerary, templateId: 'business', title: 'Honeymoon Trip' }) === 'business',
    'Manual template choice overrides title keywords'
  );
  passed += result2 ? 1 : 0;
  failed += result2 ? 0 : 1;

  // Test 2: Explicit tripStyle
  console.log('\nTest Group: Explicit tripStyle (Priority 2)');
  const result3 = assert(
    selectTemplate({ ...baseItinerary, tripStyle: 'honeymoon' }) === 'honeymoon',
    'tripStyle="honeymoon" selects honeymoon template'
  );
  passed += result3 ? 1 : 0;
  failed += result3 ? 0 : 1;

  const result4 = assert(
    selectTemplate({ ...baseItinerary, tripStyle: 'family' }) === 'family',
    'tripStyle="family" selects family template'
  );
  passed += result4 ? 1 : 0;
  failed += result4 ? 0 : 1;

  const result5 = assert(
    selectTemplate({ ...baseItinerary, tripStyle: 'visa' }) === 'visa',
    'tripStyle="visa" selects visa template'
  );
  passed += result5 ? 1 : 0;
  failed += result5 ? 0 : 1;

  // Test 3: Children signal
  console.log('\nTest Group: Data Signals - Children');
  const result6 = assert(
    selectTemplate({ ...baseItinerary, childrenCount: 2 }) === 'family',
    'Children present triggers family template'
  );
  passed += result6 ? 1 : 0;
  failed += result6 ? 0 : 1;

  const result7 = assert(
    selectTemplate({ ...baseItinerary, childrenCount: 0 }) === 'classic',
    'Zero children does not trigger family template'
  );
  passed += result7 ? 1 : 0;
  failed += result7 ? 0 : 1;

  // Test 4: Honeymoon keywords
  console.log('\nTest Group: Data Signals - Honeymoon Keywords');
  const result8 = assert(
    selectTemplate({ ...baseItinerary, title: 'Romantic Honeymoon in Maldives' }) === 'honeymoon',
    'Title with "honeymoon" keyword selects honeymoon template'
  );
  passed += result8 ? 1 : 0;
  failed += result8 ? 0 : 1;

  const result9 = assert(
    selectTemplate({ ...baseItinerary, title: 'Romantic Getaway' }) === 'honeymoon',
    'Title with "romantic" keyword selects honeymoon template'
  );
  passed += result9 ? 1 : 0;
  failed += result9 ? 0 : 1;

  const result10 = assert(
    selectTemplate({ ...baseItinerary, destination: 'Couple Special Package' }) === 'honeymoon',
    'Destination with "couple" keyword selects honeymoon template'
  );
  passed += result10 ? 1 : 0;
  failed += result10 ? 0 : 1;

  // Test 5: Visa keywords
  console.log('\nTest Group: Data Signals - Visa Keywords');
  const result11 = assert(
    selectTemplate({ ...baseItinerary, title: 'Visa Application Itinerary' }) === 'visa',
    'Title with "visa" keyword selects visa template'
  );
  passed += result11 ? 1 : 0;
  failed += result11 ? 0 : 1;

  const result12 = assert(
    selectTemplate({ ...baseItinerary, title: 'Embassy Submission Documents' }) === 'visa',
    'Title with "embassy" keyword selects visa template'
  );
  passed += result12 ? 1 : 0;
  failed += result12 ? 0 : 1;

  // Test 6: Business keywords
  console.log('\nTest Group: Data Signals - Business Keywords');
  const result13 = assert(
    selectTemplate({ ...baseItinerary, title: 'Business Trip to Mumbai' }) === 'business',
    'Title with "business" keyword selects business template'
  );
  passed += result13 ? 1 : 0;
  failed += result13 ? 0 : 1;

  const result14 = assert(
    selectTemplate({ ...baseItinerary, title: 'Corporate Conference' }) === 'business',
    'Title with "corporate" keyword selects business template'
  );
  passed += result14 ? 1 : 0;
  failed += result14 ? 0 : 1;

  // Test 7: School/Group keywords
  console.log('\nTest Group: Data Signals - School/Group Keywords');
  const result15 = assert(
    selectTemplate({ ...baseItinerary, title: 'School Educational Trip' }) === 'school-group',
    'Title with "school" keyword selects school-group template'
  );
  passed += result15 ? 1 : 0;
  failed += result15 ? 0 : 1;

  const result16 = assert(
    selectTemplate({ ...baseItinerary, title: 'Group Tour Package' }) === 'school-group',
    'Title with "group" keyword selects school-group template'
  );
  passed += result16 ? 1 : 0;
  failed += result16 ? 0 : 1;

  // Test 8: High pax count
  console.log('\nTest Group: Data Signals - High Pax Count');
  const result17 = assert(
    selectTemplate(baseItinerary, { ...baseLead, paxCount: 15 }) === 'school-group',
    'Pax count >= 10 triggers school-group template'
  );
  passed += result17 ? 1 : 0;
  failed += result17 ? 0 : 1;

  const result18 = assert(
    selectTemplate(baseItinerary, { ...baseLead, paxCount: 8 }) === 'classic',
    'Pax count < 10 does not trigger school-group template'
  );
  passed += result18 ? 1 : 0;
  failed += result18 ? 0 : 1;

  // Test 9: Classic fallback
  console.log('\nTest Group: Classic Fallback (Priority 4)');
  const result19 = assert(
    selectTemplate({ ...baseItinerary, title: 'Regular Trip to Goa' }) === 'classic',
    'No matching signals returns classic template'
  );
  passed += result19 ? 1 : 0;
  failed += result19 ? 0 : 1;

  // Test 10: Priority verification
  console.log('\nTest Group: Priority Order Verification');
  const result20 = assert(
    selectTemplate({
      ...baseItinerary,
      templateId: 'business',
      tripStyle: 'honeymoon',
      title: 'School Trip',
      childrenCount: 2,
    }, { ...baseLead, paxCount: 20 }) === 'business',
    'Manual choice (P1) beats tripStyle (P2), keywords (P3), and signals'
  );
  passed += result20 ? 1 : 0;
  failed += result20 ? 0 : 1;

  const result21 = assert(
    selectTemplate({
      ...baseItinerary,
      tripStyle: 'business',
      title: 'Honeymoon Trip',
      childrenCount: 2,
    }) === 'business',
    'tripStyle (P2) beats title keywords (P3) and children signal'
  );
  passed += result21 ? 1 : 0;
  failed += result21 ? 0 : 1;

  const result22 = assert(
    selectTemplate({
      ...baseItinerary,
      title: 'Honeymoon Trip',
      childrenCount: 2,
    }) === 'family',
    'Children signal (P3a) beats title keywords (P3b)'
  );
  passed += result22 ? 1 : 0;
  failed += result22 ? 0 : 1;

  console.log('\n====================================================');
  console.log(`TEMPLATE SELECTOR TESTS COMPLETE`);
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log('====================================================\n');

  return { success: failed === 0, passed, failed };
}

// Run if executed directly
if (require.main === module) {
  runTemplateSelectorTests().then((result) => {
    process.exit(result.success ? 0 : 1);
  });
}
