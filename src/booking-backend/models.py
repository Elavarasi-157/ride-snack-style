from pydantic import BaseModel
from typing import List

class User(BaseModel):
    username: str
    password: str

class OrderItem(BaseModel):
    item_type: str  # "vehicle", "snack", "dress"
    item_id: str
    quantity: int

class Order(BaseModel):
    username: str
    location: str
    start_date: str  # dd-mm-yyyy
    end_date: str
    driver_choice: str  # optional for vehicles
    items: List[OrderItem]
