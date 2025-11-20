from flask import Blueprint, jsonify, request

# Blueprint keeps chat endpoints isolated and easy to register.
chat_bp = Blueprint("chat", __name__)


@chat_bp.route("/chat", methods=["POST"])
def chat():
    
    data = request.get_json()
    

    return data