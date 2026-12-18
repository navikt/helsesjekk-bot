FROM gcr.io/distroless/nodejs26-debian13@sha256:351a33934f885827006929ac6195ad0b6dacd860f039285affa9ff7f23daa578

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
