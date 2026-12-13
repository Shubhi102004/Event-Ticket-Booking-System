EventPulse – Event Ticket Booking System
A full-stack event ticket booking application that allows users to discover upcoming events, book tickets, and manage their bookings. Administrators can create and manage events, update seat availability, and oversee event details.
Features
User features
- Register and log in using an email address and password.
- Browse upcoming events.
- Search and filter events by keyword, name, venue, category, date range, and ticket-price range.
- Book one or more tickets for an event.
- View personal booking history and booking status.
- Cancel a booking before the event starts.
- See seat availability updated when tickets are booked or cancelled.
Admin features
- Create, update, and delete events.
- Add seats to an existing event.
- View upcoming and past events.
- Manage event details such as event code, name, venue, category, date, ticket price, and available seats.
Validation and security
- Passwords are hashed using bcryptjs.
- JWT authentication protects private API routes.
- Role-based access control separates regular users from administrators.
- The API validates event details, ticket quantities, seat availability, and booking ownership.
- A booking cannot be made for a past event or cancelled after the event has started.
- Cancelling a valid booking restores the seats to the event.
Technology Stack
Layer	Technologies
Frontend	React 18, Vite, JavaScript, HTML5, CSS3, Tailwind CSS
Icons	Lucide React
Backend	Node.js, Express, TypeScript
Database	SQLite using sql.js, persisted to disk
Authentication	JSON Web Tokens (JWT), bcryptjs
Testing	Jest, ts-jest, Supertest


Project Structure
event-ticket-booking-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Environment configuration
│   │   ├── controllers/     # HTTP request handlers
│   │   ├── db/              # Database setup and seed data
│   │   ├── middleware/      # Authentication and error handling
│   │   ├── routes/          # API route definitions
│   │   ├── services/        # Application and business logic
│   │   ├── types/           # TypeScript types
│   │   ├── app.ts
│   │   └── server.ts
│   ├── tests/               # Jest and Supertest tests
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/             # API client
│   │   ├── components/      # Reusable UI components
│   │   ├── context/         # Authentication context
│   │   └── ...
│   └── ...
├── package.json
└── README.md
Prerequisites
Install the following before running the project:
- Node.js (preferably a current LTS release)
- npm (included with Node.js)
- Git
Getting Started
1. Clone the repository
git clone https://github.com/<your-username>/<your-repository-name>.git
cd <your-repository-name>
Replace the URL and directory name with your GitHub repository details.
2. Install dependencies
From the project root, run:
npm run install:all
This installs the backend and frontend dependencies.
3. Configure the backend environment
Create a .env file inside the backend directory by copying the example file:
cp backend/.env.example backend/.env
Set your values in backend/.env:
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
DB_PATH=./data/database.sqlite
Keep your actual .env file and production secrets out of GitHub. The .gitignore file excludes .env and SQLite database files.
4. Start the backend
Open a terminal at the project root and run:
npm run dev:backend
The backend API will be available at:
http://localhost:5000
The health-check endpoint is:
http://localhost:5000/api/health
The SQLite database is created at backend/data/database.sqlite by default. The application seeds demo users and sample events when the database is initialized.
5. Start the frontend
Open a second terminal at the project root and run:
npm run dev:frontend
Open the frontend in your browser:
http://localhost:5173
The Vite development server proxies /api requests to the backend at http://localhost:5000.
Demo Accounts
The backend seeds these local development accounts automatically:
Role	Email	Password
Admin	admin@eventhub.com	Admin@123
User	user@eventhub.com	User@123


Important: These are demo credentials for local development only. Change or remove seeded credentials and use secure account provisioning before deploying the application publicly. Do not use the default JWT secret in production.
API Reference
All routes are prefixed with /api. Protected endpoints require a JWT in the request header:
Authorization: Bearer <your-token>
Authentication
Method	Endpoint	Access	Description
POST	/api/auth/register	Public	Register a user and receive a token
POST	/api/auth/login	Public	Log in and receive a token


Example registration body:
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Password123"
}
Example login body:
{
  "email": "jane@example.com",
  "password": "Password123"
}
Events
Method	Endpoint	Access	Description
GET	/api/events	Authenticated	List upcoming events
GET	/api/events/search	Authenticated	Search and filter events
POST	/api/events	Admin	Create an event
PUT	/api/events/:id	Admin	Update an event
DELETE	/api/events/:id	Admin	Delete an event
POST	/api/events/:id/add-seats	Admin	Add seats to an event
POST	/api/events/:id/book	Authenticated	Book tickets for an event


The event search endpoint supports these query parameters:
- q – searches event name, venue, event code, and category.
- name – filters by event name.
- venue – filters by venue.
- category – filters by category.
- startDate and endDate – filter by event date range.
- minPrice and maxPrice – filter by ticket price.
- includePast – allows an admin to include past events.
Example event creation body:
{
  "eventCode": "CON-2026-010",
  "name": "Live Music Night",
  "venue": "City Arena",
  "category": "concert",
  "dateTime": "2027-03-15T18:30:00.000Z",
  "ticketPrice": 75,
  "seatsAvailable": 100
}
Example ticket booking body:
{
  "tickets": 2
}
Bookings
Method	Endpoint	Access	Description
GET	/api/bookings/me	Authenticated	Get the current user's bookings
POST	/api/bookings/:id/cancel	Booking owner	Cancel a booking before the event starts


Health check
Method	Endpoint	Access	Description
GET	/api/health	Public	Check API status


Running Tests
Run the backend test suite from the project root:
npm run test:backend
The test command runs Jest with coverage enabled. The backend test files cover authentication, event operations/search, ticket booking, and booking cancellation rules.

To build both applications:
npm run build:all
Database
The application uses SQLite through sql.js. The database is persisted to disk at:
backend/data/database.sqlite
The database schema includes:
- users – account details, password hashes, and user roles.
- events – event information, ticket prices, and available seats.
- bookings – booking owner, event, ticket quantity, total-price snapshot, booking date, and status.
AI Usage
Gemini was used to assist with scaffolding the initial project structure, REST API endpoints, SQLite persistence layer, Jest/Supertest test cases, and React/Tailwind frontend components. AI assistance helped accelerate boilerplate development and explore validation and edge cases. The generated code and application behavior should still be reviewed and tested before deployment.
Future Improvements
- Add a production-ready payment gateway.
- Add email confirmations and booking receipts.
- Add deployment configuration and production monitoring.
- Add end-to-end browser tests.
- Improve account administration and password-reset workflows.
