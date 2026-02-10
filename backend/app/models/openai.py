import os 
from openai import OpenAI
from dotenv import load_dotenv

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def generate_response(message):


    user_message = data.get("message", "")
    response = client.chat.completions.create(
        model="gpt-5-nano",
        messages=[
            {"role": "system", "content": "You are a helpful assistant. You should keep your answers short and concise."},
            {"role": "user", "content": user_message}
        ]
    )

    reply = response.choices[0].message.content

    # Send JSON back to frontend
    return {"reply": reply}