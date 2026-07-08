-- =============================================================
--  SnackStyleRide — Oracle DB Schema
--  Run this script once in SQL*Plus / SQL Developer / DBeaver
--  Connected as: SYSTEM (or your schema user) on XEPDB1
-- =============================================================

-- Drop tables if re-creating (order matters due to foreign keys)
BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE SSR_DRESS_ORDERS CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE SSR_VEHICLE_BOOKINGS CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE SSR_ORDERS CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE SSR_USERS CASCADE CONSTRAINTS';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE SSR_USERS_SEQ';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE SSR_ORDERS_SEQ';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE SSR_VB_SEQ';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/
BEGIN
  EXECUTE IMMEDIATE 'DROP SEQUENCE SSR_DO_SEQ';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/

-- =============================================================
-- SEQUENCES (auto-increment IDs)
-- =============================================================
CREATE SEQUENCE SSR_USERS_SEQ START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE SSR_ORDERS_SEQ START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE SSR_VB_SEQ    START WITH 1 INCREMENT BY 1 NOCACHE;
CREATE SEQUENCE SSR_DO_SEQ    START WITH 1 INCREMENT BY 1 NOCACHE;

-- =============================================================
-- TABLE: SSR_USERS
-- =============================================================
CREATE TABLE SSR_USERS (
    ID            NUMBER        DEFAULT SSR_USERS_SEQ.NEXTVAL PRIMARY KEY,
    USERNAME      VARCHAR2(100) NOT NULL,
    PASSWORD_HASH VARCHAR2(255) NOT NULL,
    ROLE          VARCHAR2(20)  DEFAULT 'customer'
                                CHECK (ROLE IN ('admin','vendor','customer')),
    CREATED_AT    TIMESTAMP     DEFAULT SYSTIMESTAMP,
    CONSTRAINT UQ_SSR_USERNAME UNIQUE (USERNAME)
);

-- =============================================================
-- TABLE: SSR_ORDERS  (snacks / cart checkout)
-- =============================================================
CREATE TABLE SSR_ORDERS (
    ID               NUMBER         DEFAULT SSR_ORDERS_SEQ.NEXTVAL PRIMARY KEY,
    USER_ID          NUMBER         NOT NULL
                                    REFERENCES SSR_USERS(ID) ON DELETE CASCADE,
    TOTAL_AMOUNT     NUMBER(10,2)   NOT NULL,
    PAYMENT_MODE     VARCHAR2(50)   NOT NULL,   -- UPI / Card / COD
    DELIVERY_ADDRESS VARCHAR2(500)  NOT NULL,
    DELIVERY_DATE    DATE,
    PLACED_AT        TIMESTAMP      DEFAULT SYSTIMESTAMP
);

-- =============================================================
-- TABLE: SSR_VEHICLE_BOOKINGS
-- =============================================================
CREATE TABLE SSR_VEHICLE_BOOKINGS (
    ID           NUMBER         DEFAULT SSR_VB_SEQ.NEXTVAL PRIMARY KEY,
    USER_ID      NUMBER         NOT NULL
                                REFERENCES SSR_USERS(ID) ON DELETE CASCADE,
    VEHICLE_NAME VARCHAR2(100)  NOT NULL,
    START_DATE   DATE           NOT NULL,
    END_DATE     DATE           NOT NULL,
    LOCATION     VARCHAR2(200)  NOT NULL,
    NEED_DRIVER  NUMBER(1)      DEFAULT 0 CHECK (NEED_DRIVER IN (0,1)),
    TOTAL_PRICE  NUMBER(10,2)   NOT NULL,
    BOOKED_AT    TIMESTAMP      DEFAULT SYSTIMESTAMP,
    CONSTRAINT CHK_VB_DATES CHECK (END_DATE >= START_DATE)
);

-- =============================================================
-- TABLE: SSR_DRESS_ORDERS
-- =============================================================
CREATE TABLE SSR_DRESS_ORDERS (
    ID          NUMBER        DEFAULT SSR_DO_SEQ.NEXTVAL PRIMARY KEY,
    USER_ID     NUMBER        NOT NULL
                              REFERENCES SSR_USERS(ID) ON DELETE CASCADE,
    DRESS_NAME  VARCHAR2(200) NOT NULL,
    MODE        VARCHAR2(10)  NOT NULL CHECK (MODE IN ('rent','buy')),
    TOTAL_PRICE NUMBER(10,2)  NOT NULL,
    ORDER_DATE  TIMESTAMP     DEFAULT SYSTIMESTAMP
);

-- =============================================================
-- INDEXES (for fast lookups by USER_ID)
-- =============================================================
CREATE INDEX IDX_ORDERS_USER     ON SSR_ORDERS(USER_ID);
CREATE INDEX IDX_VB_USER         ON SSR_VEHICLE_BOOKINGS(USER_ID);
CREATE INDEX IDX_DO_USER         ON SSR_DRESS_ORDERS(USER_ID);

-- =============================================================
-- SEED: Insert a default admin account (password: Admin@123)
-- =============================================================
INSERT INTO SSR_USERS (USERNAME, PASSWORD_HASH, ROLE)
VALUES ('admin', 'Admin@123', 'admin');

COMMIT;

-- =============================================================
-- Verification queries (run to confirm everything was created)
-- =============================================================
SELECT TABLE_NAME FROM USER_TABLES WHERE TABLE_NAME LIKE 'SSR_%' ORDER BY 1;
SELECT USERNAME, ROLE FROM SSR_USERS;
