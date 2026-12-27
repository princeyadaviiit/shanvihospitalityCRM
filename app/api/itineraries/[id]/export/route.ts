import { NextRequest, NextResponse } from 'next/server';
import { authenticateRequest } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { buildItineraryDocument, generatePDF, generateDOCX } from '@/lib/itinerary-document';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await authenticateRequest(request, ['admin', 'staff_agent', 'accounts']);
  if (!auth.success) {
    return auth.response;
  }

  const { id: itineraryId } = await params;
  const { companyId, user, role } = auth.context;

  // Get query parameters
  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format') || 'pdf';
  const templateId = searchParams.get('template') || undefined;

  // Validate format
  if (!['pdf', 'docx'].includes(format)) {
    return NextResponse.json(
      { error: 'Invalid format. Must be "pdf" or "docx"' },
      { status: 400 }
    );
  }

  // Verify itinerary belongs to this tenant
  const itinerary = await prisma.itinerary.findFirst({
    where: { id: itineraryId, companyId },
    include: {
      company: true,
      lead: {
        include: {
          assignedAgent: true,
        },
      },
      days: {
        include: {
          lineItems: true,
        },
        orderBy: {
          dayNumber: 'asc',
        },
      },
      booking: true,
    },
  });

  if (!itinerary) {
    return NextResponse.json({ error: 'Itinerary not found' }, { status: 404 });
  }

  // RBAC: Staff agent can only export itineraries for their own assigned leads
  if (role === 'staff_agent' && itinerary.lead.assignedAgentId !== user.id) {
    return NextResponse.json(
      { error: 'Forbidden: You do not have permission to export this itinerary' },
      { status: 403 }
    );
  }

  try {
    // Apply manual template override if provided
    const itineraryWithTemplate = {
      ...itinerary,
      templateId: templateId || itinerary.templateId,
    };

    // Build document model (uses template selection automatically)
    const document = buildItineraryDocument(itineraryWithTemplate, itinerary.lead);

    // Generate file based on format
    let buffer: Buffer;
    let contentType: string;
    let extension: string;

    if (format === 'docx') {
      buffer = await generateDOCX(document);
      contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      extension = 'docx';
    } else {
      buffer = await generatePDF(document);
      contentType = 'application/pdf';
      extension = 'pdf';
    }

    // Create sanitized filename
    const sanitizeName = (str: string) => str.replace(/[^a-zA-Z0-9-_]/g, '_');
    const filename = `Itinerary-${sanitizeName(itinerary.lead.name)}-${sanitizeName(itinerary.destination)}.${extension}`;

    return new NextResponse(buffer as any, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error(`Error generating ${format.toUpperCase()}:`, error);
    return NextResponse.json(
      { error: `Failed to generate itinerary ${format.toUpperCase()}` },
      { status: 500 }
    );
  }
}
