FROM python:3.10.12-slim

RUN apt-get update && apt-get install -y \
    libpq-dev \
    gcc \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY . /app

RUN pip install --no-cache-dir -r requirements.txt

RUN apt-get purge -y --auto-remove gcc

ENV FLASK_ENV=production

ENV FLASK_RUN_HOST=0.0.0.0
ENV INSIDE_DOCKER=TRUE
