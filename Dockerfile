FROM gcr.io/distroless/nodejs26-debian13@sha256:31957e650e34d7657017e6ef29b22df1a29f3db7142a81cd4675df015eb2ffd3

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
