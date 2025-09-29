# FROM node:22-alpine AS build
# WORKDIR /app

# COPY package*.json ./
# # Install all project dependencies (including devDependencies like typescript)
# RUN npm install

# COPY . .
# # Increase memory limit for Node during build
# ENV NODE_OPTIONS=--max_old_space_size=4096
# RUN npm run build

# # Stage 2: Serve with NGINX
# FROM nginx:stable-alpine
# COPY --from=build /app/dist /usr/share/nginx/html
# COPY nginx.conf /etc/nginx/conf.d/default.conf
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]

FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]