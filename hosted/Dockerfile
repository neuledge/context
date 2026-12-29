# The docs server with every library already inside. No volume, no download at run time.
FROM node:22-bookworm@sha256:43ec2f95b8038531965a53e6f0ac513eaf732ca2e94684e3f68f8720884201a7 AS build
WORKDIR /app
COPY . .
RUN corepack enable \
  && pnpm install --frozen-lockfile \
  && pnpm build \
  && pnpm --filter @neuledge/context deploy --prod --legacy /deploy
# Change DOCS_DATE to fetch the documentation again.
ARG DOCS_DATE
RUN echo "docs of ${DOCS_DATE}" \
  && pnpm --filter @neuledge/registry registry build-all --output /packages --allow-failures 10

FROM node:22-bookworm-slim
ENV HOME=/data NODE_ENV=production
WORKDIR /app
COPY --from=build /deploy ./
COPY --from=build /packages /data/.context/packages
COPY hosted/serve.sh /serve.sh
USER 10001:10001
EXPOSE 8080
CMD ["sh", "/serve.sh"]
