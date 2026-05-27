from sqlalchemy import Column, Integer, String, Float

from database import Base



class ExpenseDB(Base):

    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String)

    amount = Column(Float)

    category = Column(String)

    date = Column(String)



class UserDB(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    username = Column(String, unique=True)

    password = Column(String)