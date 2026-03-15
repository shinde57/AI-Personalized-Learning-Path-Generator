import mysql.connector

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",   # put correct password here
    database="truthlens"
)

cursor = db.cursor()