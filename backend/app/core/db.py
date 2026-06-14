import psycopg2
from sqlmodel import SQLModel, create_engine, Session
from .config import settings

engine = create_engine(settings.DATABASE_URL, echo=True)

def init_db():
    # Attempt to create database if it doesn't exist
    try:
        conn = psycopg2.connect(
            user=settings.POSTGRES_USER,
            password=settings.POSTGRES_PASSWORD,
            host=settings.POSTGRES_HOST,
            port=settings.POSTGRES_PORT,
            dbname="postgres"
        )
        conn.autocommit = True
        cursor = conn.cursor()
        cursor.execute(f"SELECT 1 FROM pg_database WHERE datname='{settings.POSTGRES_DB}'")
        exists = cursor.fetchone()
        if not exists:
            print(f"Database '{settings.POSTGRES_DB}' does not exist. Creating...")
            cursor.execute(f"CREATE DATABASE {settings.POSTGRES_DB}")
            print(f"Database '{settings.POSTGRES_DB}' created successfully.")
        cursor.close()
        conn.close()
    except Exception as e:
        print(f"Note: Could not check/create database '{settings.POSTGRES_DB}' automatically: {e}")

    # Automatically creates all registered SQLModel tables in PostgreSQL
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
