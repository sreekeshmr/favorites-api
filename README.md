# Favorite Movies & TV Shows API

A RESTful API for managing favorite movies and TV shows built with Node.js, Express, TypeORM, and PostgreSQL.

## Features

- ✅ Add new movie/TV show entries
- ✅ List all entries with pagination
- ✅ Edit existing entries
- ✅ Delete entries
- ✅ Input validation
- ✅ Search by title (bonus feature)
- ✅ Database migrations
- ✅ Sample seed data

## Tech Stack

- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **ORM**: TypeORM
- **Validation**: Zod
- **Language**: TypeScript

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL
- npm or yarn

### Installation

1. **Clone and setup**
   ```bash
   git clone <repository-url>
   cd favorites-api
   npm install

2. **Database Setup**

 # Create database
psql -U postgres -c "CREATE DATABASE favorites_db;"

# Or use pgAdmin to create 'favorites_db' database

3. Environment Configuration

   PORT=3000
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   DB_NAME=favorites_db
   NODE_ENV=development

4. Run Migrations

   npm run migration:run

5. Seed Database

   npm run seed

6. Start Server

   # Development
   npm run dev

   # Production
   npm run build
   npm start

   The API will be available at http://localhost:3000

   API Endpoints
Method	Endpoint	Description	Parameters
GET	/health	Health check	-
POST	/api/media	Create new media entry	JSON body
GET	/api/media	List all entries	page, limit
GET	/api/media/search	Search by title	q, page, limit
GET	/api/media/:id	Get entry by ID	-
PUT	/api/media/:id	Update entry by ID	JSON body
DELETE	/api/media/:id	Delete entry by ID	-
