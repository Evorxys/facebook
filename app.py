from flask import Flask, render_template

app = Flask(__name__)

# Home route
@app.route("/")
def home():
    return render_template("facebook.html")

# About route
@app.route("/about")
def about():
    return "<h1>About Page</h1><p>This is a simple Flask website.</p>"

if __name__ == "__main__":
    app.run(debug=True)
