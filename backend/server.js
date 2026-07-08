// SnackStyleRide - Backend Server
// Node.js + Express + Oracle DB (oracledb thin mode - no Oracle Client needed)

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const oracledb = require("oracledb");

const app = express();
app.use(express.json());
app.use(cors());

// ─── Oracle DB Config ────────────────────────────────────────────────────────
// Values are loaded from backend/.env (DB_USER, DB_PASSWORD, DB_DSN, PORT)
const DB_CONFIG = {
  user: process.env.DB_USER || "SYSTEM",
  password: process.env.DB_PASSWORD || "Krithika2603",
  connectString: process.env.DB_DSN || "localhost:1521/XEPDB1",
};

console.log("DB config loaded from .env ->", {
  user: DB_CONFIG.user,
  connectString: DB_CONFIG.connectString,
  passwordLength: DB_CONFIG.password ? DB_CONFIG.password.length : 0,
});

// oracledb thin mode — no Oracle Instant Client required
oracledb.initOracleClient; // skip thick mode
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

// ─── DB Helper ───────────────────────────────────────────────────────────────
async function getConn() {
  return await oracledb.getConnection(DB_CONFIG);
}

async function run(sql, binds = [], opts = {}) {
  let conn;
  try {
    conn = await getConn();
    const result = await conn.execute(sql, binds, {
      autoCommit: true,
      ...opts,
    });
    return result;
  } finally {
    if (conn) await conn.close();
  }
}

// ─── Health check ────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "SnackStyleRide backend running ✅", status: "ok" });
});

app.get("/api/health", async (req, res) => {
  try {
    await run("SELECT 1 FROM DUAL");
    res.json({ db: "connected ✅" });
  } catch (e) {
    res.status(500).json({ db: "error ❌", detail: e.message });
  }
});

// ─── 1. AUTH — Register ──────────────────────────────────────────────────────
app.post("/api/register", async (req, res) => {
  const { username, password, role } = req.body;
  if (!["admin", "vendor", "customer"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }
  try {
    await run(
      `INSERT INTO SSR_USERS (USERNAME, PASSWORD_HASH, ROLE)
       VALUES (:1, :2, :3)`,
      [username, password, role]
    );
    res.json({ message: "User registered successfully!" });
  } catch (err) {
    if (err.errorNum === 1) {
      res.status(400).json({ error: "Username already exists" });
    } else {
      console.error("Register error:", err);
      res.status(500).json({ error: "Database error", detail: err.message });
    }
  }
});

// ─── 2. AUTH — Login ─────────────────────────────────────────────────────────
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const result = await run(
      `SELECT ID, USERNAME, ROLE FROM SSR_USERS
       WHERE USERNAME = :1 AND PASSWORD_HASH = :2
       FETCH FIRST 1 ROWS ONLY`,
      [username, password]
    );
    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    const user = result.rows[0];
    res.json({
      message: `Login successful as ${user.ROLE}`,
      role: user.ROLE,
      userId: user.ID,
      username: user.USERNAME,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Database error", detail: err.message });
  }
});

