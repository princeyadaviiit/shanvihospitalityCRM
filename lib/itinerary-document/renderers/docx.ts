import {
  Document,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  BorderStyle,
  convertInchesToTwip,
} from 'docx';
import { ItineraryDocument } from '../model';
import { shouldShowSection } from '../builder';

export async function generateDOCX(document: ItineraryDocument): Promise<Buffer> {
  const sections: Paragraph[] = [];

  // Helper to create styled heading
  const createHeading = (text: string, level: typeof HeadingLevel[keyof typeof HeadingLevel] = HeadingLevel.HEADING_1) => {
    return new Paragraph({
      text,
      heading: level,
      spacing: { before: 240, after: 120 },
    });
  };

  // Helper to create normal text
  const createText = (text: string, indent: number = 0) => {
    return new Paragraph({
      text,
      spacing: { before: 60, after: 60 },
      indent: { left: convertInchesToTwip(indent) },
    });
  };

  // Helper to create bullet point
  const createBullet = (text: string, indent: number = 0.5) => {
    return new Paragraph({
      text,
      bullet: { level: 0 },
      spacing: { before: 60, after: 60 },
      indent: { left: convertInchesToTwip(indent) },
    });
  };

  // Document Title
  sections.push(
    new Paragraph({
      children: [
        new TextRun({
          text: document.header.title,
          bold: true,
          size: 32,
          color: document.template.accentColor.replace('#', ''),
        }),
      ],
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
    })
  );

  // Date Range
  sections.push(
    new Paragraph({
      text: document.header.dateRange,
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
    })
  );

  // Company Info
  sections.push(
    new Paragraph({
      text: document.header.company.name,
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
    })
  );

  if (document.header.company.gstNumber) {
    sections.push(
      new Paragraph({
        text: `GST: ${document.header.company.gstNumber}`,
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
      })
    );
  }

  sections.push(
    new Paragraph({
      text: `${document.header.company.phone} | ${document.header.company.email}`,
      alignment: AlignmentType.CENTER,
      spacing: { after: 60 },
    })
  );

  sections.push(
    new Paragraph({
      text: document.header.company.address,
      alignment: AlignmentType.CENTER,
      spacing: { after: 240 },
      border: {
        bottom: {
          color: 'CCCCCC',
          space: 1,
          style: BorderStyle.SINGLE,
          size: 6,
        },
      },
    })
  );

  // Trip Overview
  sections.push(createHeading('Trip Overview', HeadingLevel.HEADING_1));
  sections.push(createText(`Duration: ${document.tripFacts.duration}`));
  sections.push(createText(`Destination: ${document.tripFacts.destinations.join(', ')}`));

  if (document.tripFacts.travelers) {
    sections.push(createText(`Travelers: ${document.tripFacts.travelers}`));
  }

  if (document.tripFacts.groupSize) {
    sections.push(createText(`Group Size: ${document.tripFacts.groupSize} persons`));
  }

  if (document.tripFacts.vehicleType) {
    sections.push(createText(`Vehicle: ${document.tripFacts.vehicleType}`));
  }

  // Render sections in template order
  for (const section of document.template.sectionOrder) {
    switch (section) {
      case 'days':
        if (document.days.length > 0) {
          sections.push(...renderDaysSection(document));
        }
        break;

      case 'accommodation':
        if (shouldShowSection(document, 'accommodation')) {
          sections.push(...renderAccommodationSection(document));
        }
        break;

      case 'flights':
        if (shouldShowSection(document, 'flights')) {
          sections.push(...renderFlightsSection(document));
        }
        break;

      case 'inclusions':
        if (shouldShowSection(document, 'inclusions')) {
          sections.push(...renderInclusionsSection(document));
        }
        break;

      case 'exclusions':
        if (shouldShowSection(document, 'exclusions')) {
          sections.push(...renderExclusionsSection(document));
        }
        break;

      case 'pricing':
        if (shouldShowSection(document, 'pricing')) {
          sections.push(...renderPricingSection(document));
        }
        break;

      case 'notes':
        if (shouldShowSection(document, 'notes')) {
          sections.push(...renderNotesSection(document));
        }
        break;
    }
  }

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(1),
              right: convertInchesToTwip(1),
              bottom: convertInchesToTwip(1),
              left: convertInchesToTwip(1),
            },
          },
        },
        children: sections,
      },
    ],
  });

  // Use Packer to convert to buffer
  const { Packer } = await import('docx');
  return await Packer.toBuffer(doc);
}

function renderDaysSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Day-by-Day Itinerary',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  for (const day of document.days) {
    paragraphs.push(
      new Paragraph({
        text: `Day ${day.dayNumber}: ${day.title}`,
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 180, after: 80 },
      })
    );

    if (day.description) {
      paragraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: day.description,
              italics: true,
            }),
          ],
          spacing: { before: 60, after: 120 },
        })
      );
    }

    for (const activity of day.activities) {
      const activityText = activity.time
        ? `${activity.time} - ${activity.description}`
        : activity.description;

      paragraphs.push(
        new Paragraph({
          text: activityText,
          bullet: { level: 0 },
          spacing: { before: 60, after: 60 },
          indent: { left: convertInchesToTwip(0.5) },
        })
      );
    }
  }

  return paragraphs;
}

function renderAccommodationSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Accommodation',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  for (const hotel of document.accommodations) {
    let hotelTitle = hotel.name;
    if (hotel.starRating) {
      hotelTitle += ` (${hotel.starRating}★)`;
    }

    paragraphs.push(
      new Paragraph({
        children: [
          new TextRun({
            text: hotelTitle,
            bold: true,
          }),
        ],
        spacing: { before: 120, after: 60 },
      })
    );

    if (hotel.roomType) {
      paragraphs.push(
        new Paragraph({
          text: `Room Type: ${hotel.roomType}`,
          spacing: { before: 60, after: 60 },
          indent: { left: convertInchesToTwip(0.5) },
        })
      );
    }

    if (hotel.mealPlan) {
      paragraphs.push(
        new Paragraph({
          text: `Meal Plan: ${hotel.mealPlan}`,
          spacing: { before: 60, after: 60 },
          indent: { left: convertInchesToTwip(0.5) },
        })
      );
    }

    if (hotel.nights) {
      paragraphs.push(
        new Paragraph({
          text: `Nights: ${hotel.nights}`,
          spacing: { before: 60, after: 60 },
          indent: { left: convertInchesToTwip(0.5) },
        })
      );
    }

    if (hotel.checkIn && hotel.checkOut) {
      paragraphs.push(
        new Paragraph({
          text: `Check-in: ${hotel.checkIn.toLocaleDateString()} | Check-out: ${hotel.checkOut.toLocaleDateString()}`,
          spacing: { before: 60, after: 60 },
          indent: { left: convertInchesToTwip(0.5) },
        })
      );
    }
  }

  return paragraphs;
}

function renderFlightsSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Flight Details',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  for (const flight of document.flights) {
    paragraphs.push(
      new Paragraph({
        text: flight.description,
        bullet: { level: 0 },
        spacing: { before: 60, after: 60 },
        indent: { left: convertInchesToTwip(0.5) },
      })
    );

    if (flight.departureTime) {
      paragraphs.push(
        new Paragraph({
          text: `Departure: ${flight.departureTime}`,
          spacing: { before: 60, after: 60 },
          indent: { left: convertInchesToTwip(0.75) },
        })
      );
    }
  }

  return paragraphs;
}

function renderInclusionsSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Inclusions',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  for (const inclusion of document.inclusions) {
    paragraphs.push(
      new Paragraph({
        text: `✓ ${inclusion}`,
        spacing: { before: 60, after: 60 },
        indent: { left: convertInchesToTwip(0.5) },
      })
    );
  }

  return paragraphs;
}

function renderExclusionsSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Exclusions',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  for (const exclusion of document.exclusions) {
    paragraphs.push(
      new Paragraph({
        text: `✗ ${exclusion}`,
        spacing: { before: 60, after: 60 },
        indent: { left: convertInchesToTwip(0.5) },
      })
    );
  }

  return paragraphs;
}

function renderPricingSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Package Price',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  // CRITICAL: Only show finalPrice, never totalCost or markup
  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: document.pricing.formattedPrice,
          bold: true,
          size: 28,
        }),
      ],
      spacing: { before: 60, after: 120 },
    })
  );

  paragraphs.push(
    new Paragraph({
      children: [
        new TextRun({
          text: '*Price subject to availability and confirmation',
          size: 18,
          italics: true,
        }),
      ],
      spacing: { before: 60, after: 60 },
    })
  );

  return paragraphs;
}

function renderNotesSection(document: ItineraryDocument): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(
    new Paragraph({
      text: 'Important Notes',
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 240, after: 120 },
    })
  );

  for (const note of document.notes) {
    paragraphs.push(
      new Paragraph({
        text: note,
        bullet: { level: 0 },
        spacing: { before: 60, after: 60 },
        indent: { left: convertInchesToTwip(0.5) },
      })
    );
  }

  return paragraphs;
}
