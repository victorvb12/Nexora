FROM node:22-slim AS web
WORKDIR /web
COPY package.json vite.config.js index.html ./
COPY main.jsx App.jsx styles.css ./src/
RUN npm install && npm run build

FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY main.py .
COPY --from=web /web/dist ./static
CMD ["sh","-c","uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"]
