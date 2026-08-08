from fastapi import FastAPI,HTTPException,Depends
from sqlalchemy import Column, Integer,String,text, MetaData,Table, ForeignKey
from sqlalchemy.orm import Session
from database import Base,engine,get_db

app=FastAPI()

class UserModel(Base):
    __tablename__="users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(80))


Base.metadata.create_all(bind=engine)

@app.get("/users")
def read_users(skip: int=0,limit: int=10,db:Session=Depends(get_db)):
    users=db.query(UserModel).offset(skip).limit(limit).all()
    return users

q=text("SELECT id,username,email FROM users")
with Session(engine) as session:
    result=session.execute(q)
    for row in result:
        print(row)#returns a tuple
        print(f"id:{row[0]}  username:{row[1]}  email:{row[2]}")


obj=MetaData()
user_table=Table(
    "user_account",
    obj,
    Column("id",Integer,primary_key=True),
    Column("name",String(30),),
    Column("fullname",String,),
)

address_table=Table(
    "address",
    obj,
    Column("id", Integer, primary_key=True),
    Column("user_id", ForeignKey("user_account.id"), nullable=False),
    Column("email_address", String, nullable=False),
)

# Create tables in database
obj.create_all(engine)