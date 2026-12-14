#!/bin/sh
set -e

BACKEND_HOST=${BACKEND_HOST:-backend}
BACKEND_PORT=${BACKEND_PORT:-8080}
MAX_RETRIES=${MAX_RETRIES:-30}
RETRY_INTERVAL=${RETRY_INTERVAL:-2}

echo "⏳ Esperando a que el backend esté disponible en $BACKEND_HOST:$BACKEND_PORT..."

attempt=1
while [ $attempt -le $MAX_RETRIES ]; do
    if nc -z $BACKEND_HOST $BACKEND_PORT 2>/dev/null; then
        echo "✅ Backend disponible. Iniciando Nginx..."
        exec nginx -g "daemon off;"
    fi
    
    echo "   Intento $attempt/$MAX_RETRIES - reintentando en ${RETRY_INTERVAL}s..."
    sleep $RETRY_INTERVAL
    attempt=$((attempt + 1))
done

echo "❌ Error: No se pudo conectar al backend después de $MAX_RETRIES intentos"
exit 1
