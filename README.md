
#  Notepad App (Full Stack)

A modern full-stack Notepad application built with **React (Frontend)**, **Flask (Backend)**, and **PostgreSQL (Database)**.  
It features secure authentication using **JWT**, password hashing with **bcrypt**, and full CRUD operations for notes.

---

## Live Features

- User Authentication (Signup / Login)
- JWT-based secure sessions
- Create, Read, Update, Delete notes
- Per-user private notes
-  Fast React UI with real-time updates
-  Modern dark-themed UI (Tailwind + custom styling)
- Password hashing with bcrypt
- Protected backend routes with middleware
- PostgreSQL database integration

---

##  Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Lucide Icons
- Fetch API

### Backend
- Flask (Python)
- Flask-CORS
- PyJWT
- bcrypt
- psycopg2

### Database
- PostgreSQL

---

##  Project Structure

```

project-root/
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   └── styles (inline Tailwind/custom CSS)
│   └── package.json
│
├── backend/
│   ├── app.py
│   ├── notes.py
│   ├── db.py
│   └── .env
│
└── database/
└── PostgreSQL tables (users, notes)

````

---

##  Installation & Setup

###  Clone Repository
```bash
git clone 
cd notepad-app
````

---

###  Backend Setup (Flask)

#### Install dependencies

```bash
cd backend
pip install flask flask-cors psycopg2-binary pyjwt bcrypt python-dotenv
```

#### Create `.env` file

```env
DB_HOST=localhost
DB_NAME=your_database
DB_USER=your_user
DB_PASSWORD=your_password
SECRET_KEY=your_secret_key
```

#### Run backend server

```bash
python app.py
```

Backend runs at:

```
http://127.0.0.1:5000
```

---

### Database Setup (PostgreSQL)

Create tables:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password BYTEA NOT NULL
);

CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    text TEXT NOT NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE
);
```

---

### Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

##  Authentication Flow

1. User signs up → password hashed using bcrypt
2. User logs in → backend validates credentials
3. JWT token generated and returned
4. Token stored in localStorage
5. Token sent in Authorization header for protected routes
6. Backend middleware verifies token before access

---

##  API Endpoints

### Auth

| Method | Endpoint  | Description       |
| ------ | --------- | ----------------- |
| POST   | `/signup` | Create user       |
| POST   | `/login`  | Authenticate user |

---

### Notes (Protected)

| Method | Endpoint     | Description   |
| ------ | ------------ | ------------- |
| GET    | `/notes`     | Get all notes |
| POST   | `/notes`     | Create note   |
| PUT    | `/notes/:id` | Update note   |
| DELETE | `/notes/:id` | Delete note   |

---

##  Key Features Explained

###  JWT Middleware

Protects all notes routes by validating token:

* Expired tokens rejected
* Invalid tokens blocked
* User ID extracted from token

### Database Security

* Parameterized queries (prevents SQL injection)
* User-specific data isolation

###  React State Management

* Authentication state stored using `useState`
* Notes dynamically updated after CRUD actions
* LocalStorage used for persistent login

---

## UI Highlights

* Dark modern UI
* Smooth hover animations
* Responsive layout
* Clean typography (DM Sans + DM Serif Display)
* Icon-driven interactions

---

##  Future Improvements

*  Search notes feature
*  Categories / tags
*  Deploy backend (Render / Railway)
* Deploy frontend (Vercel / Netlify)
*  Rich text editor support


---

##  Security Notes

* Passwords are hashed using bcrypt
* JWT tokens expire after 2 hours
* Routes are protected using middleware
* User data is isolated per account

---

## 👨‍💻 Author

Built by **[Brian Ngoyoni]**

