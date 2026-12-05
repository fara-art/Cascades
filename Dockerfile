FROM nginx:stable-alpine
COPY --chmod=644 index.html style.css app.js /usr/share/nginx/html/
COPY assets/ /usr/share/nginx/html/assets/
RUN chmod -R a+rX /usr/share/nginx/html/assets
