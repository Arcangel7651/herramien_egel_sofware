FROM nginx:alpine
COPY . /usr/share/nginx/html
# Plantilla: al arrancar, nginx pone el valor de EGEL_HOST (archivo .env) y la guarda como conf.d/default.conf.
COPY nginx.conf /etc/nginx/templates/default.conf.template
# Carpeta del progreso compartido (volumen "progreso"); nginx debe poder escribir en ella.
RUN mkdir -p /var/lib/egel/sync /var/lib/egel/tmp && chown -R nginx:nginx /var/lib/egel
EXPOSE 80
