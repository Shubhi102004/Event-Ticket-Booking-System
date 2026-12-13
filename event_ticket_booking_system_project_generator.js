const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(process.cwd(), 'event-ticket-booking-system');
const fence = String.fromCharCode(96, 96, 96);

const files = {
  '.gitignore': `node_modules
dist
build
coverage
.env
*.sqlite
*.sqlite-journal
.DS_Store
`,

  'package.json': JSON.stringify(
    {
      name: 'event-ticket-booking-system',
      version: '1.0.0',
      private: true,
      scripts: {
        'install:all': 'npm install --prefix backend && npm install --prefix frontend',
        'dev:backend': 'npm run dev --prefix backend',
        'dev:frontend': 'npm run dev --prefix frontend',
        'test:backend': 'npm test --prefix backend',
        'build:all': 'npm run build --prefix backend && npm run build --prefix frontend'
      }
    },
    null,
    2
  ),

  'prompts/.gitkeep': '',

  'README.md': `# Event Ticket Booking System

A full-stack Event Ticket Booking System built with **Node.js**, **TypeScript**, **Express**, **SQLite**, **JWT**, **Jest + Supertest**, **React**, **HTML5**, **CSS3**, and **Tailwind CSS**.

## Features

- **Authentication & Authorization**: User registration, login, password hashing with bcrypt, JWT-protected endpoints, and role-based access control (\`user\` and \`admin\`).
- **Event Management (Admin)**: Create, update, delete events, add seats, and enforce unique event codes.
- **Discovery & Search**: Browse upcoming events and filter by name, venue, category, date range, and price range.
- **Ticket Booking & Cancellation**: Real-time seat validation, prevention of booking past events, historical total price snapshots, and owner-only cancellation before event start with automatic seat restoration.
- **Automated TDD Test Suite**: Comprehensive Jest + Supertest tests covering authentication, event CRUD/search, booking rules, and cancellation edge cases.

## Tech Stack

- **Backend**: Node.js, TypeScript, Express, SQLite (\`sql.js\` persisted to disk), JWT, bcryptjs
- **Testing**: Jest, ts-jest, Supertest
- **Frontend**: React 18, Vite, HTML5, CSS3, Tailwind CSS, Lucide Icons

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | \`/api/auth/register\` | Public | Register a new user |
| POST | \`/api/auth/login\` | Public | Authenticate and receive JWT |
| POST | \`/api/events\` | Admin | Add a new event |
| GET | \`/api/events\` | Protected | List all upcoming events |
| GET | \`/api/events/search\` | Protected | Search events by name, venue, category, date range, price range |
| PUT | \`/api/events/:id\` | Admin | Update event details |
| DELETE | \`/api/events/:id\` | Admin | Delete an event |
| POST | \`/api/events/:id/book\` | Protected | Book tickets for an event |
| POST | \`/api/events/:id/add-seats\` | Admin | Add seats to an event |
| GET | \`/api/bookings/me\` | Protected | View logged-in user bookings |
| POST | \`/api/bookings/:id/cancel\` | Protected | Cancel own booking before event starts |

## Local Setup

### 1. Install Dependencies

${fence}bash
npm run install:all
${fence}

### 2. Configure Environment (Optional)

Copy \`backend/.env.example\` to \`backend/.env\` and customize values if needed.

### 3. Run the Backend Server

${fence}bash
npm run dev:backend
${fence}

The backend API runs at \`http://localhost:5000\` and persists data to \`backend/data/database.sqlite\`.

### 4. Run the Frontend Application

${fence}bash
npm run dev:frontend
${fence}

The frontend runs at \`http://localhost:5173\`.

### 5. Demo Accounts (Seeded Automatically)

- **Admin**: \`admin@eventhub.com\` / \`Admin@123\`
- **User**: \`user@eventhub.com\` / \`User@123\`

## Running Tests

${fence}bash
npm run test:backend
${fence}

## Test Report

Run \`npm run test:backend\` to verify all suites (\`auth.test.ts\`, \`events.test.ts\`, \`bookings.test.ts\`) and record the output here.

## My AI Usage

- **AI Tools Used**: Gemini
- **How I Used Them**: Used Gemini to scaffold the initial full-stack project structure, REST API endpoints, SQLite persistence layer, Jest/Supertest TDD test cases, and the React + Tailwind CSS frontend components.
- **Reflection**: Using AI accelerated boilerplate setup and helped verify edge cases across ticket booking validation, cancellation rules, and responsive UI states, allowing more focus on testing and end-to-end verification.

## Git Bundle Submission

${fence}bash
git init
git add .
git commit -m "feat: implement full-stack event ticket booking system"
git bundle create your-full-name.bundle --all
git bundle verify your-full-name.bundle
${fence}
`,

  'backend/.env.example': `PORT=5000
JWT_SECRET=change_this_to_a_strong_secret_key
DB_PATH=./data/database.sqlite
`,

  'backend/package.json': JSON.stringify(
    {
      name: 'event-ticket-booking-backend',
      version: '1.0.0',
      private: true,
      scripts: {
        dev: 'tsx watch src/server.ts',
        build: 'tsc',
        start: 'node dist/server.js',
        test: 'jest --runInBand --coverage'
      },
      dependencies: {
        bcryptjs: '^2.4.3',
        cors: '^2.8.5',
        dotenv: '^16.4.7',
        express: '^4.21.2',
        jsonwebtoken: '^9.0.2',
        'sql.js': '^1.12.0'
      },
      devDependencies: {
        '@types/bcryptjs': '^2.4.6',
        '@types/cors': '^2.8.17',
        '@types/express': '^4.17.21',
        '@types/jest': '^29.5.14',
        '@types/jsonwebtoken': '^9.0.7',
        '@types/node': '^22.10.1',
        '@types/sql.js': '^1.4.9',
        '@types/supertest': '^6.0.2',
        jest: '^29.7.0',
        supertest: '^7.0.0',
        'ts-jest': '^29.2.5',
        tsx: '^4.19.2',
        typescript: '^5.7.2'
      }
    },
    null,
    2
  ),

  'backend/tsconfig.json': JSON.stringify(
    {
      compilerOptions: {
        target: 'ES2020',
        module: 'CommonJS',
        moduleResolution: 'node',
        rootDir: './src',
        outDir: './dist',
        strict: true,
        esModuleInterop: true,
        skipLibCheck: true,
        forceConsistentCasingInFileNames: true,
        resolveJsonModule: true
      },
      include: ['src/**/*'],
      exclude: ['node_modules', 'dist', 'tests']
    },
    null,
    2
  ),

  'backend/jest.config.js': `module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  clearMocks: true
};
`,

  'backend/src/config/env.ts': `import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

export const env = {
  port: Number(process.env.PORT || 5000),
  jwtSecret: process.env.JWT_SECRET || 'event_ticket_booking_super_secret_key_2026',
  dbPath: process.env.DB_PATH
    ? path.resolve(process.cwd(), process.env.DB_PATH)
    : path.resolve(process.cwd(), 'data', 'database.sqlite')
};
`,

  'backend/src/types/index.ts': `import { Request } from 'express';

export type UserRole = 'user' | 'admin';

export interface UserRecord {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  created_at: string;
}

export interface PublicUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface EventRecord {
  id: number;
  event_code: string;
  name: string;
  venue: string;
  category: string;
  date_time: string;
  ticket_price: number;
  seats_available: number;
  created_at: string;
  updated_at: string;
}

export interface EventResponse {
  id: number;
  eventCode: string;
  name: string;
  venue: string;
  category: string;
  dateTime: string;
  ticketPrice: number;
  seatsAvailable: number;
  createdAt: string;
  updatedAt: string;
}

export type BookingStatus = 'confirmed' | 'cancelled';

export interface BookingJoinedRecord {
  id: number;
  user_id: number;
  event_id: number;
  tickets: number;
  total_price: number;
  booked_at: string;
  status: BookingStatus;
  event_code: string;
  event_name: string;
  event_venue: string;
  event_category: string;
  event_date_time: string;
  event_ticket_price: number;
  event_seats_available: number;
}

export interface BookingResponse {
  id: number;
  userId: number;
  eventId: number;
  tickets: number;
  totalPrice: number;
  bookedAt: string;
  status: BookingStatus;
  event: {
    id: number;
    eventCode: string;
    name: string;
    venue: string;
    category: string;
    dateTime: string;
    ticketPrice: number;
    seatsAvailable: number;
  };
}

export interface AuthPayload {
  id: number;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthenticatedRequest extends Request {
  user?: AuthPayload;
}
`,

  'backend/src/db/database.ts': `import fs from 'fs';
import path from 'path';
import initSqlJs, { Database, SqlValue } from 'sql.js';

export class DatabaseManager {
  private db!: Database;
  private dbPath: string;
  private inTransaction = false;

  constructor(dbPath: string) {
    this.dbPath = dbPath;
  }

  public async init(): Promise<void> {
    const SQL = await initSqlJs();
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(this.dbPath)) {
      const fileBuffer = fs.readFileSync(this.dbPath);
      this.db = new SQL.Database(fileBuffer);
    } else {
      this.db = new SQL.Database();
    }
    this.db.run('PRAGMA foreign_keys = ON;');
    this.createTables();
    this.persist();
  }

  private createTables(): void {
    this.db.run(
      'CREATE TABLE IF NOT EXISTS users (' +
        'id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
        'name TEXT NOT NULL, ' +
        'email TEXT NOT NULL UNIQUE COLLATE NOCASE, ' +
        'password_hash TEXT NOT NULL, ' +
        "role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user', 'admin')), " +
        'created_at TEXT NOT NULL' +
        ');'
    );

    this.db.run(
      'CREATE TABLE IF NOT EXISTS events (' +
        'id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
        'event_code TEXT NOT NULL UNIQUE COLLATE NOCASE, ' +
        'name TEXT NOT NULL, ' +
        'venue TEXT NOT NULL, ' +
        'category TEXT NOT NULL, ' +
        'date_time TEXT NOT NULL, ' +
        'ticket_price REAL NOT NULL CHECK(ticket_price >= 0), ' +
        'seats_available INTEGER NOT NULL CHECK(seats_available >= 0), ' +
        'created_at TEXT NOT NULL, ' +
        'updated_at TEXT NOT NULL' +
        ');'
    );

    this.db.run(
      'CREATE TABLE IF NOT EXISTS bookings (' +
        'id INTEGER PRIMARY KEY AUTOINCREMENT, ' +
        'user_id INTEGER NOT NULL, ' +
        'event_id INTEGER NOT NULL, ' +
        'tickets INTEGER NOT NULL CHECK(tickets >= 1), ' +
        'total_price REAL NOT NULL CHECK(total_price >= 0), ' +
        'booked_at TEXT NOT NULL, ' +
        "status TEXT NOT NULL DEFAULT 'confirmed' CHECK(status IN ('confirmed', 'cancelled')), " +
        'FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, ' +
        'FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE' +
        ');'
    );
  }

  public persist(): void {
    if (this.inTransaction) {
      return;
    }
    const dir = path.dirname(this.dbPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const data = this.db.export();
    fs.writeFileSync(this.dbPath, Buffer.from(data));
  }

  public run(sql: string, params: SqlValue[] = []): { lastInsertRowid: number; changes: number } {
    this.db.run(sql, params);
    const idRow = this.get<{ id: number }>('SELECT last_insert_rowid() as id');
    const changesRow = this.get<{ count: number }>('SELECT changes() as count');
    this.persist();
    return {
      lastInsertRowid: idRow ? Number(idRow.id) : 0,
      changes: changesRow ? Number(changesRow.count) : 0
    };
  }

  public get<T>(sql: string, params: SqlValue[] = []): T | undefined {
    const stmt = this.db.prepare(sql);
    try {
      stmt.bind(params);
      if (stmt.step()) {
        return stmt.getAsObject() as unknown as T;
      }
      return undefined;
    } finally {
      stmt.free();
    }
  }

  public all<T>(sql: string, params: SqlValue[] = []): T[] {
    const stmt = this.db.prepare(sql);
    const results: T[] = [];
    try {
      stmt.bind(params);
      while (stmt.step()) {
        results.push(stmt.getAsObject() as unknown as T);
      }
      return results;
    } finally {
      stmt.free();
    }
  }

  public transaction<T>(fn: () => T): T {
    this.db.run('BEGIN TRANSACTION;');
    this.inTransaction = true;
    try {
      const result = fn();
      this.db.run('COMMIT;');
      this.inTransaction = false;
      this.persist();
      return result;
    } catch (error) {
      this.db.run('ROLLBACK;');
      this.inTransaction = false;
      throw error;
    }
  }

  public close(): void {
    if (this.db) {
      this.persist();
      this.db.close();
    }
  }
}
`,

  'backend/src/db/seed.ts': `import bcrypt from 'bcryptjs';
import { DatabaseManager } from './database';

export async function seedDatabase(db: DatabaseManager): Promise<void> {
  const existingAdmin = db.get<{ id: number }>(
    'SELECT id FROM users WHERE LOWER(email) = LOWER(?)',
    ['admin@eventhub.com']
  );

  if (!existingAdmin) {
    const adminHash = await bcrypt.hash('Admin@123', 10);
    db.run(
      'INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)',
      ['Admin Manager', 'admin@eventhub.com', adminHash, 'admin', new Date().toISOString()]
    );
  }

  const existingUser = db.get<{ id: number }>(
    'SELECT id FROM users WHERE LOWER(email) = LOWER(?)',
    ['user@eventhub.com']
  );

  if (!existingUser) {
    const userHash = await bcrypt.hash('User@123', 10);
    db.run(
      'INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)',
      ['Alex Rivera', 'user@eventhub.com', userHash, 'user', new Date().toISOString()]
    );
  }

  const eventCount = db.get<{ count: number }>('SELECT COUNT(*) as count FROM events');
  if (eventCount && Number(eventCount.count) > 0) {
    return;
  }

  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const createdAt = new Date().toISOString();

  const sampleEvents = [
    {
      eventCode: 'CON-2026-001',
      name: 'Midnight Symphony Live',
      venue: 'Grand Civic Arena, Mumbai',
      category: 'concert',
      dateTime: new Date(now + 10 * dayMs).toISOString(),
      ticketPrice: 75,
      seatsAvailable: 120
    },
    {
      eventCode: 'CNF-2026-002',
      name: 'Global Cloud & AI Summit',
      venue: 'Tech Park Convention Center, Bengaluru',
      category: 'conference',
      dateTime: new Date(now + 18 * dayMs).toISOString(),
      ticketPrice: 149.99,
      seatsAvailable: 250
    },
    {
      eventCode: 'SPT-2026-003',
      name: 'Premier Cricket Championship Final',
      venue: 'National Stadium, Nagpur',
      category: 'sports',
      dateTime: new Date(now + 25 * dayMs).toISOString(),
      ticketPrice: 60,
      seatsAvailable: 45
    },
    {
      eventCode: 'THR-2026-004',
      name: 'The Phantom Echoes Musical',
      venue: 'Royal Heritage Theatre, Pune',
      category: 'theatre',
      dateTime: new Date(now + 32 * dayMs).toISOString(),
      ticketPrice: 95,
      seatsAvailable: 8
    },
    {
      eventCode: 'CON-2026-005',
      name: 'Electric Horizons Indie Festival',
      venue: 'Bayfront Open Grounds, Goa',
      category: 'concert',
      dateTime: new Date(now + 45 * dayMs).toISOString(),
      ticketPrice: 110,
      seatsAvailable: 300
    },
    {
      eventCode: 'CNF-2026-006',
      name: 'Clean Code & Craftsmanship Workshop',
      venue: 'Innovation Hub Auditorium, Hyderabad',
      category: 'conference',
      dateTime: new Date(now + 55 * dayMs).toISOString(),
      ticketPrice: 40,
      seatsAvailable: 0
    }
  ];

  for (const ev of sampleEvents) {
    db.run(
      'INSERT INTO events (event_code, name, venue, category, date_time, ticket_price, seats_available, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        ev.eventCode,
        ev.name,
        ev.venue,
        ev.category,
        ev.dateTime,
        ev.ticketPrice,
        ev.seatsAvailable,
        createdAt,
        createdAt
      ]
    );
  }
}
`,

  'backend/src/middleware/errorHandler.ts': `import { NextFunction, Request, Response } from 'express';

export class AppError extends Error {
  public readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  res.status(500).json({ error: 'Internal server error' });
}
`,

  'backend/src/middleware/auth.ts': `import { NextFunction, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { AuthenticatedRequest, AuthPayload } from '../types';
import { AppError } from './errorHandler';

export function authenticate(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    next(new AppError(401, 'Authentication token is required'));
    return;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    next(new AppError(401, 'Authentication token is required'));
    return;
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret) as AuthPayload;
    req.user = decoded;
    next();
  } catch {
    next(new AppError(401, 'Invalid or expired authentication token'));
  }
}

export function requireAdmin(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction
): void {
  if (!req.user) {
    next(new AppError(401, 'Authentication required'));
    return;
  }
  if (req.user.role !== 'admin') {
    next(new AppError(403, 'Admin privileges are required for this action'));
    return;
  }
  next();
}
`,

  'backend/src/services/authService.ts': `import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { DatabaseManager } from '../db/database';
import { AppError } from '../middleware/errorHandler';
import { PublicUser, UserRecord, UserRole } from '../types';

const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

export interface RegisterInput {
  name?: string;
  email?: string;
  password?: string;
  role?: string;
}

export interface LoginInput {
  email?: string;
  password?: string;
}

export class AuthService {
  constructor(private readonly db: DatabaseManager) {}

  private toPublicUser(record: UserRecord): PublicUser {
    return {
      id: Number(record.id),
      name: record.name,
      email: record.email,
      role: record.role,
      createdAt: record.created_at
    };
  }

  private signToken(user: PublicUser): string {
    return jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role
      },
      env.jwtSecret,
      { expiresIn: '24h' }
    );
  }

  public async register(input: RegisterInput): Promise<{ token: string; user: PublicUser }> {
    const name = typeof input.name === 'string' ? input.name.trim() : '';
    const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
    const password = typeof input.password === 'string' ? input.password : '';
    const rawRole = typeof input.role === 'string' ? input.role.trim().toLowerCase() : 'user';

    if (!name || name.length < 2) {
      throw new AppError(400, 'Name must be at least 2 characters long');
    }
    if (!email || !emailRegex.test(email)) {
      throw new AppError(400, 'A valid email address is required');
    }
    if (!password || password.length < 6) {
      throw new AppError(400, 'Password must be at least 6 characters long');
    }
    if (rawRole !== 'user' && rawRole !== 'admin') {
      throw new AppError(400, 'Role must be either user or admin');
    }

    const existing = this.db.get<{ id: number }>(
      'SELECT id FROM users WHERE LOWER(email) = LOWER(?)',
      [email]
    );
    if (existing) {
      throw new AppError(409, 'An account with this email already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const createdAt = new Date().toISOString();
    const role: UserRole = rawRole;

    const result = this.db.run(
      'INSERT INTO users (name, email, password_hash, role, created_at) VALUES (?, ?, ?, ?, ?)',
      [name, email, passwordHash, role, createdAt]
    );

    const created = this.db.get<UserRecord>('SELECT * FROM users WHERE id = ?', [
      result.lastInsertRowid
    ]);
    if (!created) {
      throw new AppError(500, 'Failed to create user account');
    }

    const user = this.toPublicUser(created);
    const token = this.signToken(user);
    return { token, user };
  }

  public async login(input: LoginInput): Promise<{ token: string; user: PublicUser }> {
    const email = typeof input.email === 'string' ? input.email.trim().toLowerCase() : '';
    const password = typeof input.password === 'string' ? input.password : '';

    if (!email || !password) {
      throw new AppError(400, 'Email and password are required');
    }

    const record = this.db.get<UserRecord>(
      'SELECT * FROM users WHERE LOWER(email) = LOWER(?)',
      [email]
    );
    if (!record) {
      throw new AppError(401, 'Invalid email or password');
    }

    const validPassword = await bcrypt.compare(password, record.password_hash);
    if (!validPassword) {
      throw new AppError(401, 'Invalid email or password');
    }

    const user = this.toPublicUser(record);
    const token = this.signToken(user);
    return { token, user };
  }
}
`,

  'backend/src/services/eventService.ts': `import { SqlValue } from 'sql.js';
import { DatabaseManager } from '../db/database';
import { AppError } from '../middleware/errorHandler';
import { EventRecord, EventResponse } from '../types';

export interface EventInput {
  eventCode?: string;
  event_code?: string;
  name?: string;
  venue?: string;
  category?: string;
  dateTime?: string;
  date_time?: string;
  ticketPrice?: number;
  ticket_price?: number;
  seatsAvailable?: number;
  seats_available?: number;
}

export interface EventSearchFilters {
  q?: string;
  name?: string;
  venue?: string;
  category?: string;
  startDate?: string;
  endDate?: string;
  minPrice?: string | number;
  maxPrice?: string | number;
  includePast?: boolean;
}

export class EventService {
  constructor(private readonly db: DatabaseManager) {}

  public toEventResponse(record: EventRecord): EventResponse {
    return {
      id: Number(record.id),
      eventCode: record.event_code,
      name: record.name,
      venue: record.venue,
      category: record.category,
      dateTime: record.date_time,
      ticketPrice: Number(record.ticket_price),
      seatsAvailable: Number(record.seats_available),
      createdAt: record.created_at,
      updatedAt: record.updated_at
    };
  }

  private normalizeAndValidate(input: EventInput) {
    const rawCode = input.eventCode !== undefined ? input.eventCode : input.event_code;
    const rawDate = input.dateTime !== undefined ? input.dateTime : input.date_time;
    const rawPrice = input.ticketPrice !== undefined ? input.ticketPrice : input.ticket_price;
    const rawSeats =
      input.seatsAvailable !== undefined ? input.seatsAvailable : input.seats_available;

    const eventCode = typeof rawCode === 'string' ? rawCode.trim().toUpperCase() : '';
    const name = typeof input.name === 'string' ? input.name.trim() : '';
    const venue = typeof input.venue === 'string' ? input.venue.trim() : '';
    const category = typeof input.category === 'string' ? input.category.trim().toLowerCase() : '';

    if (!eventCode) {
      throw new AppError(400, 'Event code is required');
    }
    if (!name) {
      throw new AppError(400, 'Event name is required');
    }
    if (!venue) {
      throw new AppError(400, 'Event venue is required');
    }
    if (!category) {
      throw new AppError(400, 'Event category is required');
    }

    if (typeof rawDate !== 'string' || !rawDate.trim() || Number.isNaN(Date.parse(rawDate))) {
      throw new AppError(400, 'A valid event date and time is required');
    }
    const dateTime = new Date(rawDate).toISOString();

    const ticketPrice = Number(rawPrice);
    if (rawPrice === undefined || rawPrice === null || !Number.isFinite(ticketPrice) || ticketPrice < 0) {
      throw new AppError(400, 'Ticket price must be a non-negative number');
    }

    const seatsAvailable = Number(rawSeats);
    if (
      rawSeats === undefined ||
      rawSeats === null ||
      !Number.isInteger(seatsAvailable) ||
      seatsAvailable < 0
    ) {
      throw new AppError(400, 'Seats available must be a whole number of 0 or more');
    }

    return {
      eventCode,
      name,
      venue,
      category,
      dateTime,
      ticketPrice: Number(ticketPrice.toFixed(2)),
      seatsAvailable
    };
  }

  public createEvent(input: EventInput): EventResponse {
    const validated = this.normalizeAndValidate(input);

    const duplicate = this.db.get<{ id: number }>(
      'SELECT id FROM events WHERE LOWER(event_code) = LOWER(?)',
      [validated.eventCode]
    );
    if (duplicate) {
      throw new AppError(409, 'Event code already exists');
    }

    const now = new Date().toISOString();
    const result = this.db.run(
      'INSERT INTO events (event_code, name, venue, category, date_time, ticket_price, seats_available, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        validated.eventCode,
        validated.name,
        validated.venue,
        validated.category,
        validated.dateTime,
        validated.ticketPrice,
        validated.seatsAvailable,
        now,
        now
      ]
    );

    const created = this.db.get<EventRecord>('SELECT * FROM events WHERE id = ?', [
      result.lastInsertRowid
    ]);
    if (!created) {
      throw new AppError(500, 'Failed to create event');
    }
    return this.toEventResponse(created);
  }

  public getUpcomingEvents(includePast = false): EventResponse[] {
    if (includePast) {
      const rows = this.db.all<EventRecord>('SELECT * FROM events ORDER BY date_time ASC');
      return rows.map((row) => this.toEventResponse(row));
    }

    const now = new Date().toISOString();
    const rows = this.db.all<EventRecord>(
      'SELECT * FROM events WHERE date_time > ? ORDER BY date_time ASC',
      [now]
    );
    return rows.map((row) => this.toEventResponse(row));
  }

  public searchEvents(filters: EventSearchFilters): EventResponse[] {
    const conditions: string[] = [];
    const params: SqlValue[] = [];

    if (!filters.includePast && !filters.startDate) {
      conditions.push('date_time > ?');
      params.push(new Date().toISOString());
    }

    if (filters.q && filters.q.trim()) {
      const pattern = '%' + filters.q.trim() + '%';
      conditions.push(
        '(LOWER(name) LIKE LOWER(?) OR LOWER(venue) LIKE LOWER(?) OR LOWER(event_code) LIKE LOWER(?) OR LOWER(category) LIKE LOWER(?))'
      );
      params.push(pattern, pattern, pattern, pattern);
    }

    if (filters.name && filters.name.trim()) {
      conditions.push('LOWER(name) LIKE LOWER(?)');
      params.push('%' + filters.name.trim() + '%');
    }

    if (filters.venue && filters.venue.trim()) {
      conditions.push('LOWER(venue) LIKE LOWER(?)');
      params.push('%' + filters.venue.trim() + '%');
    }

    if (filters.category && filters.category.trim() && filters.category.trim().toLowerCase() !== 'all') {
      conditions.push('LOWER(category) = LOWER(?)');
      params.push(filters.category.trim());
    }

    if (filters.startDate && filters.startDate.trim()) {
      const parsedStart = Date.parse(filters.startDate);
      if (Number.isNaN(parsedStart)) {
        throw new AppError(400, 'Invalid startDate filter');
      }
      conditions.push('date_time >= ?');
      params.push(new Date(parsedStart).toISOString());
    }

    if (filters.endDate && filters.endDate.trim()) {
      const rawEnd = filters.endDate.trim();
      const endString = rawEnd.length === 10 ? rawEnd + 'T23:59:59.999Z' : rawEnd;
      const parsedEnd = Date.parse(endString);
      if (Number.isNaN(parsedEnd)) {
        throw new AppError(400, 'Invalid endDate filter');
      }
      conditions.push('date_time <= ?');
      params.push(new Date(parsedEnd).toISOString());
    }

    if (filters.minPrice !== undefined && filters.minPrice !== '') {
      const min = Number(filters.minPrice);
      if (!Number.isFinite(min) || min < 0) {
        throw new AppError(400, 'Invalid minPrice filter');
      }
      conditions.push('ticket_price >= ?');
      params.push(min);
    }

    if (filters.maxPrice !== undefined && filters.maxPrice !== '') {
      const max = Number(filters.maxPrice);
      if (!Number.isFinite(max) || max < 0) {
        throw new AppError(400, 'Invalid maxPrice filter');
      }
      conditions.push('ticket_price <= ?');
      params.push(max);
    }

    const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';
    const sql = 'SELECT * FROM events ' + whereClause + ' ORDER BY date_time ASC';
    const rows = this.db.all<EventRecord>(sql, params);
    return rows.map((row) => this.toEventResponse(row));
  }

  public updateEvent(id: number, input: EventInput): EventResponse {
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'Invalid event ID');
    }

    const existing = this.db.get<EventRecord>('SELECT * FROM events WHERE id = ?', [id]);
    if (!existing) {
      throw new AppError(404, 'Event not found');
    }

    const merged: EventInput = {
      eventCode:
        input.eventCode !== undefined
          ? input.eventCode
          : input.event_code !== undefined
            ? input.event_code
            : existing.event_code,
      name: input.name !== undefined ? input.name : existing.name,
      venue: input.venue !== undefined ? input.venue : existing.venue,
      category: input.category !== undefined ? input.category : existing.category,
      dateTime:
        input.dateTime !== undefined
          ? input.dateTime
          : input.date_time !== undefined
            ? input.date_time
            : existing.date_time,
      ticketPrice:
        input.ticketPrice !== undefined
          ? input.ticketPrice
          : input.ticket_price !== undefined
            ? input.ticket_price
            : existing.ticket_price,
      seatsAvailable:
        input.seatsAvailable !== undefined
          ? input.seatsAvailable
          : input.seats_available !== undefined
            ? input.seats_available
            : existing.seats_available
    };

    const validated = this.normalizeAndValidate(merged);

    const duplicate = this.db.get<{ id: number }>(
      'SELECT id FROM events WHERE LOWER(event_code) = LOWER(?) AND id != ?',
      [validated.eventCode, id]
    );
    if (duplicate) {
      throw new AppError(409, 'Event code already exists');
    }

    const now = new Date().toISOString();
    this.db.run(
      'UPDATE events SET event_code = ?, name = ?, venue = ?, category = ?, date_time = ?, ticket_price = ?, seats_available = ?, updated_at = ? WHERE id = ?',
      [
        validated.eventCode,
        validated.name,
        validated.venue,
        validated.category,
        validated.dateTime,
        validated.ticketPrice,
        validated.seatsAvailable,
        now,
        id
      ]
    );

    const updated = this.db.get<EventRecord>('SELECT * FROM events WHERE id = ?', [id]);
    if (!updated) {
      throw new AppError(500, 'Failed to update event');
    }
    return this.toEventResponse(updated);
  }

  public deleteEvent(id: number): { message: string; id: number } {
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'Invalid event ID');
    }

    const existing = this.db.get<{ id: number }>('SELECT id FROM events WHERE id = ?', [id]);
    if (!existing) {
      throw new AppError(404, 'Event not found');
    }

    this.db.run('DELETE FROM events WHERE id = ?', [id]);
    return { message: 'Event deleted successfully', id };
  }

  public addSeats(id: number, seats: unknown): EventResponse {
    if (!Number.isInteger(id) || id < 1) {
      throw new AppError(400, 'Invalid event ID');
    }
    if (typeof seats !== 'number' || !Number.isInteger(seats) || seats < 1) {
      throw new AppError(400, 'Seats to add must be a whole number of at least 1');
    }

    const existing = this.db.get<EventRecord>('SELECT * FROM events WHERE id = ?', [id]);
    if (!existing) {
      throw new AppError(404, 'Event not found');
    }

    const now = new Date().toISOString();
    this.db.run(
      'UPDATE events SET seats_available = seats_available + ?, updated_at = ? WHERE id = ?',
      [seats, now, id]
    );

    const updated = this.db.get<EventRecord>('SELECT * FROM events WHERE id = ?', [id]);
    if (!updated) {
      throw new AppError(500, 'Failed to add seats');
    }
    return this.toEventResponse(updated);
  }
}
`,

  'backend/src/services/bookingService.ts': `import { DatabaseManager } from '../db/database';
import { AppError } from '../middleware/errorHandler';
import { BookingJoinedRecord, BookingResponse, EventRecord } from '../types';

export class BookingService {
  constructor(private readonly db: DatabaseManager) {}

  private toBookingResponse(row: BookingJoinedRecord): BookingResponse {
    return {
      id: Number(row.id),
      userId: Number(row.user_id),
      eventId: Number(row.event_id),
      tickets: Number(row.tickets),
      totalPrice: Number(row.total_price),
      bookedAt: row.booked_at,
      status: row.status,
      event: {
        id: Number(row.event_id),
        eventCode: row.event_code,
        name: row.event_name,
        venue: row.event_venue,
        category: row.event_category,
        dateTime: row.event_date_time,
        ticketPrice: Number(row.event_ticket_price),
        seatsAvailable: Number(row.event_seats_available)
      }
    };
  }

  private getJoinedBookingById(bookingId: number): BookingJoinedRecord | undefined {
    return this.db.get<BookingJoinedRecord>(
      'SELECT b.id, b.user_id, b.event_id, b.tickets, b.total_price, b.booked_at, b.status, ' +
        'e.event_code, e.name as event_name, e.venue as event_venue, e.category as event_category, ' +
        'e.date_time as event_date_time, e.ticket_price as event_ticket_price, e.seats_available as event_seats_available ' +
        'FROM bookings b INNER JOIN events e ON b.event_id = e.id WHERE b.id = ?',
      [bookingId]
    );
  }

  public bookTickets(userId: number, eventId: number, tickets: unknown): BookingResponse {
    if (!Number.isInteger(eventId) || eventId < 1) {
      throw new AppError(400, 'Invalid event ID');
    }
    if (typeof tickets !== 'number' || !Number.isInteger(tickets) || tickets < 1) {
      throw new AppError(400, 'Number of tickets must be a whole number of at least 1');
    }

    const event = this.db.get<EventRecord>('SELECT * FROM events WHERE id = ?', [eventId]);
    if (!event) {
      throw new AppError(404, 'Event not found');
    }

    if (new Date(event.date_time).getTime() <= Date.now()) {
      throw new AppError(400, 'Cannot book tickets for an event that has already passed');
    }

    if (tickets > Number(event.seats_available)) {
      throw new AppError(
        400,
        'Only ' + Number(event.seats_available) + ' seat(s) available for this event'
      );
    }

    const totalPrice = Number((Number(event.ticket_price) * tickets).toFixed(2));
    const bookedAt = new Date().toISOString();

    const bookingId = this.db.transaction(() => {
      this.db.run(
        'UPDATE events SET seats_available = seats_available - ?, updated_at = ? WHERE id = ?',
        [tickets, bookedAt, eventId]
      );

      const insertResult = this.db.run(
        "INSERT INTO bookings (user_id, event_id, tickets, total_price, booked_at, status) VALUES (?, ?, ?, ?, ?, 'confirmed')",
        [userId, eventId, tickets, totalPrice, bookedAt]
      );
      return insertResult.lastInsertRowid;
    });

    const created = this.getJoinedBookingById(bookingId);
    if (!created) {
      throw new AppError(500, 'Failed to create booking');
    }
    return this.toBookingResponse(created);
  }

  public getUserBookings(userId: number): BookingResponse[] {
    const rows = this.db.all<BookingJoinedRecord>(
      'SELECT b.id, b.user_id, b.event_id, b.tickets, b.total_price, b.booked_at, b.status, ' +
        'e.event_code, e.name as event_name, e.venue as event_venue, e.category as event_category, ' +
        'e.date_time as event_date_time, e.ticket_price as event_ticket_price, e.seats_available as event_seats_available ' +
        'FROM bookings b INNER JOIN events e ON b.event_id = e.id ' +
        'WHERE b.user_id = ? ORDER BY b.booked_at DESC, b.id DESC',
      [userId]
    );
    return rows.map((row) => this.toBookingResponse(row));
  }

  public cancelBooking(userId: number, bookingId: number): BookingResponse {
    if (!Number.isInteger(bookingId) || bookingId < 1) {
      throw new AppError(400, 'Invalid booking ID');
    }

    const existing = this.getJoinedBookingById(bookingId);
    if (!existing) {
      throw new AppError(404, 'Booking not found');
    }

    if (Number(existing.user_id) !== userId) {
      throw new AppError(403, 'You are only allowed to cancel your own bookings');
    }

    if (existing.status === 'cancelled') {
      throw new AppError(400, 'This booking has already been cancelled');
    }

    if (new Date(existing.event_date_time).getTime() <= Date.now()) {
      throw new AppError(400, 'Cannot cancel a booking after the event has started');
    }

    const updatedAt = new Date().toISOString();
    this.db.transaction(() => {
      this.db.run("UPDATE bookings SET status = 'cancelled' WHERE id = ?", [bookingId]);
      this.db.run(
        'UPDATE events SET seats_available = seats_available + ?, updated_at = ? WHERE id = ?',
        [Number(existing.tickets), updatedAt, Number(existing.event_id)]
      );
    });

    const updated = this.getJoinedBookingById(bookingId);
    if (!updated) {
      throw new AppError(500, 'Failed to cancel booking');
    }
    return this.toBookingResponse(updated);
  }
}
`,

  'backend/src/controllers/authController.ts': `import { NextFunction, Request, Response } from 'express';
import { AuthService } from '../services/authService';

export class AuthController {
  constructor(private readonly authService: AuthService) {}

  public register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.authService.register(req.body || {});
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  };

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.authService.login(req.body || {});
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
`,

  'backend/src/controllers/eventController.ts': `import { NextFunction, Response } from 'express';
import { EventService } from '../services/eventService';
import { AuthenticatedRequest } from '../types';

export class EventController {
  constructor(private readonly eventService: EventService) {}

  public create = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const event = this.eventService.createEvent(req.body || {});
      res.status(201).json(event);
    } catch (error) {
      next(error);
    }
  };

  public list = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const includePast =
        req.query.includePast === 'true' && req.user?.role === 'admin';
      const events = this.eventService.getUpcomingEvents(includePast);
      res.status(200).json(events);
    } catch (error) {
      next(error);
    }
  };

  public search = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const includePast =
        req.query.includePast === 'true' && req.user?.role === 'admin';
      const events = this.eventService.searchEvents({
        q: typeof req.query.q === 'string' ? req.query.q : undefined,
        name: typeof req.query.name === 'string' ? req.query.name : undefined,
        venue: typeof req.query.venue === 'string' ? req.query.venue : undefined,
        category: typeof req.query.category === 'string' ? req.query.category : undefined,
        startDate: typeof req.query.startDate === 'string' ? req.query.startDate : undefined,
        endDate: typeof req.query.endDate === 'string' ? req.query.endDate : undefined,
        minPrice: typeof req.query.minPrice === 'string' ? req.query.minPrice : undefined,
        maxPrice: typeof req.query.maxPrice === 'string' ? req.query.maxPrice : undefined,
        includePast
      });
      res.status(200).json(events);
    } catch (error) {
      next(error);
    }
  };

  public update = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const id = Number(req.params.id);
      const updated = this.eventService.updateEvent(id, req.body || {});
      res.status(200).json(updated);
    } catch (error) {
      next(error);
    }
  };

  public remove = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const id = Number(req.params.id);
      const result = this.eventService.deleteEvent(id);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  public addSeats = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      const id = Number(req.params.id);
      const seats = req.body ? req.body.seats : undefined;
      const updated = this.eventService.addSeats(id, seats);
      res.status(200).json(updated);
    } catch (error) {
      next(error);
    }
  };
}
`,

  'backend/src/controllers/bookingController.ts': `import { NextFunction, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { BookingService } from '../services/bookingService';
import { AuthenticatedRequest } from '../types';

export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  public book = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new AppError(401, 'Authentication required');
      }
      const eventId = Number(req.params.id);
      const tickets = req.body ? req.body.tickets : undefined;
      const booking = this.bookingService.bookTickets(req.user.id, eventId, tickets);
      res.status(201).json(booking);
    } catch (error) {
      next(error);
    }
  };

  public myBookings = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new AppError(401, 'Authentication required');
      }
      const bookings = this.bookingService.getUserBookings(req.user.id);
      res.status(200).json(bookings);
    } catch (error) {
      next(error);
    }
  };

  public cancel = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new AppError(401, 'Authentication required');
      }
      const bookingId = Number(req.params.id);
      const updated = this.bookingService.cancelBooking(req.user.id, bookingId);
      res.status(200).json(updated);
    } catch (error) {
      next(error);
    }
  };
}
`,

  'backend/src/routes/authRoutes.ts': `import { Router } from 'express';
import { AuthController } from '../controllers/authController';

export function createAuthRouter(controller: AuthController): Router {
  const router = Router();
  router.post('/register', controller.register);
  router.post('/login', controller.login);
  return router;
}
`,

  'backend/src/routes/eventRoutes.ts': `import { Router } from 'express';
import { BookingController } from '../controllers/bookingController';
import { EventController } from '../controllers/eventController';
import { authenticate, requireAdmin } from '../middleware/auth';

export function createEventRouter(
  eventController: EventController,
  bookingController: BookingController
): Router {
  const router = Router();

  router.use(authenticate);

  router.get('/search', eventController.search);
  router.get('/', eventController.list);
  router.post('/', requireAdmin, eventController.create);
  router.put('/:id', requireAdmin, eventController.update);
  router.delete('/:id', requireAdmin, eventController.remove);
  router.post('/:id/add-seats', requireAdmin, eventController.addSeats);
  router.post('/:id/book', bookingController.book);

  return router;
}
`,

  'backend/src/routes/bookingRoutes.ts': `import { Router } from 'express';
import { BookingController } from '../controllers/bookingController';
import { authenticate } from '../middleware/auth';

export function createBookingRouter(controller: BookingController): Router {
  const router = Router();

  router.use(authenticate);

  router.get('/me', controller.myBookings);
  router.post('/:id/cancel', controller.cancel);

  return router;
}
`,

  'backend/src/app.ts': `import cors from 'cors';
import express, { Application } from 'express';
import { AuthController } from './controllers/authController';
import { BookingController } from './controllers/bookingController';
import { EventController } from './controllers/eventController';
import { DatabaseManager } from './db/database';
import { errorHandler } from './middleware/errorHandler';
import { createAuthRouter } from './routes/authRoutes';
import { createBookingRouter } from './routes/bookingRoutes';
import { createEventRouter } from './routes/eventRoutes';
import { AuthService } from './services/authService';
import { BookingService } from './services/bookingService';
import { EventService } from './services/eventService';

export function createApp(db: DatabaseManager): Application {
  const app = express();

  app.use(cors());
  app.use(express.json());

  const authService = new AuthService(db);
  const eventService = new EventService(db);
  const bookingService = new BookingService(db);

  const authController = new AuthController(authService);
  const eventController = new EventController(eventService);
  const bookingController = new BookingController(bookingService);

  app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.use('/api/auth', createAuthRouter(authController));
  app.use('/api/events', createEventRouter(eventController, bookingController));
  app.use('/api/bookings', createBookingRouter(bookingController));

  app.use((_req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
  });

  app.use(errorHandler);

  return app;
}
`,

  'backend/src/server.ts': `import { createApp } from './app';
import { env } from './config/env';
import { DatabaseManager } from './db/database';
import { seedDatabase } from './db/seed';

async function bootstrap(): Promise<void> {
  const db = new DatabaseManager(env.dbPath);
  await db.init();
  await seedDatabase(db);

  const app = createApp(db);

  app.listen(env.port, () => {
    console.log('Event Ticket Booking API listening on http://localhost:' + env.port);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
`,

  'backend/tests/auth.test.ts': `import fs from 'fs';
import path from 'path';
import request from 'supertest';
import { Application } from 'express';
import { createApp } from '../src/app';
import { DatabaseManager } from '../src/db/database';

describe('Auth API', () => {
  const dbPath = path.resolve(__dirname, 'test-auth.sqlite');
  let db: DatabaseManager;
  let app: Application;

  beforeAll(async () => {
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
    db = new DatabaseManager(dbPath);
    await db.init();
    app = createApp(db);
  });

  afterAll(() => {
    db.close();
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  it('registers a new user and returns a JWT token', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'Password123'
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe('jane@example.com');
    expect(res.body.user.role).toBe('user');
  });

  it('rejects duplicate email registration', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Jane Duplicate',
      email: 'jane@example.com',
      password: 'Password123'
    });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/already exists/i);
  });

  it('logs in an existing user with valid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'jane@example.com',
      password: 'Password123'
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.name).toBe('Jane Doe');
  });

  it('rejects login with incorrect password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'jane@example.com',
      password: 'WrongPassword'
    });

    expect(res.status).toBe(401);
  });

  it('blocks protected routes without token', async () => {
    const res = await request(app).get('/api/events');
    expect(res.status).toBe(401);
  });
});
`,

  'backend/tests/events.test.ts': `import fs from 'fs';
import path from 'path';
import request from 'supertest';
import { Application } from 'express';
import { createApp } from '../src/app';
import { DatabaseManager } from '../src/db/database';

describe('Events API', () => {
  const dbPath = path.resolve(__dirname, 'test-events.sqlite');
  let db: DatabaseManager;
  let app: Application;
  let adminToken: string;
  let userToken: string;
  let createdEventId: number;

  const futureDate = (daysAhead: number) =>
    new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000).toISOString();
  const pastDate = (daysAgo: number) =>
    new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

  beforeAll(async () => {
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
    db = new DatabaseManager(dbPath);
    await db.init();
    app = createApp(db);

    const adminRes = await request(app).post('/api/auth/register').send({
      name: 'Admin User',
      email: 'admin@test.com',
      password: 'Password123',
      role: 'admin'
    });
    adminToken = adminRes.body.token;

    const userRes = await request(app).post('/api/auth/register').send({
      name: 'Normal User',
      email: 'user@test.com',
      password: 'Password123',
      role: 'user'
    });
    userToken = userRes.body.token;
  });

  afterAll(() => {
    db.close();
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  it('prevents non-admin users from creating events', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + userToken)
      .send({
        eventCode: 'EVT-001',
        name: 'Rock Night',
        venue: 'City Hall',
        category: 'concert',
        dateTime: futureDate(10),
        ticketPrice: 50,
        seatsAvailable: 100
      });

    expect(res.status).toBe(403);
  });

  it('allows admin to create an event', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        eventCode: 'EVT-001',
        name: 'Rock Night',
        venue: 'City Hall',
        category: 'concert',
        dateTime: futureDate(10),
        ticketPrice: 50,
        seatsAvailable: 100
      });

    expect(res.status).toBe(201);
    expect(res.body.eventCode).toBe('EVT-001');
    createdEventId = res.body.id;
  });

  it('rejects creating an event with a duplicate event code', async () => {
    const res = await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        eventCode: 'evt-001',
        name: 'Another Concert',
        venue: 'Arena',
        category: 'concert',
        dateTime: futureDate(15),
        ticketPrice: 80,
        seatsAvailable: 60
      });

    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/already exists/i);
  });

  it('lists only upcoming events', async () => {
    await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        eventCode: 'EVT-PAST',
        name: 'Old Conference',
        venue: 'Expo Center',
        category: 'conference',
        dateTime: pastDate(5),
        ticketPrice: 120,
        seatsAvailable: 50
      });

    await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        eventCode: 'EVT-002',
        name: 'Tech Summit',
        venue: 'Expo Center',
        category: 'conference',
        dateTime: futureDate(20),
        ticketPrice: 150,
        seatsAvailable: 200
      });

    const res = await request(app)
      .get('/api/events')
      .set('Authorization', 'Bearer ' + userToken);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(2);
    expect(res.body.some((e: { eventCode: string }) => e.eventCode === 'EVT-PAST')).toBe(false);
  });

  it('searches events by category, venue, name, and price range', async () => {
    const res = await request(app)
      .get('/api/events/search')
      .query({ category: 'conference', minPrice: 100, maxPrice: 200, venue: 'Expo' })
      .set('Authorization', 'Bearer ' + userToken);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].eventCode).toBe('EVT-002');
  });

  it('updates an event and rejects duplicate event codes on update', async () => {
    const dupRes = await request(app)
      .put('/api/events/' + createdEventId)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ eventCode: 'EVT-002' });

    expect(dupRes.status).toBe(409);

    const okRes = await request(app)
      .put('/api/events/' + createdEventId)
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ name: 'Rock Night Deluxe', ticketPrice: 65 });

    expect(okRes.status).toBe(200);
    expect(okRes.body.name).toBe('Rock Night Deluxe');
    expect(okRes.body.ticketPrice).toBe(65);
  });

  it('adds seats to an event as admin and rejects invalid seat counts', async () => {
    const invalidRes = await request(app)
      .post('/api/events/' + createdEventId + '/add-seats')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ seats: -10 });

    expect(invalidRes.status).toBe(400);

    const okRes = await request(app)
      .post('/api/events/' + createdEventId + '/add-seats')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({ seats: 50 });

    expect(okRes.status).toBe(200);
    expect(okRes.body.seatsAvailable).toBe(150);
  });

  it('deletes an event as admin', async () => {
    const res = await request(app)
      .delete('/api/events/' + createdEventId)
      .set('Authorization', 'Bearer ' + adminToken);

    expect(res.status).toBe(200);
    expect(res.body.id).toBe(createdEventId);
  });
});
`,

  'backend/tests/bookings.test.ts': `import fs from 'fs';
import path from 'path';
import request from 'supertest';
import { Application } from 'express';
import { createApp } from '../src/app';
import { DatabaseManager } from '../src/db/database';

describe('Bookings API', () => {
  const dbPath = path.resolve(__dirname, 'test-bookings.sqlite');
  let db: DatabaseManager;
  let app: Application;
  let adminToken: string;
  let userOneToken: string;
  let userTwoToken: string;
  let upcomingEventId: number;
  let pastEventId: number;
  let bookingId: number;

  const futureDate = (daysAhead: number) =>
    new Date(Date.now() + daysAhead * 24 * 60 * 60 * 1000).toISOString();
  const pastDate = (daysAgo: number) =>
    new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString();

  beforeAll(async () => {
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
    db = new DatabaseManager(dbPath);
    await db.init();
    app = createApp(db);

    const adminRes = await request(app).post('/api/auth/register').send({
      name: 'Admin',
      email: 'admin@booking.test',
      password: 'Password123',
      role: 'admin'
    });
    adminToken = adminRes.body.token;

    const u1Res = await request(app).post('/api/auth/register').send({
      name: 'Alice',
      email: 'alice@booking.test',
      password: 'Password123'
    });
    userOneToken = u1Res.body.token;

    const u2Res = await request(app).post('/api/auth/register').send({
      name: 'Bob',
      email: 'bob@booking.test',
      password: 'Password123'
    });
    userTwoToken = u2Res.body.token;

    const upcomingRes = await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        eventCode: 'BK-UP-001',
        name: 'Jazz Evening',
        venue: 'Blue Hall',
        category: 'concert',
        dateTime: futureDate(7),
        ticketPrice: 45,
        seatsAvailable: 10
      });
    upcomingEventId = upcomingRes.body.id;

    const pastRes = await request(app)
      .post('/api/events')
      .set('Authorization', 'Bearer ' + adminToken)
      .send({
        eventCode: 'BK-PAST-001',
        name: 'Yesterday Show',
        venue: 'Old Stage',
        category: 'theatre',
        dateTime: pastDate(1),
        ticketPrice: 30,
        seatsAvailable: 10
      });
    pastEventId = pastRes.body.id;
  });

  afterAll(() => {
    db.close();
    if (fs.existsSync(dbPath)) {
      fs.unlinkSync(dbPath);
    }
  });

  it('rejects invalid ticket counts without modifying seats available', async () => {
    const invalidCounts = [0, -2, 1.5, 11];
    for (const tickets of invalidCounts) {
      const res = await request(app)
        .post('/api/events/' + upcomingEventId + '/book')
        .set('Authorization', 'Bearer ' + userOneToken)
        .send({ tickets });

      expect(res.status).toBe(400);
    }

    const eventsRes = await request(app)
      .get('/api/events')
      .set('Authorization', 'Bearer ' + userOneToken);
    const target = eventsRes.body.find((e: { id: number }) => e.id === upcomingEventId);
    expect(target.seatsAvailable).toBe(10);
  });

  it('rejects booking tickets for a past event', async () => {
    const res = await request(app)
      .post('/api/events/' + pastEventId + '/book')
      .set('Authorization', 'Bearer ' + userOneToken)
      .send({ tickets: 2 });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/already passed/i);
  });

  it('books tickets, deducts seats, and records total price and confirmed status', async () => {
    const res = await request(app)
      .post('/api/events/' + upcomingEventId + '/book')
      .set('Authorization', 'Bearer ' + userOneToken)
      .send({ tickets: 3 });

    expect(res.status).toBe(201);
    expect(res.body.tickets).toBe(3);
    expect(res.body.totalPrice).toBe(135);
    expect(res.body.status).toBe('confirmed');
    expect(res.body.event.seatsAvailable).toBe(7);
    bookingId = res.body.id;
  });

  it('returns the logged-in user bookings', async () => {
    const res = await request(app)
      .get('/api/bookings/me')
      .set('Authorization', 'Bearer ' + userOneToken);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].id).toBe(bookingId);
  });

  it('prevents another user from cancelling someone else booking', async () => {
    const res = await request(app)
      .post('/api/bookings/' + bookingId + '/cancel')
      .set('Authorization', 'Bearer ' + userTwoToken);

    expect(res.status).toBe(403);
  });

  it('cancels a booking, restores seats, and prevents double cancellation', async () => {
    const res = await request(app)
      .post('/api/bookings/' + bookingId + '/cancel')
      .set('Authorization', 'Bearer ' + userOneToken);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('cancelled');
    expect(res.body.event.seatsAvailable).toBe(10);

    const secondCancel = await request(app)
      .post('/api/bookings/' + bookingId + '/cancel')
      .set('Authorization', 'Bearer ' + userOneToken);

    expect(secondCancel.status).toBe(400);
    expect(secondCancel.body.error).toMatch(/already been cancelled/i);
  });

  it('prevents cancelling a booking after the event has started', async () => {
    const bookRes = await request(app)
      .post('/api/events/' + upcomingEventId + '/book')
      .set('Authorization', 'Bearer ' + userOneToken)
      .send({ tickets: 1 });

    const newBookingId = bookRes.body.id;

    db.run('UPDATE events SET date_time = ? WHERE id = ?', [pastDate(1), upcomingEventId]);

    const cancelRes = await request(app)
      .post('/api/bookings/' + newBookingId + '/cancel')
      .set('Authorization', 'Bearer ' + userOneToken);

    expect(cancelRes.status).toBe(400);
    expect(cancelRes.body.error).toMatch(/after the event has started/i);
  });
});
`,

  'frontend/package.json': JSON.stringify(
    {
      name: 'event-ticket-booking-frontend',
      version: '1.0.0',
      private: true,
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'vite build',
        preview: 'vite preview'
      },
      dependencies: {
        'lucide-react': '^0.460.0',
        react: '^18.3.1',
        'react-dom': '^18.3.1'
      },
      devDependencies: {
        '@vitejs/plugin-react': '^4.3.4',
        autoprefixer: '^10.4.20',
        postcss: '^8.4.49',
        tailwindcss: '^3.4.15',
        vite: '^5.4.11'
      }
    },
    null,
    2
  ),

  'frontend/vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
