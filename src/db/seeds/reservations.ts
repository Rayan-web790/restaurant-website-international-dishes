import { db } from '@/db';
import { reservations } from '@/db/schema';

async function main() {
    const sampleReservations = [
        {
            clientId: 1,
            service: 'table-4',
            preferredDate: new Date().toISOString(),
            status: 'confirmed',
            message: "Table près de la fenêtre si possible",
            createdAt: new Date().toISOString(),
        },
        {
            clientId: 2,
            service: 'table-2',
            preferredDate: new Date().toISOString(),
            status: 'pending',
            message: null,
            createdAt: new Date().toISOString(),
        },
    ];

    await db.insert(reservations).values(sampleReservations);
    console.log('✅ Reservations seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});