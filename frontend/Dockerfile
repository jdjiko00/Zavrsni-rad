# Use an official node runtime as the parent image
FROM node:14

# Set the working directory in the container
WORKDIR /app

# Copy package*.json to the container
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the local source code to the container
COPY . ./

# Build the React app
RUN npm run build

RUN npm install serve --save
