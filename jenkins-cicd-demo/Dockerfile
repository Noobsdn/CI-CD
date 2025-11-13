FROM node:20-alpine
WORKDIR /usr/src/app
COPY app/package.json ./package.json
COPY app/package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --silent; else npm install --silent; fi
COPY app/ ./
EXPOSE 3000
HEALTHCHECK --interval=10s --timeout=2s --start-period=5s --retries=3 \
  CMD wget -qO- --timeout=2 http://127.0.0.1:3000/health || exit 1
CMD ["npm","start"]
