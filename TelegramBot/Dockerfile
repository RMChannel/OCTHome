FROM python:3.9-slim

WORKDIR /app

# Installa le dipendenze
RUN pip install --no-cache-dir pyTelegramBotAPI Flask flask-cors

# Copia il codice
COPY script.py .

# Esponi la porta del bot
EXPOSE 8245

# Avvia il bot ascoltando su 0.0.0.0 per permettere l'accesso da altri container
CMD ["python", "script.py"]
