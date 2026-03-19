import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

// Clients table
export const clients = sqliteTable('clients', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  email: text('email').notNull().unique(),
  phone: text('phone').notNull(),
  dateOfBirth: text('date_of_birth'),
  createdAt: text('created_at').notNull(),
});

// Reservations table
export const reservations = sqliteTable('reservations', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  clientId: integer('client_id').notNull().references(() => clients.id),
  service: text('service').notNull(),
  preferredDate: text('preferred_date').notNull(),
  status: text('status').notNull().default('pending'),
  message: text('message'),
  createdAt: text('created_at').notNull(),
});

// Feedbacks table
export const feedbacks = sqliteTable('feedbacks', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  firstName: text('first_name').notNull(),
  lastName: text('last_name').notNull(),
  country: text('country').notNull(),
  rating: integer('rating').notNull(),
  comment: text('comment').notNull(),
  createdAt: text('created_at').notNull(),
});