from fastapi import FastAPI,HTTPException,status
from fastapi.responses import JSONResponse
from pydantic import BaseModel,Field
from datetime import datetime

app = FastAPI()


@app.get("/")
def read_root():
    return {"Hello": "World"}


@app.get("/items/{item_id}")
def read_item(item_id: int, q: str | None = None):
    return {"item_id": item_id, "q": q}


# URL Example: /users?role=admin OR just /users
@app.get("/users")
def get_users(role: str | None = None):
    if role:
        return {"message": f"Filtering users by role: {role}"}
    return {"message": "Returning all users"}



@app.get("/books")
def read_books(title:str, ID:int):
    return {"title":title,"ID":ID}


class User(BaseModel):
    name:str
    age:int =Field(...,gt=0, lt=100)

@app.post("/users")
async def create_users(user:User):
      return {"name": user.name, "Age": user.age}


class Item(BaseModel):
    name: str
    price:float
    detail:str=None

@app.post("/items",status_code=status.HTTP_201_CREATED)
async def create_items(item:Item):
    response_data={
        "data":{"name":item.name,"price":item.price},
        "datetime":datetime.now().isoformat()
    }
    return JSONResponse(content=response_data)

@app.get("/custom_headers/")
async def custom_headers():
    headers = {"X-Custom-Header": "MyCustomHeaderValue"}
    return JSONResponse(content={"message": "Custom headers added!"},headers=headers)

items={1:{"name":"Mahaba",
          "age":26}}
@app.post("/exception_handling")
async def create_item(id:int):
    for key in items:
        if id not in items:
            raise HTTPException(
                status_code=404,
                detail="Item not found"
            )
        return id



from sqlalchemy import create_engine, text

SQLALCHEMY_DATABASE_URL = "postgresql://user:password@localhost:5432/mydatabase"
# PostgreSQL connection string
# Create the SQLAlchemy engine
engine = create_engine(SQLALCHEMY_DATABASE_URL)


@app.on_event("startup")
def connect_database():
    with engine.connect() as connection:
        connection.execute(text("SELECT 1"))

