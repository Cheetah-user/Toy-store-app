# Toy Store E-Commerce App

A full-stack PERN (PostgreSQL, Express, React, Node.js) e-commerce storefront that features category browsing, user authentication, protected checkout routes, and it updates database inventory.

## Live Demo

* Live Storefront: https://toy-store-app-xft3.onrender.com
* Backend API: https://toy-store-api-k4l1.onrender.com/api/toys

## Features

* Catalog & Category Filtering: Browse all toys or filter dynamically by category. It also keeps track of stock.
* Authentication & Protected Routes: Sign up and sign in with bcrypt password hashing, JSON Web Tokens (JWT), and Express authenticateToken middleware protecting checkout endpoints.
* Redirects & Session Persistence: Preserves user sessions and checkout data across page refreshes via localStorage, and redirects guests back to their previous page after signing in.
* Checkout & Auto-Fill: Validates shipping inputs, subtracts purchased quantities from PostgreSQL inventory in real time, and auto-fills returning customers' most recent shipping address.
* Automated Testing: Includes backend API integration tests (Jest & Supertest) and frontend component tests (Vitest & React Testing Library).

## Tech Stack

* Frontend: React, React Router, Vite, CSS
* Backend: Node.js, Express, jsonwebtoken, bcrypt, pg
* Database: PostgreSQL
* Testing & Deployment: Jest, Supertest, Vitest, React Testing Library, Render

## Local Setup & Installation


1. Clone the Repository

```bash
git clone https://github.com/Cheetah-user/toy-store-app.git
cd toy-store-app
```

2. Set Up PostgreSQL Database

Create a local PostgreSQL database and run the schema and seed files inside server/:
```bash
cd server
psql -U postgres -d your_database_name -f schema.sql
psql -U postgres -d your_database_name -f data.sql
```

3. Configure Environment Variables

Create a server/.env file with your local PostgreSQL credentials and JWT secret:
```env
PGUSER=postgres
PGHOST=localhost
PGDATABASE=your_database_name
PGPASSWORD=your_password
PGPORT=5432
JWT_SECRET=your_secret_key
```

4. Install Dependencies & Run Both Servers

In one terminal (backend):
```bash
cd server
npm install
node index.js
```

In a second terminal (frontend):
```bash
npm install
npm run dev
```


## Running Tests

* Backend API Tests: cd server && npm test
* Frontend Component Tests: npm test

## Image Credits
* Photo by <a href="https://unsplash.com/@issaphotography?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Clarissa Watson</a> on <a href="https://unsplash.com/photos/white-and-brown-dog-plush-toy-fcWEuEtjae4?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@naopp?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Naoki Suzuki</a> on <a href="https://unsplash.com/photos/two-dolls-are-shown-one-wearing-a-hat-PdUYFYTfSp4?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@dhs4590?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Hoseung Han</a> on <a href="https://unsplash.com/photos/a-doll-sitting-on-top-of-a-wooden-table-MzO8Bu5pV9g?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@nilsschirmer?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Nils Schirmer</a> on <a href="https://unsplash.com/photos/a-pile-of-assorted-toy-cars-and-trucks-8WzqwCSM2oI?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@tengyart?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Олег Мороз</a> on <a href="https://unsplash.com/photos/girl-in-pink-dress-with-white-floral-headdress-WucnDgUdgn8?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@emily_c728?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">emily cheng</a> on <a href="https://unsplash.com/photos/a-doll-sitting-next-to-a-cup-of-tea-oG7GHZCDnqs?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@diasplora?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Lora Seis</a> on <a href="https://unsplash.com/photos/a-stuffed-animal-with-a-hat-dS5xpjW38Qk?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@beardynature?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Christopher Smith</a> on <a href="https://unsplash.com/photos/pink-bunny-rabbit-toy-sitting-down-P33Qumz3Luo?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@sandym10?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Sandy Millar</a> on <a href="https://unsplash.com/photos/selective-focus-photo-of-brown-teddy-bear-with-red-bow-S5pFhDxUXyw?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@isaacmartin?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Isaac Martin</a> on <a href="https://unsplash.com/photos/red-ferrari-458-italia-on-white-background-C09NUA6aM2o?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@defrino?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Defrino Maasy</a> on <a href="https://unsplash.com/photos/a-blue-ford-raptor-toy-truck-on-dirt-13cd96AQTXQ?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>
* Photo by <a href="https://unsplash.com/@natura_photos?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Gustavo</a> on <a href="https://unsplash.com/photos/yellow-sedan-die-cast-on-gravel-S-W9vDL5whU?utm_source=unsplash&amp;utm_medium=referral&amp;utm_content=creditCopyText">Unsplash</a>