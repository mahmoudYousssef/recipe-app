# Recipe App

Live demo: https://recipe-app-web-nine.vercel.app

A full-stack recipe manager. Users can sign up, publish recipes with a cover photo, browse what everyone else has posted, and edit or delete the recipes they own.

Built as a learning project with the MERN stack (MongoDB, Express, React, Node), then cleaned up into a conventional `backend/` + `frontend/` layout.

## Features

- **Accounts**: register and sign in with email and password. Passwords are hashed with bcrypt and sessions use a JWT stored in `localStorage`.
- **Browse recipes**: the home page lists every recipe with its cover image, ingredients and instructions.
- **Add a recipe**: title, comma-separated ingredients, instructions and an image upload (multipart form).
- **My recipes**: a filtered view of the recipes the signed-in user created.
- **Edit and delete**: update a recipe or remove it from the list.
- **Image uploads**: cover images are stored on the API server under `backend/public/images/` and served at `/public/images/:file`.

Favourites is not implemented yet: `MyFavRecipes` is still a placeholder page.

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Vite 7, React Router 7, Axios, Bootstrap 5 (CDN), Tailwind, react-icons |
| Backend | Node.js, Express 5, Mongoose 8, JWT (`jsonwebtoken`), bcryptjs, multer, cors, dotenv |
| Database | MongoDB |

## Project structure

```
recipe-app/
├── backend/
│   ├── config/connectionDB.js    # Mongoose connection
│   ├── middleware/auth.js        # JWT verification middleware
│   ├── models/                   # Recipe and User schemas
│   ├── public/images/            # Uploaded cover images
│   ├── routes/                   # /recipe and /user routers
│   ├── server.js                 # Express app entry point
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/           # Navbar, cards, forms, modal
    │   ├── pages/                # Home, EditRecipe
    │   ├── api.js                # API base URL (VITE_API_URL)
    │   ├── App.jsx               # Routes
    │   └── main.jsx
    ├── index.html
    ├── .env.example
    └── package.json
```

## Run it locally

You need Node.js 18 or newer and a MongoDB database (a local `mongod` or a free MongoDB Atlas cluster).

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env    # then edit .env
npm run dev             # nodemon server.js, listens on http://localhost:5000
```

`backend/.env`:

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/recipe-app
SECRET_KEY=some-long-random-string
PORT=5000
```

`MONGO_URI` and `SECRET_KEY` are required: the server connects to Mongo on boot and signs JWTs with the secret. `.env` is git-ignored, only `.env.example` is committed.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env    # optional locally
npm run dev             # Vite dev server on http://localhost:5173
```

`frontend/.env`:

```dotenv
VITE_API_URL=http://localhost:5000
```

If `VITE_API_URL` is not set, the app calls `http://localhost:5000`, so the two defaults line up. Point it at your deployed API when the frontend is hosted somewhere else.

## API

Base URL in development: `http://localhost:5000`. Requests and responses are JSON, except recipe create/update, which are `multipart/form-data` because of the image upload. Protected routes need `Authorization: Bearer <token>`.

### Users

| Method | Route | Body | Notes |
| --- | --- | --- | --- |
| POST | `/user/register` | `email`, `password` | Creates a user, returns `{ message, token, user }` |
| POST | `/user/signin` | `email`, `password` | Returns `{ message, token, user }` |
| GET | `/user/:id` | - | Returns the user document |

### Recipes

| Method | Route | Body | Notes |
| --- | --- | --- | --- |
| GET | `/recipe` | - | All recipes |
| GET | `/recipe/:id` | - | One recipe |
| POST | `/recipe` | `title`, `ingredients`, `instructions`, `coverImage` (file) | Requires a token. `ingredients` is a comma-separated string and is stored as an array |
| PUT | `/recipe/:id` | same as POST | Updates a recipe |
| DELETE | `/recipe/:id` | - | Deletes a recipe |

### Other

| Method | Route | Notes |
| --- | --- | --- |
| GET | `/` | Health check, returns `Hello World!` |
| GET | `/public/images/:file` | Serves uploaded cover images |

## Known limitations

- `PUT /recipe/:id` and `DELETE /recipe/:id` are not behind the auth middleware yet; only `POST /recipe` checks the token.
- Uploaded images live on the API server's disk, which does not survive a redeploy on most free hosts. Moving uploads to Cloudinary or S3 is the next step.
- The register and sign-in responses include the full user document, including the password hash. It should be trimmed to `id` and `email`.
- Favourites is a placeholder page.
