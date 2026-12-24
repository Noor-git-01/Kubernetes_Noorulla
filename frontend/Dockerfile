

# 1. Use Node.js as the base image
FROM node:22-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package files
ADD package.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy frontend application files
COPY . .

# 6. Expose frontend port
EXPOSE 3000

# 7. Start frontend application
CMD ["npm", "start"]