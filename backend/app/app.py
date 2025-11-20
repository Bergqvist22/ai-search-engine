from flask import Flask
from flask_cors import CORS
from .api.chat import chat_bp

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Register API blueprints.
    app.register_blueprint(chat_bp, url_prefix="/api")

    print(app)
    return app


app = create_app()

if __name__ == "__main__":
    app.run(debug=True)
