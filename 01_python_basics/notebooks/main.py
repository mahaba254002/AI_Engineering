from fastapi import FastAPI
from pydantic import BaseModel,Field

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
