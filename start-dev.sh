#!/bin/bash

# Script to start both client and server in development mode

echo "Starting InfraSight Development Environment..."

# Start server in background
echo "Starting server..."
cd server
npm run dev &

# Start client in background
echo "Starting client..."
cd ../client
npm run dev &

echo "Development servers started!"
echo "Client running on http://localhost:3000"
echo "Server running on http://localhost:5000"
echo "Press Ctrl+C to stop both servers"

# Wait for both processes
wait