`,

  'frontend/tailwind.config.js': `export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif']
      }
    }
  },
  plugins: []
};
`,

  'frontend/postcss.config.js': `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};
`,

  'frontend/index.html': `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EventPulse — Event Ticket Booking System</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-slate-50 text-slate-900 antialiased">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,

  'frontend/src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }
}

@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-slide {
  animation: fadeSlideUp 0.25s ease-out forwards;
}
`,

  'frontend/src/main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
`,

  'frontend/src/api/client.js': `const BASE_URL = import.meta.env.VITE_API_URL || '';

function getToken() {
  return localStorage.getItem('eventpulse_token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = 'Bearer ' + token;
  }

  const response = await fetch(BASE_URL + endpoint, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || 'Request failed with status ' + response.status);
  }

  return data;
}

export const api = {
  register(payload) {
    return request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  login(payload) {
    return request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  getEvents(includePast = false) {
    const query = includePast ? '?includePast=true' : '';
    return request('/api/events' + query);
  },

  searchEvents(params = {}) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && String(value).trim() !== '') {
        searchParams.set(key, String(value).trim());
      }
    });
    const qs = searchParams.toString();
    return request('/api/events/search' + (qs ? '?' + qs : ''));
  },

  createEvent(payload) {
    return request('/api/events', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
  },

  updateEvent(id, payload) {
    return request('/api/events/' + id, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  deleteEvent(id) {
    return request('/api/events/' + id, {
      method: 'DELETE'
    });
  },

  addSeats(id, seats) {
    return request('/api/events/' + id + '/add-seats', {
      method: 'POST',
      body: JSON.stringify({ seats })
    });
  },

  bookTickets(eventId, tickets) {
    return request('/api/events/' + eventId + '/book', {
      method: 'POST',
      body: JSON.stringify({ tickets })
    });
  },

  getMyBookings() {
    return request('/api/bookings/me');
  },

  cancelBooking(bookingId) {
    return request('/api/bookings/' + bookingId + '/cancel', {
      method: 'POST'
    });
  }
};
`,

  'frontend/src/context/AuthContext.jsx': `import React, { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem('eventpulse_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem('eventpulse_token'));

  const persistAuth = (authData) => {
    localStorage.setItem('eventpulse_token', authData.token);
    localStorage.setItem('eventpulse_user', JSON.stringify(authData.user));
    setToken(authData.token);
    setUser(authData.user);
  };

  const login = async (credentials) => {
    const data = await api.login(credentials);
    persistAuth(data);
    return data;
  };

  const register = async (payload) => {
    const data = await api.register(payload);
    persistAuth(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('eventpulse_token');
    localStorage.removeItem('eventpulse_user');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(token && user),
      isAdmin: user?.role === 'admin',
      login,
      register,
      logout
    }),
    [user, token]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
`,

  'frontend/src/components/Toast.jsx': `import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        return (
          <div
            key={toast.id}
            className={[
              'animate-fade-slide flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg backdrop-blur-sm',
              isError
                ? 'bg-rose-50/95 border-rose-200 text-rose-900'
                : 'bg-emerald-50/95 border-emerald-200 text-emerald-900'
            ].join(' ')}
          >
            {isError ? (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            )}
            <p className="text-sm font-medium flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              className="text-slate-400 hover:text-slate-700 transition-colors"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
`,

  'frontend/src/components/ConfirmModal.jsx': `import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  destructive = false,
  loading = false,
  onConfirm,
  onCancel
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="animate-fade-slide w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div
              className={[
                'p-2 rounded-xl',
                destructive ? 'bg-rose-100 text-rose-600' : 'bg-indigo-100 text-indigo-600'
              ].join(' ')}
            >
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-5">
          <p className="text-sm text-slate-600 leading-relaxed">{message}</p>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 bg-slate-50 border-t border-slate-100">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors"
          >
            Keep It
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={[
              'px-4 py-2 text-sm font-semibold text-white rounded-xl transition-colors disabled:opacity-50',
              destructive
                ? 'bg-rose-600 hover:bg-rose-700'
                : 'bg-indigo-600 hover:bg-indigo-700'
            ].join(' ')}
          >
            {loading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
`,

  'frontend/src/components/Navbar.jsx': `import React from 'react';
import { Ticket, Calendar, BookmarkCheck, ShieldCheck, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function Navbar({ activeTab, onTabChange, confirmedCount }) {
  const { user, isAdmin, logout } = useAuth();

  const navItems = [
    { id: 'events', label: 'Upcoming Events', icon: Calendar },
    { id: 'bookings', label: 'My Bookings', icon: BookmarkCheck, badge: confirmedCount },
    ...(isAdmin ? [{ id: 'admin', label: 'Admin Console', icon: ShieldCheck }] : [])
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          <button
            type="button"
            onClick={() => onTabChange('events')}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <span className="block text-lg font-extrabold tracking-tight text-slate-900 leading-none">
                EventPulse
              </span>
              <span className="text-xs font-medium text-slate-500">Live Ticketing Platform</span>
            </div>
          </button>

          <nav className="flex items-center gap-1.5 order-3 sm:order-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  className={[
                    'flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all whitespace-nowrap',
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  ].join(' ')}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span
                      className={[
                        'px-1.5 py-0.5 text-xs rounded-full font-bold',
                        isActive ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-700'
                      ].join(' ')}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 order-2 sm:order-3">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-sm font-semibold text-slate-800 leading-tight">
                {user?.name}
              </span>
              <span
                className={[
                  'text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-0.5',
                  isAdmin
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-100 text-slate-600'
                ].join(' ')}
              >
                {user?.role}
              </span>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
`,

  'frontend/src/components/AuthForm.jsx': `import React, { useState } from 'react';
import { Ticket, Mail, Lock, User, Shield, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AuthForm({ onNotify }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login({ email, password });
        onNotify('Welcome back to EventPulse!');
      } else {
        await register({ name, email, password, role });
        onNotify('Account created successfully!');
      }
    } catch (err) {
      setError(err.message);
      onNotify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setMode('login');
    setEmail(demoEmail);
    setPassword(demoPass);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-white">
        <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white">
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Ticket className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight">EventPulse</span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight mb-4">
              Book unforgettable live experiences in seconds.
            </h1>
            <p className="text-indigo-100 text-base leading-relaxed">
              Discover concerts, tech summits, championship matches, and theatre performances with
              real-time seat availability and instant booking management.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-200 mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Quick Demo Access</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => fillDemo('user@eventhub.com', 'User@123')}
                  className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors text-left"
                >
                  <span className="block font-bold">Attendee Demo</span>
                  <span className="text-indigo-200">user@eventhub.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => fillDemo('admin@eventhub.com', 'Admin@123')}
                  className="px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-semibold text-white transition-colors text-left"
                >
                  <span className="block font-bold">Admin Demo</span>
                  <span className="text-indigo-200">admin@eventhub.com</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-2.5 lg:hidden mb-6">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold text-slate-900">EventPulse</span>
          </div>

          <div className="flex p-1 bg-slate-100 rounded-xl mb-7">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={[
                'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all',
                mode === 'login'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              ].join(' ')}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={[
                'flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all',
                mode === 'register'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              ].join(' ')}
            >
              Create Account
            </button>
          </div>

          <h2 className="text-2xl font-bold text-slate-900 mb-1">
            {mode === 'login' ? 'Welcome back' : 'Get started today'}
          </h2>
          <p className="text-sm text-slate-500 mb-6">
            {mode === 'login'
              ? 'Sign in with your account to browse events and manage bookings.'
              : 'Create a new account as an attendee or event administrator.'}
          </p>

          {error && (
            <div className="mb-5 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-sm font-medium text-rose-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Account Role
                </label>
                <div className="relative">
                  <Shield className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    <option value="user">Attendee (Book & Manage Tickets)</option>
                    <option value="admin">Admin (Manage Events & Inventory)</option>
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-md shadow-indigo-200 transition-all disabled:opacity-50"
            >
              <span>
                {loading
                  ? 'Please wait...'
                  : mode === 'login'
                    ? 'Sign In'
                    : 'Create Account'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-100 lg:hidden flex gap-2">
            <button
              type="button"
              onClick={() => fillDemo('user@eventhub.com', 'User@123')}
              className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700"
            >
              Demo User
            </button>
            <button
              type="button"
              onClick={() => fillDemo('admin@eventhub.com', 'Admin@123')}
              className="flex-1 py-2 px-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-xs font-semibold text-indigo-700"
            >
              Demo Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
`,

  'frontend/src/components/EventCard.jsx': `import React from 'react';
import { Calendar, MapPin, Users, Tag, Ticket } from 'lucide-react';

const categoryStyles = {
  concert: 'from-violet-600 to-fuchsia-600',
  conference: 'from-blue-600 to-cyan-600',
  sports: 'from-emerald-600 to-teal-600',
  theatre: 'from-rose-600 to-amber-600'
};

export function EventCard({ event, onBook }) {
  const eventDate = new Date(event.dateTime);
  const hasStarted = eventDate.getTime() <= Date.now();
  const isSoldOut = event.seatsAvailable <= 0;
  const isDisabled = hasStarted || isSoldOut;

  const gradient = categoryStyles[event.category?.toLowerCase()] || 'from-indigo-600 to-slate-700';

  const formattedDate = eventDate.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const formattedTime = eventDate.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  });

  const seatsColor = isSoldOut
    ? 'bg-rose-50 text-rose-700 border-rose-200'
    : event.seatsAvailable <= 10
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200';

  return (
    <article className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden">
      <div className={['bg-gradient-to-r p-5 text-white relative', gradient].join(' ')}>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider">
            <Tag className="w-3 h-3" />
            {event.category}
          </span>
          <span className="text-xs font-mono font-semibold bg-black/20 px-2.5 py-1 rounded-lg">
            {event.eventCode}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug line-clamp-2 min-h-[3.2rem]">
          {event.name}
        </h3>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2.5 text-sm text-slate-600">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-indigo-500 shrink-0" />
            <span className="font-medium text-slate-800">
              {formattedDate} · {formattedTime}
            </span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
            <span className="line-clamp-2">{event.venue}</span>
          </div>
          <div className="pt-1">
            <span
              className={[
                'inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border',
                seatsColor
              ].join(' ')}
            >
              <Users className="w-3.5 h-3.5" />
              {isSoldOut
                ? 'Sold Out'
                : event.seatsAvailable + ' seat' + (event.seatsAvailable === 1 ? '' : 's') + ' left'}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Ticket Price
            </span>
            <span className="text-xl font-extrabold text-slate-900">
              {'$' + Number(event.ticketPrice).toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            disabled={isDisabled}
            onClick={() => onBook(event)}
            className={[
              'inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all',
              isDisabled
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm shadow-indigo-200'
            ].join(' ')}
          >
            <Ticket className="w-4 h-4" />
            <span>
              {hasStarted ? 'Started' : isSoldOut ? 'Sold Out' : 'Book'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
`,

  'frontend/src/components/BookingModal.jsx': `import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, Ticket, Calendar, MapPin } from 'lucide-react';

export function BookingModal({ event, loading, onClose, onConfirm }) {
  const [tickets, setTickets] = useState(1);

  useEffect(() => {
    setTickets(1);
  }, [event]);

  if (!event) return null;

  const maxSeats = Math.max(1, event.seatsAvailable);
  const total = (Number(event.ticketPrice) * tickets).toFixed(2);

  const updateCount = (next) => {
    if (Number.isNaN(next)) return;
    setTickets(Math.min(maxSeats, Math.max(1, next)));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(event.id, tickets);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="animate-fade-slide w-full max-w-md rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Book Tickets</h3>
              <p className="text-xs font-mono text-slate-500">{event.eventCode}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
            <h4 className="font-bold text-slate-900">{event.name}</h4>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <Calendar className="w-3.5 h-3.5 text-indigo-500" />
              <span>{new Date(event.dateTime).toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-indigo-500" />
              <span>{event.venue}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-slate-700">Number of Tickets</label>
              <span className="text-xs font-medium text-slate-500">
                {event.seatsAvailable} available
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => updateCount(tickets - 1)}
                disabled={tickets <= 1}
                className="w-10 h-10 rounded-xl border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <Minus className="w-4 h-4" />
              </button>
              <input
                type="number"
                min={1}
                max={event.seatsAvailable}
                step={1}
                value={tickets}
                onChange={(e) => updateCount(parseInt(e.target.value, 10))}
                className="flex-1 text-center py-2 rounded-xl border border-slate-300 text-base font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => updateCount(tickets + 1)}
                disabled={tickets >= event.seatsAvailable}
                className="w-10 h-10 rounded-xl border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-between">
            <div>
              <span className="block text-xs font-semibold text-indigo-700">Total Amount</span>
              <span className="text-xs text-indigo-600">
                {tickets} × {'$' + Number(event.ticketPrice).toFixed(2)}
              </span>
            </div>
            <span className="text-2xl font-extrabold text-indigo-900">{'$' + total}</span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 disabled:opacity-50"
            >
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
`,

  'frontend/src/components/EventFormModal.jsx': `import React, { useEffect, useState } from 'react';
import { X, CalendarPlus } from 'lucide-react';

function toDateTimeLocal(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return (
    date.getFullYear() +
    '-' +
    pad(date.getMonth() + 1) +
    '-' +
    pad(date.getDate()) +
    'T' +
    pad(date.getHours()) +
    ':' +
    pad(date.getMinutes())
  );
}

const emptyForm = {
  eventCode: '',
  name: '',
  venue: '',
  category: 'concert',
  dateTime: '',
  ticketPrice: '',
  seatsAvailable: ''
};

export function EventFormModal({ open, initialEvent, loading, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialEvent) {
      setForm({
        eventCode: initialEvent.eventCode || '',
        name: initialEvent.name || '',
        venue: initialEvent.venue || '',
        category: initialEvent.category || 'concert',
        dateTime: toDateTimeLocal(initialEvent.dateTime),
        ticketPrice: String(initialEvent.ticketPrice ?? ''),
        seatsAvailable: String(initialEvent.seatsAvailable ?? '')
      });
    } else {
      const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
      setForm({ ...emptyForm, dateTime: toDateTimeLocal(nextWeek) });
    }
  }, [initialEvent, open]);

  if (!open) return null;

  const isEditing = Boolean(initialEvent);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      eventCode: form.eventCode.trim().toUpperCase(),
      name: form.name.trim(),
      venue: form.venue.trim(),
      category: form.category.trim().toLowerCase(),
      dateTime: new Date(form.dateTime).toISOString(),
      ticketPrice: Number(form.ticketPrice),
      seatsAvailable: parseInt(form.seatsAvailable, 10)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="animate-fade-slide w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-100 text-indigo-600">
              <CalendarPlus className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              {isEditing ? 'Edit Event Details' : 'Create New Event'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Event Code
              </label>
              <input
                type="text"
                required
                value={form.eventCode}
                onChange={handleChange('eventCode')}
                placeholder="EVT-2026-101"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono uppercase focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Category
              </label>
              <select
                value={form.category}
                onChange={handleChange('category')}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="concert">Concert</option>
                <option value="conference">Conference</option>
                <option value="sports">Sports</option>
                <option value="theatre">Theatre</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Event Name
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={handleChange('name')}
              placeholder="Summer Symphony Night"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Venue
            </label>
            <input
              type="text"
              required
              value={form.venue}
              onChange={handleChange('venue')}
              placeholder="Grand Civic Arena, Mumbai"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Date & Time
            </label>
            <input
              type="datetime-local"
              required
              value={form.dateTime}
              onChange={handleChange('dateTime')}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Ticket Price ($)
              </label>
              <input
                type="number"
                required
                min={0}
                step="0.01"
                value={form.ticketPrice}
                onChange={handleChange('ticketPrice')}
                placeholder="49.99"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Seats Available
              </label>
              <input
                type="number"
                required
                min={0}
                step={1}
                value={form.seatsAvailable}
                onChange={handleChange('seatsAvailable')}
                placeholder="150"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm shadow-indigo-200 disabled:opacity-50"
            >
              {loading ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
`,

  'frontend/src/components/AddSeatsModal.jsx': `import React, { useEffect, useState } from 'react';
import { X, PlusCircle } from 'lucide-react';

export function AddSeatsModal({ event, loading, onClose, onSubmit }) {
  const [seats, setSeats] = useState(25);

  useEffect(() => {
    setSeats(25);
  }, [event]);

  if (!event) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(event.id, parseInt(seats, 10));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="animate-fade-slide w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-600">
              <PlusCircle className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Add Seats</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-sm font-bold text-slate-900">{event.name}</p>
            <p className="text-xs text-slate-500 mt-0.5">
              Current available seats: <strong className="text-slate-800">{event.seatsAvailable}</strong>
            </p>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Additional Seats
            </label>
            <input
              type="number"
              required
              min={1}
              step={1}
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Seats'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
`,

  'frontend/src/pages/EventsDashboard.jsx': `import React, { useCallback, useEffect, useState } from 'react';
import { Search, SlidersHorizontal, RotateCcw, Calendar, Sparkles } from 'lucide-react';
import { api } from '../api/client';
import { BookingModal } from '../components/BookingModal';
import { EventCard } from '../components/EventCard';

const initialFilters = {
  name: '',
  venue: '',
  category: 'all',
  startDate: '',
  endDate: '',
  minPrice: '',
  maxPrice: ''
};

export function EventsDashboard({ onNotify, onBookingCreated }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(initialFilters);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  const hasActiveFilters = Object.entries(filters).some(([k, v]) =>
    k === 'category' ? v !== 'all' : String(v).trim() !== ''
  );

  const fetchEvents = useCallback(
    async (activeFilters) => {
      setLoading(true);
      try {
        const filtering = Object.entries(activeFilters).some(([k, v]) =>
          k === 'category' ? v !== 'all' : String(v).trim() !== ''
        );
        const data = filtering
          ? await api.searchEvents(activeFilters)
          : await api.getEvents();
        setEvents(data);
      } catch (err) {
        onNotify(err.message, 'error');
      } finally {
        setLoading(false);
      }
    },
    [onNotify]
  );

  useEffect(() => {
    fetchEvents(initialFilters);
  }, [fetchEvents]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEvents(filters);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    fetchEvents(initialFilters);
  };

  const handleBookConfirm = async (eventId, tickets) => {
    setBookingLoading(true);
    try {
      const booking = await api.bookTickets(eventId, tickets);
      onNotify(
        'Booked ' +
          booking.tickets +
          ' ticket' +
          (booking.tickets === 1 ? '' : 's') +
          ' for ' +
          booking.event.name +
          '!'
      );
      setSelectedEvent(null);
      await fetchEvents(filters);
      if (onBookingCreated) {
        onBookingCreated();
      }
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setBookingLoading(false);
    }
  };

  const totalSeats = events.reduce((sum, ev) => sum + Number(ev.seatsAvailable || 0), 0);

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-7 sm:p-10 text-white shadow-xl shadow-indigo-200/60">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Live Upcoming Events</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Discover and book your next live experience
            </h1>
            <p className="mt-2.5 text-indigo-100 text-sm sm:text-base">
              Browse verified upcoming concerts, conferences, sports fixtures, and theatre shows
              with instant seat confirmation.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs px-5 py-4 border border-white/15">
              <span className="block text-xs font-semibold text-indigo-100">Upcoming Events</span>
              <span className="text-3xl font-extrabold">{events.length}</span>
            </div>
            <div className="rounded-2xl bg-white/15 backdrop-blur-xs px-5 py-4 border border-white/15">
              <span className="block text-xs font-semibold text-indigo-100">Available Seats</span>
              <span className="text-3xl font-extrabold">{totalSeats}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-4 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.name}
                onChange={(e) => setFilters((p) => ({ ...p, name: e.target.value }))}
                placeholder="Search by event name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="md:col-span-3">
              <input
                type="text"
                value={filters.venue}
                onChange={(e) => setFilters((p) => ({ ...p, venue: e.target.value }))}
                placeholder="Filter by venue..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="md:col-span-2">
              <select
                value={filters.category}
                onChange={(e) => setFilters((p) => ({ ...p, category: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Categories</option>
                <option value="concert">Concert</option>
                <option value="conference">Conference</option>
                <option value="sports">Sports</option>
                <option value="theatre">Theatre</option>
              </select>
            </div>

            <div className="md:col-span-3 flex items-center gap-2">
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className={[
                  'p-2.5 rounded-xl border text-sm transition-colors',
                  showAdvanced
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                    : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                ].join(' ')}
                title="Date & Price Filters"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-2.5 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-50"
                  title="Reset Filters"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {showAdvanced && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={filters.startDate}
                  onChange={(e) => setFilters((p) => ({ ...p, startDate: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={filters.endDate}
                  onChange={(e) => setFilters((p) => ({ ...p, endDate: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Min Price ($)
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={filters.minPrice}
                  onChange={(e) => setFilters((p) => ({ ...p, minPrice: e.target.value }))}
                  placeholder="0"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  Max Price ($)
                </label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters((p) => ({ ...p, maxPrice: e.target.value }))}
                  placeholder="500"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          )}
        </form>
      </section>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="h-72 rounded-2xl bg-white border border-slate-200 animate-pulse"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No upcoming events found</h3>
          <p className="text-sm text-slate-500 mt-1">
            Try adjusting your search filters or check back later for new releases.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
            >
              Clear All Filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} onBook={setSelectedEvent} />
          ))}
        </div>
      )}

      <BookingModal
        event={selectedEvent}
        loading={bookingLoading}
        onClose={() => setSelectedEvent(null)}
        onConfirm={handleBookConfirm}
      />
    </div>
  );
}
`,

  'frontend/src/pages/MyBookings.jsx': `import React, { useState } from 'react';
import { Calendar, MapPin, Ticket, Clock, XCircle, CheckCircle2, Ban } from 'lucide-react';
import { api } from '../api/client';
import { ConfirmModal } from '../components/ConfirmModal';

export function MyBookings({ bookings, loading, onRefresh, onNotify }) {
  const [targetBooking, setTargetBooking] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const totalSpent = confirmedBookings.reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  const handleCancelConfirm = async () => {
    if (!targetBooking) return;
    setCancelling(true);
    try {
      await api.cancelBooking(targetBooking.id);
      onNotify('Booking cancelled and tickets returned to availability.');
      setTargetBooking(null);
      await onRefresh();
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Bookings
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Review your booked tickets and manage eligible cancellations before event start.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-xs">
            <span className="block text-[11px] font-semibold uppercase text-slate-400">
              Active Bookings
            </span>
            <span className="text-lg font-extrabold text-slate-900">
              {confirmedBookings.length}
            </span>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 shadow-xs">
            <span className="block text-[11px] font-semibold uppercase text-slate-400">
              Total Spent
            </span>
            <span className="text-lg font-extrabold text-indigo-600">
              {'$' + totalSpent.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="h-36 rounded-2xl bg-white border border-slate-200 animate-pulse" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto mb-4">
            <Ticket className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No bookings yet</h3>
          <p className="text-sm text-slate-500 mt-1">
            Head over to Upcoming Events to reserve your seats.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const eventStart = new Date(booking.event.dateTime);
            const hasStarted = eventStart.getTime() <= Date.now();
            const isCancelled = booking.status === 'cancelled';
            const canCancel = !isCancelled && !hasStarted;

            return (
              <div
                key={booking.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="space-y-2.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700">
                      {booking.event.eventCode}
                    </span>
                    <span className="text-xs font-semibold uppercase px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700">
                      {booking.event.category}
                    </span>
                    <span
                      className={[
                        'inline-flex items-center gap-1 text-xs font-bold uppercase px-2.5 py-0.5 rounded-full',
                        isCancelled
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                      ].join(' ')}
                    >
                      {isCancelled ? (
                        <Ban className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{booking.event.name}</h3>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-indigo-500" />
                      {eventStart.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-indigo-500" />
                      {booking.event.venue}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Clock className="w-3.5 h-3.5" />
                      Booked {new Date(booking.bookedAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-5 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase text-slate-400">
                        Tickets
                      </span>
                      <span className="text-lg font-extrabold text-slate-900">
                        {booking.tickets}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold uppercase text-slate-400">
                        Total Price
                      </span>
                      <span className="text-lg font-extrabold text-slate-900">
                        {'$' + Number(booking.totalPrice).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {canCancel ? (
                    <button
                      type="button"
                      onClick={() => setTargetBooking(booking)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-sm font-semibold transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Cancel</span>
                    </button>
                  ) : (
                    <span className="text-xs font-medium text-slate-400 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                      {isCancelled ? 'Cancelled' : 'Event Started'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        open={Boolean(targetBooking)}
        title="Cancel Booking"
        message={
          targetBooking
            ? 'Are you sure you want to cancel your ' +
              targetBooking.tickets +
              ' ticket(s) for "' +
              targetBooking.event.name +
              '"? Your seats will be released immediately.'
            : ''
        }
        confirmLabel="Yes, Cancel Booking"
        destructive
        loading={cancelling}
        onConfirm={handleCancelConfirm}
        onCancel={() => setTargetBooking(null)}
      />
    </div>
  );
}
`,

  'frontend/src/pages/AdminDashboard.jsx': `import React, { useCallback, useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, PlusCircle, Calendar } from 'lucide-react';
import { api } from '../api/client';
import { AddSeatsModal } from '../components/AddSeatsModal';
import { ConfirmModal } from '../components/ConfirmModal';
import { EventFormModal } from '../components/EventFormModal';

export function AdminDashboard({ onNotify }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [saving, setSaving] = useState(false);
  const [seatsEvent, setSeatsEvent] = useState(null);
  const [addingSeats, setAddingSeats] = useState(false);
  const [deletingEvent, setDeletingEvent] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadAllEvents = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getEvents(true);
      setEvents(data);
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    loadAllEvents();
  }, [loadAllEvents]);

  const handleSaveEvent = async (payload) => {
    setSaving(true);
    try {
      if (editingEvent) {
        await api.updateEvent(editingEvent.id, payload);
        onNotify('Event "' + payload.name + '" updated successfully.');
      } else {
        await api.createEvent(payload);
        onNotify('Event "' + payload.name + '" created successfully.');
      }
      setFormOpen(false);
      setEditingEvent(null);
      await loadAllEvents();
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddSeats = async (eventId, seats) => {
    setAddingSeats(true);
    try {
      await api.addSeats(eventId, seats);
      onNotify('Added ' + seats + ' seat(s) successfully.');
      setSeatsEvent(null);
      await loadAllEvents();
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setAddingSeats(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingEvent) return;
    setDeleting(true);
    try {
      await api.deleteEvent(deletingEvent.id);
      onNotify('Event "' + deletingEvent.name + '" deleted.');
      setDeletingEvent(null);
      await loadAllEvents();
    } catch (err) {
      onNotify(err.message, 'error');
    } finally {
      setDeleting(false);
    }
  };

  const upcomingCount = events.filter(
    (e) => new Date(e.dateTime).getTime() > Date.now()
  ).length;
  const totalSeats = events.reduce((sum, e) => sum + Number(e.seatsAvailable || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Admin Console
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Create, update, remove events, and adjust seat inventory in real time.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingEvent(null);
            setFormOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm shadow-indigo-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Event</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Total Events
          </span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{events.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Upcoming Events
          </span>
          <p className="text-2xl font-extrabold text-indigo-600 mt-1">{upcomingCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Seats Inventory
          </span>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{totalSeats}</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900">No events created yet</h3>
            <p className="text-sm text-slate-500 mt-1">
              Click &quot;Add New Event&quot; to publish your first event.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-3.5">Event</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Date & Time</th>
                  <th className="px-5 py-3.5">Price</th>
                  <th className="px-5 py-3.5">Seats</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {events.map((event) => {
                  const isPast = new Date(event.dateTime).getTime() <= Date.now();
                  return (
                    <tr key={event.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-4">
                        <div className="font-bold text-slate-900">{event.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                          <span className="font-mono font-semibold text-indigo-600">
                            {event.eventCode}
                          </span>
                          <span>·</span>
                          <span>{event.venue}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase bg-slate-100 text-slate-700">
                          {event.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="text-slate-800 font-medium">
                          {new Date(event.dateTime).toLocaleDateString()}
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-1.5">
                          <span>{new Date(event.dateTime).toLocaleTimeString()}</span>
                          {isPast && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-200 text-slate-600 text-[10px] font-bold uppercase">
                              Past
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4 font-bold text-slate-900">
                        {'$' + Number(event.ticketPrice).toFixed(2)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={[
                            'inline-block px-2.5 py-1 rounded-lg text-xs font-bold',
                            event.seatsAvailable === 0
                              ? 'bg-rose-100 text-rose-700'
                              : 'bg-emerald-100 text-emerald-700'
                          ].join(' ')}
                        >
                          {event.seatsAvailable}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSeatsEvent(event)}
                            title="Add Seats"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold transition-colors"
                          >
                            <PlusCircle className="w-3.5 h-3.5" />
                            <span>Seats</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingEvent(event);
                              setFormOpen(true);
                            }}
                            title="Edit Event"
                            className="p-2 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingEvent(event)}
                            title="Delete Event"
                            className="p-2 rounded-lg text-slate-600 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <EventFormModal
        open={formOpen}
        initialEvent={editingEvent}
        loading={saving}
        onClose={() => {
          setFormOpen(false);
          setEditingEvent(null);
        }}
        onSubmit={handleSaveEvent}
      />

      <AddSeatsModal
        event={seatsEvent}
        loading={addingSeats}
        onClose={() => setSeatsEvent(null)}
        onSubmit={handleAddSeats}
      />

      <ConfirmModal
        open={Boolean(deletingEvent)}
        title="Delete Event"
        message={
          deletingEvent
            ? 'Are you sure you want to permanently delete "' +
              deletingEvent.name +
              '" (' +
              deletingEvent.eventCode +
              ')?'
            : ''
        }
        confirmLabel="Delete Event"
        destructive
        loading={deleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeletingEvent(null)}
      />
    </div>
  );
}
`,

  'frontend/src/App.jsx': `import React, { useCallback, useEffect, useState } from 'react';
import { api } from './api/client';
import { AuthForm } from './components/AuthForm';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { useAuth } from './context/AuthContext';
import { AdminDashboard } from './pages/AdminDashboard';
import { EventsDashboard } from './pages/EventsDashboard';
import { MyBookings } from './pages/MyBookings';

export default function App() {
  const { isAuthenticated, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('events');
  const [bookings, setBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const fetchMyBookings = useCallback(async () => {
    if (!isAuthenticated) return;
    setBookingsLoading(true);
    try {
      const data = await api.getMyBookings();
      setBookings(data);
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setBookingsLoading(false);
    }
  }, [isAuthenticated, addToast]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchMyBookings();
    } else {
      setBookings([]);
      setActiveTab('events');
    }
  }, [isAuthenticated, fetchMyBookings]);

  useEffect(() => {
    if (activeTab === 'admin' && !isAdmin) {
      setActiveTab('events');
    }
  }, [activeTab, isAdmin]);

  if (!isAuthenticated) {
    return (
      <>
        <AuthForm onNotify={addToast} />
        <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  const confirmedCount = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        confirmedCount={confirmedCount}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'events' && (
          <EventsDashboard onNotify={addToast} onBookingCreated={fetchMyBookings} />
        )}
        {activeTab === 'bookings' && (
          <MyBookings
            bookings={bookings}
            loading={bookingsLoading}
            onRefresh={fetchMyBookings}
            onNotify={addToast}
          />
        )}
        {activeTab === 'admin' && isAdmin && <AdminDashboard onNotify={addToast} />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>EventPulse Ticket Booking System</span>
          <span>Node.js · TypeScript · Express · SQLite · React · Tailwind CSS</span>
        </div>
      </footer>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
`
};

function generateProject() {
  for (const [relativePath, content] of Object.entries(files)) {
    const fullPath = path.join(rootDir, relativePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
  }

  console.log('Project created at: ' + rootDir);
  console.log('Next steps:');
  console.log('  1. cd event-ticket-booking-system');
  console.log('  2. npm run install:all');
  console.log('  3. npm run test:backend');
  console.log('  4. npm run dev:backend');
  console.log('  5. npm run dev:frontend');
}

try {
  generateProject();
} catch (error) {
  console.error('Failed to generate project:', error);
  process.exit(1);
}