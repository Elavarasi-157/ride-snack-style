# SnackStyleRide — Full Stack Project

React frontend + Express/Node.js backend + Oracle XE database.

---

## Project Structure

```
ssr-project/
├── src/                  ← React frontend (unchanged from original)
│   ├── App.js
│   ├── FrontPage.js
│   ├── Vehicle.js
│   ├── SnackPage.js
│   ├── CartPage.js       ← now calls POST /api/order
│   ├── DressDetailsPage.js
│   ├── ...
├── public/
├── package.json          ← React app deps
│
└── backend/
    ├── server.js         ← Express server (all API routes)
    ├── schema.sql        ← Oracle DDL — run this FIRST
    ├── package.json      ← backend deps
    └── .env              ← DB credentials
```

---

## Step 1 — Set up Oracle Database

1. Make sure **Oracle XE** (or full Oracle DB) is running.
2. Open **SQL*Plus**, **SQL Developer**, or **DBeaver** and connect as `SYSTEM` to `XEPDB1`.
3. Run the schema script:

```sql
-- In SQL Developer: File → Open → schema.sql → Run Script (F5)
-- In SQL*Plus:
@/path/to/backend/schema.sql
```

This creates 4 tables:
| Table | Purpose |
|---|---|
| `SSR_USERS` | Login accounts (customer / vendor / admin) |
| `SSR_ORDERS` | Cart / snack checkout orders |
| `SSR_VEHICLE_BOOKINGS` | Vehicle rentals |
| `SSR_DRESS_ORDERS` | Dress rent/buy orders |

A default **admin** account is seeded: `admin / Admin@123`

---

## Step 2 — Configure .env

Edit `backend/.env`:

```env
DB_USER=SYSTEM
DB_PASSWORD=<your_oracle_password>
DB_DSN=localhost:1521/XEPDB1
PORT=5000
```

If your Oracle instance uses a different SID/service name, update `DB_DSN`.  
Common values: `localhost:1521/XE` · `localhost:1521/XEPDB1` · `localhost:1521/ORCL`

---

## Step 3 — Start the backend

```bash
cd backend
npm install
npm start
# → Server running at http://localhost:5000
# → Oracle DB: localhost:1521/XEPDB1
```

Test the connection:
```bash
curl http://localhost:5000/api/health
# {"db":"connected ✅"}
```

---

## Step 4 — Start the React frontend

```bash
# In the project root (ssr-project/)
npm install
npm start
# → App running at http://localhost:3000
```

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET  | `/api/health` | DB connectivity check |
| POST | `/api/register` | Register user `{username, password, role}` |
| POST | `/api/login` | Login `{username, password}` → `{role, userId}` |
| POST | `/api/vehicle/book` | Book a vehicle |
| GET  | `/api/vehicle/bookings/:userId` | User's vehicle bookings |
| POST | `/api/dress/order` | Place dress order |
| GET  | `/api/dress/orders/:userId` | User's dress orders |
| POST | `/api/order` | Place cart/snack order |
| GET  | `/api/orders/:userId` | User's snack orders |
| GET  | `/api/users` | All users (admin) |
| GET  | `/api/admin/orders` | All orders dashboard (admin) |

---

## Troubleshooting

**`ORA-12541: No listener`** — Oracle service isn't running. Start it:
```bash
# Windows (Services app) or:
lsnrctl start
sqlplus /nolog
conn sys as sysdba
startup
```

**`ORA-01017: invalid username/password`** — Check `.env` credentials match your Oracle setup.

**`ORA-00942: table does not exist`** — The schema.sql wasn't run yet. Run it in SQL Developer.

**CORS error in browser** — Make sure the backend is on port 5000 and running before opening the React app.
