FROM python:3.14-slim

WORKDIR /workspace

COPY astro-pipeline/pyproject.toml /workspace/pyproject.toml

RUN pip install --no-cache-dir --upgrade pip \
    && pip install --no-cache-dir -e ".[dev]"