import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { clients, reservations } from '@/db/schema';
import { eq, desc } from 'drizzle-orm';

export async function GET(
    request: NextRequest,
    context: { params: { id: string } }
) {
    try {
        const { id } = context.params;

        // Validate ID is a valid integer
        if (!id || isNaN(parseInt(id))) {
            return NextResponse.json(
                {
                    error: 'Valid ID is required',
                    code: 'INVALID_ID',
                },
                { status: 400 }
            );
        }

        const clientId = parseInt(id);

        // Get client by ID
        const client = await db
            .select()
            .from(clients)
            .where(eq(clients.id, clientId))
            .limit(1);

        if (client.length === 0) {
            return NextResponse.json(
                {
                    error: 'Client not found',
                    code: 'CLIENT_NOT_FOUND',
                },
                { status: 404 }
            );
        }

        // Get all reservations for this client, sorted by preferredDate DESC
        const clientReservations = await db
            .select()
            .from(reservations)
            .where(eq(reservations.clientId, clientId))
            .orderBy(desc(reservations.preferredDate));

        // Return client with nested reservations
        const clientWithReservations = {
            ...client[0],
            reservations: clientReservations,
        };

        return NextResponse.json(clientWithReservations, { status: 200 });
    } catch (error) {
        console.error('GET error:', error);
        return NextResponse.json(
            {
                error: 'Internal server error: ' + (error as Error).message,
            },
            { status: 500 }
        );
    }
}
