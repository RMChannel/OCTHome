import telebot
from flask import Flask, request, jsonify
from flask_cors import CORS

import os

# --- CONFIGURATION ---
# Use environment variables or fallback to defaults
BOT_TOKEN = os.environ.get('BOT_TOKEN')
CHAT_ID = os.environ.get('CHAT_ID')
CHAT_ID2= os.environ.get('CHAT_ID2')

bot = telebot.TeleBot(BOT_TOKEN)
app = Flask(__name__)
CORS(app)

@app.route('/request', methods=['POST'])
def handle_request():
    """
    Expects a JSON or Form POST request with:
    Nome, Cognome, Argomento, Messaggio
    """
    # Try to get JSON data, fallback to form data
    data = request.get_json(silent=True) or request.form

    if not data:
        return jsonify({"status": "error", "message": "No data received"}), 400

    nome = data.get('Nome')
    cognome = data.get('Cognome')
    email = data.get('Email')
    argomento = data.get('Argomento')
    messaggio = data.get('Messaggio')

    if not all([nome, cognome, email, argomento, messaggio]):
        return jsonify({"status": "error", "message": "All fields are mandatory"}), 400

    # Format the Telegram message
    telegram_text = (
        f"📩 *Nuovo Messaggio dal Sito*\n\n"
        f"👤 *Nome:* {nome}\n"
        f"👤 *Cognome:* {cognome}\n"
        f"📧 *Email:* {email}\n"
        f"📌 *Argomento:* {argomento}\n"
        f"💬 *Messaggio:*\n{messaggio}"
    )

    try:
        # Send the message to both specified chat IDs
        chat_ids = [CHAT_ID, CHAT_ID2]
        for cid in chat_ids:
            if cid:
                bot.send_message(cid, telegram_text, parse_mode='Markdown')
        return jsonify({"status": "success", "message": "Sent to Telegram"}), 200
    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    print("Starting Telegram Bot listener on http://0.0.0.0:8245/request")
    app.run(host='0.0.0.0', port=8245)
