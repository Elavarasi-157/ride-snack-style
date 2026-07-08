import oracledb

# Connect to OracleDB
conn = oracledb.connect(
    user="system",
    password="Krithika2603",
    dsn="localhost:1521/XEPDB1"
)

print("✅ Connected to Oracle Database!")

conn.close()