// ─── 3. VEHICLE BOOKING ──────────────────────────────────────────────────────
app.post("/api/vehicle/book", async (req, res) => {
  const {
    user_id,
    vehicle_name,
    start_date,
    end_date,
    location,
    need_driver,
    total_price,
  } = req.body;
  try {
    await run(
      `INSERT INTO SSR_VEHICLE_BOOKINGS
         (USER_ID, VEHICLE_NAME, START_DATE, END_DATE, LOCATION, NEED_DRIVER, TOTAL_PRICE)
       VALUES
         (:1, :2, TO_DATE(:3,'YYYY-MM-DD'), TO_DATE(:4,'YYYY-MM-DD'), :5, :6, :7)`,
      [
        user_id,
        vehicle_name,
        start_date,
        end_date,
        location,
        need_driver ? 1 : 0,
        total_price,
      ]
    );
    res.status(201).json({ message: "Vehicle booked successfully! ✅" });
  } catch (err) {
    console.error("Vehicle booking error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Fetch vehicle bookings for a user
app.get("/api/vehicle/bookings/:userId", async (req, res) => {
  try {
    const result = await run(
      `SELECT ID, VEHICLE_NAME, START_DATE, END_DATE, LOCATION,
              NEED_DRIVER, TOTAL_PRICE, BOOKED_AT
       FROM SSR_VEHICLE_BOOKINGS WHERE USER_ID = :1
       ORDER BY BOOKED_AT DESC`,
      [req.params.userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── 4. DRESS ORDERS ─────────────────────────────────────────────────────────
app.post("/api/dress/order", async (req, res) => {
  const { user_id, dress_name, mode, total_price } = req.body;
  try {
    await run(
      `INSERT INTO SSR_DRESS_ORDERS (USER_ID, DRESS_NAME, MODE, TOTAL_PRICE, ORDER_DATE)
       VALUES (:1, :2, :3, :4, SYSDATE)`,
      [user_id, dress_name, mode, total_price]
    );
    res.status(201).json({ message: "Dress order placed successfully! ✅" });
  } catch (err) {
    console.error("Dress order error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Fetch dress orders for a user
app.get("/api/dress/orders/:userId", async (req, res) => {
  try {
    const result = await run(
      `SELECT ID, DRESS_NAME, MODE, TOTAL_PRICE, ORDER_DATE
       FROM SSR_DRESS_ORDERS WHERE USER_ID = :1
       ORDER BY ORDER_DATE DESC`,
      [req.params.userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── 5. SNACK / GENERAL ORDERS ───────────────────────────────────────────────
app.post("/api/order", async (req, res) => {
  const { user_id, total_amount, payment_mode, delivery_address, delivery_date } =
    req.body;
  try {
    await run(
      `INSERT INTO SSR_ORDERS
         (USER_ID, TOTAL_AMOUNT, PAYMENT_MODE, DELIVERY_ADDRESS, DELIVERY_DATE, PLACED_AT)
       VALUES (:1, :2, :3, :4, TO_DATE(:5,'DD-MM-YYYY'), SYSDATE)`,
      [user_id, total_amount, payment_mode, delivery_address, delivery_date]
    );
    res.status(201).json({ message: "Order placed successfully! ✅" });
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Fetch general orders for a user
app.get("/api/orders/:userId", async (req, res) => {
  try {
    const result = await run(
      `SELECT ID, TOTAL_AMOUNT, PAYMENT_MODE, DELIVERY_ADDRESS,
              TO_CHAR(DELIVERY_DATE,'DD-MM-YYYY') AS DELIVERY_DATE,
              TO_CHAR(PLACED_AT,'DD-MM-YYYY HH24:MI') AS PLACED_AT
       FROM SSR_ORDERS WHERE USER_ID = :1
       ORDER BY PLACED_AT DESC`,
      [req.params.userId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── 6. ADMIN — All users ────────────────────────────────────────────────────
app.get("/api/users", async (req, res) => {
  try {
    const result = await run(
      `SELECT ID, USERNAME, ROLE, CREATED_AT FROM SSR_USERS ORDER BY CREATED_AT DESC`
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── 7. ADMIN — All orders dashboard ────────────────────────────────────────
app.get("/api/admin/orders", async (req, res) => {
  try {
    const [snacks, vehicles, dresses] = await Promise.all([
      run(
        `SELECT O.ID, U.USERNAME, O.TOTAL_AMOUNT, O.PAYMENT_MODE,
                O.DELIVERY_ADDRESS, TO_CHAR(O.DELIVERY_DATE,'DD-MM-YYYY') AS DELIVERY_DATE,
                TO_CHAR(O.PLACED_AT,'DD-MM-YYYY HH24:MI') AS PLACED_AT
         FROM SSR_ORDERS O JOIN SSR_USERS U ON O.USER_ID = U.ID
         ORDER BY O.PLACED_AT DESC`
      ),
      run(
        `SELECT B.ID, U.USERNAME, B.VEHICLE_NAME, B.LOCATION,
                TO_CHAR(B.START_DATE,'DD-MM-YYYY') AS START_DATE,
                TO_CHAR(B.END_DATE,'DD-MM-YYYY') AS END_DATE,
                B.NEED_DRIVER, B.TOTAL_PRICE,
                TO_CHAR(B.BOOKED_AT,'DD-MM-YYYY HH24:MI') AS BOOKED_AT
         FROM SSR_VEHICLE_BOOKINGS B JOIN SSR_USERS U ON B.USER_ID = U.ID
         ORDER BY B.BOOKED_AT DESC`
      ),
      run(
        `SELECT D.ID, U.USERNAME, D.DRESS_NAME, D.MODE, D.TOTAL_PRICE,
                TO_CHAR(D.ORDER_DATE,'DD-MM-YYYY HH24:MI') AS ORDER_DATE
         FROM SSR_DRESS_ORDERS D JOIN SSR_USERS U ON D.USER_ID = U.ID
         ORDER BY D.ORDER_DATE DESC`
      ),
    ]);
    res.json({
      snack_orders: snacks.rows,
      vehicle_bookings: vehicles.rows,
      dress_orders: dresses.rows,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Start ───────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 SnackStyleRide backend running at http://localhost:${PORT}`);
  console.log(`   Oracle DB: ${DB_CONFIG.connectString} (user: ${DB_CONFIG.user})`);
  console.log(`   Health:    http://localhost:${PORT}/api/health\n`);
});
