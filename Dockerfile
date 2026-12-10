FROM gcr.io/distroless/nodejs26-debian13@sha256:8d5ac9d180d7ba1b2a728f5f42ad1e36d167a8e261fe7d899b982bef40a5ac89

WORKDIR /app

# Next.js app
COPY next-logger.config.cjs /app/
COPY .next/standalone /app/
COPY public /app/public/

# Drizzle migrations
COPY drizzle /app/drizzle

ENV NODE_ENV=production

EXPOSE 3000

CMD ["server.js"]
