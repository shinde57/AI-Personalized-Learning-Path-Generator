from flask import Flask, render_template, request, redirect, url_for
from config import db, cursor

app = Flask(__name__)

# Home page
@app.route("/")
def home():
    return render_template("home.html")


# Register page
@app.route("/register")
def register():
    return render_template("register.html")


# Register form submit
@app.route("/register_user", methods=["POST"])
def register_user():

    name = request.form["name"]
    email = request.form["email"]
    password = request.form["password"]

    query = "INSERT INTO users (name,email,password) VALUES (%s,%s,%s)"
    values = (name,email,password)

    cursor.execute(query, values)
    db.commit()

    return redirect(url_for("login"))


# Login page
@app.route("/login")
def login():
    return render_template("login.html")


if __name__ == "__main__":
    app.run(debug=True)