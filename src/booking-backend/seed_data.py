from motor.motor_asyncio import AsyncIOMotorClient
import asyncio

client = AsyncIOMotorClient("mongodb://localhost:27017")
db = client["booking_db"]

vehicles = [
    {"name": "CAR", "price": 1000, "image": "veh1.jpg", "driver_option": "Self Drive"},
    {"name": "BIKE", "price": 500, "image": "veh1.jpg", "driver_option": "Self Drive"},
    {"name": "AC BUS", "price": 3000, "image": "veh1.jpg", "driver_option": "With Driver"},
    {"name": "VAN", "price": 1500, "image": "veh1.jpg", "driver_option": "With Driver"},
    {"name": "ELECTRIC CAR", "price": 1200, "image": "veh1.jpg", "driver_option": "Self Drive"}
]

snacks = [
    {"name": "Chips", "price": 50, "image": "snack1.jpg"},
    {"name": "Samosa", "price": 30, "image": "snack2.jpg"},
    {"name": "Juice", "price": 60, "image": "snack3.jpg"}
]

dresses = [
    {"name": "Kurti", "price": 800, "image": "dress1.jpg"},
    {"name": "Saree", "price": 1500, "image": "dress2.jpg"},
    {"name": "Lehenga", "price": 2500, "image": "dress3.jpg"}
]

async def seed():
    await db.vehicles.delete_many({})
    await db.snacks.delete_many({})
    await db.dresses.delete_many({})
    await db.vehicles.insert_many(vehicles)
    await db.snacks.insert_many(snacks)
    await db.dresses.insert_many(dresses)
    print("✅ Seeded vehicles, snacks, dresses")

asyncio.run(seed())
