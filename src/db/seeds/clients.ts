import { db } from '@/db';
export const clients = sqliteTable('clients', { ... }); // This is just for context in seeds
import { clients as clientsTable } from '@/db/schema';

async function main() {
    const sampleClients = [
        {
            firstName: 'Ahmed',
            lastName: 'Alami',
            email: 'ahmed.alami@gmail.com',
            phone: '0661234567',
            createdAt: new Date().toISOString(),
        },
        {
            firstName: 'Fatima',
            lastName: 'Zahra',
            email: 'fatima.z@yahoo.fr',
            phone: '0662345678',
            createdAt: new Date().toISOString(),
        },
    ];

    await db.insert(clientsTable).values(sampleClients);
    console.log('✅ Clients seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});