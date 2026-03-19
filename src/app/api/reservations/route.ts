import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { reservations, clients } from '@/db/schema';
import { eq } from 'drizzle-orm';

const VALID_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];
const VALID_SERVICES = ['table-2', 'table-4', 'table-6', 'table-8', 'groupe', 'emporter', 'information'];

const serviceLabels: { [key: string]: string } = {
    "table-2": "Table pour 2 personnes",
    "table-4": "Table pour 4 personnes",
    "table-6": "Table pour 6 personnes",
    "table-8": "Table pour 8+ personnes",
    "groupe": "Réservation groupe",
    "emporter": "À emporter",
    "information": "Demande d'information",
};

export async function GET(
    request: NextRequest,
    context: { params: { id: string } }
) {
    try {
        const id = context.params.id;

        if (!id || isNaN(parseInt(id))) {
            return NextResponse.json(
                { error: 'Valid ID is required', code: 'INVALID_ID' },
                { status: 400 }
            );
        }

        const result = await db
            .select({
                id: reservations.id,
                clientId: reservations.clientId,
                service: reservations.service,
                preferredDate: reservations.preferredDate,
                status: reservations.status,
                message: reservations.message,
                createdAt: reservations.createdAt,
                client: {
                    id: clients.id,
                    firstName: clients.firstName,
                    lastName: clients.lastName,
                    email: clients.email,
                    phone: clients.phone,
                    dateOfBirth: clients.dateOfBirth,
                    createdAt: clients.createdAt,
                },
            })
            .from(reservations)
            .innerJoin(clients, eq(reservations.clientId, clients.id))
            .where(eq(reservations.id, parseInt(id)))
            .limit(1);

        if (result.length === 0) {
            return NextResponse.json(
                { error: 'Reservation not found', code: 'NOT_FOUND' },
                { status: 404 }
            );
        }

        return NextResponse.json(result[0], { status: 200 });
    } catch (error) {
        console.error('GET error:', error);
        return NextResponse.json(
            { error: 'Internal server error: ' + (error as Error).message },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { clientInfo, service, preferredDate, message } = body;

        // Validate required fields
        if (!clientInfo?.firstName || !clientInfo?.lastName || !clientInfo?.email || !clientInfo?.phone || !service || !preferredDate) {
            return NextResponse.json(
                { error: 'Missing required fields', code: 'MISSING_FIELDS' },
                { status: 400 }
            );
        }

        // 1. Check if client exists or create new
        let clientId: number;
        const existingClient = await db
            .select()
            .from(clients)
            .where(eq(clients.email, clientInfo.email))
            .limit(1);

        if (existingClient.length > 0) {
            clientId = existingClient[0].id;
        } else {
            const newClient = await db
                .insert(clients)
                .values({
                    firstName: clientInfo.firstName,
                    lastName: clientInfo.lastName,
                    email: clientInfo.email,
                    phone: clientInfo.phone,
                    createdAt: new Date().toISOString(),
                })
                .returning();
            clientId = newClient[0].id;
        }

        // 2. Create reservation
        const newReservation = await db
            .insert(reservations)
            .values({
                clientId,
                service,
                preferredDate,
                message: message || null,
                status: 'pending',
                createdAt: new Date().toISOString(),
            })
            .returning();

        // 3. Send Notifications
        try {
            // a. Telegram Notification
            const { sendTelegramNotification } = await import('@/lib/telegram');
            await sendTelegramNotification({
                firstName: clientInfo.firstName,
                lastName: clientInfo.lastName,
                phone: clientInfo.phone,
                service,
                preferredDate,
                message,
            });

            // b. Email & WhatsApp (via existing notification service)
            // We call the existing /api/send-notification to reuse its logic
            try {
                const baseUrl = request.nextUrl.origin;
                await fetch(`${baseUrl}/api/send-notification`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        firstName: clientInfo.firstName,
                        lastName: clientInfo.lastName,
                        email: clientInfo.email,
                        phone: clientInfo.phone,
                        service,
                        preferredDate,
                        message,
                    }),
                });
            } catch (emailErr) {
                console.error('Failed to trigger email notification:', emailErr);
            }
        } catch (notifError) {
            console.error('Failed to send notifications:', notifError);
        }

        return NextResponse.json(newReservation[0], { status: 201 });
    } catch (error) {
        console.error('POST error:', error);
        return NextResponse.json(
            { error: 'Internal server error: ' + (error as Error).message },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: NextRequest,
    context: { params: { id: string } }
) {
    try {
        const id = context.params.id;

        if (!id || isNaN(parseInt(id))) {
            return NextResponse.json(
                { error: 'Valid ID is required', code: 'INVALID_ID' },
                { status: 400 }
            );
        }

        const body = await request.json();
        const { status, service, preferredDate, message } = body;

        // Validate status if provided
        if (status !== undefined && !VALID_STATUSES.includes(status)) {
            return NextResponse.json(
                {
                    error: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`,
                    code: 'INVALID_STATUS',
                },
                { status: 400 }
            );
        }

        // Validate service if provided
        if (service !== undefined && !VALID_SERVICES.includes(service)) {
            return NextResponse.json(
                {
                    error: `Invalid service. Must be one of: ${VALID_SERVICES.join(', ')}`,
                    code: 'INVALID_SERVICE',
                },
                { status: 400 }
            );
        }

        // Check if reservation exists
        const existingReservation = await db
            .select()
            .from(reservations)
            .where(eq(reservations.id, parseInt(id)))
            .limit(1);

        if (existingReservation.length === 0) {
            return NextResponse.json(
                { error: 'Reservation not found', code: 'NOT_FOUND' },
                { status: 404 }
            );
        }

        // Build update object with only provided fields
        const updates: any = {};
        if (status !== undefined) updates.status = status;
        if (service !== undefined) updates.service = service;
        if (preferredDate !== undefined) updates.preferredDate = preferredDate;
        if (message !== undefined) updates.message = message;

        // If no fields to update, return current record
        if (Object.keys(updates).length === 0) {
            return NextResponse.json(existingReservation[0], { status: 200 });
        }

        const updated = await db
            .update(reservations)
            .set(updates)
            .where(eq(reservations.id, parseInt(id)))
            .returning();

        return NextResponse.json(updated[0], { status: 200 });
    } catch (error) {
        console.error('PATCH error:', error);
        return NextResponse.json(
            { error: 'Internal server error: ' + (error as Error).message },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    context: { params: { id: string } }
) {
    try {
        const id = context.params.id;

        if (!id || isNaN(parseInt(id))) {
            return NextResponse.json(
                { error: 'Valid ID is required', code: 'INVALID_ID' },
                { status: 400 }
            );
        }

        // Check if reservation exists
        const existingReservation = await db
            .select()
            .from(reservations)
            .where(eq(reservations.id, parseInt(id)))
            .limit(1);

        if (existingReservation.length === 0) {
            return NextResponse.json(
                { error: 'Reservation not found', code: 'NOT_FOUND' },
                { status: 404 }
            );
        }

        const deleted = await db
            .delete(reservations)
            .where(eq(reservations.id, parseInt(id)))
            .returning();

        if (deleted.length === 0) {
            return NextResponse.json(
                { error: 'Failed to delete reservation', code: 'DELETE_FAILED' },
                { status: 500 }
            );
        }

        return NextResponse.json(
            {
                message: 'Reservation deleted successfully',
                reservation: deleted[0],
            },
            { status: 200 }
        );
    } catch (error) {
        console.error('DELETE error:', error);
        return NextResponse.json(
            { error: 'Internal server error: ' + (error as Error).message },
            { status: 500 }
        );
    }
}
