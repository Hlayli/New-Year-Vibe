# Бэкенд на Python (пока не используется)
# Будет нужен для хранения данных, статистики и т.д.

from flask import Flask

app = Flask(__name__)

@app.route('/')
def index():
    return "Сервер работает"

if __name__ == '__main__':
    app.run(debug=True)