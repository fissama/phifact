# Phifact web: đóng gói game rồi phục vụ bằng nginx không cần quyền root.
# Context = gốc repo. Chạy: docker build -f deploy/web/Dockerfile -t phifact-web .
FROM node:22-alpine AS build
WORKDIR /repo
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund --ignore-scripts
COPY tools tools
COPY game game
# Mã bản: hiện ở /version.json và trong Cài đặt, game dùng nó để báo có bản mới.
ARG BUILD_ID=cuc-bo
ENV BUILD_ID=$BUILD_ID
RUN npm run build
# Harbor nằm sau Cloudflare nên mỗi layer phải dưới 100 MB. Ảnh để riêng một layer, chặn sớm nếu sắp chạm mức.
RUN mkdir -p /out/tranh && mv dist/tranh /out/tranh/tranh && mv dist /out/web \
 && test "$(du -sm /out/tranh | cut -f1)" -lt 85 || { echo "Ảnh vượt 85 MB, phải chia thêm layer"; exit 1; }

FROM nginxinc/nginx-unprivileged:1.29-alpine
COPY deploy/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --chmod=755 deploy/web/40-cau-hinh.sh /docker-entrypoint.d/40-cau-hinh.sh
COPY --from=build /out/tranh/ /usr/share/nginx/html/
COPY --from=build /out/web/ /usr/share/nginx/html/
EXPOSE 8080
