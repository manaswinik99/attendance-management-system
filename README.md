# Employee Attendance System - Minimal Fullstack Boilerplate

This repository contains a minimal but working **Employee Attendance System**:
- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: Minimal React app (Parcel) demonstrating login, check-in, checkout and history.

## Structure
- backend/ : server code, models, routes, seed script
- frontend/: minimal React UI (login + dashboard)
- .env.example files included

## How to run locally
1. Start MongoDB locally or use a cloud MongoDB and set MONGO_URI in backend/.env
2. Backend:
   - cd backend
   - npm install
   - copy .env.example to .env and edit values
   - npm run seed   (creates sample employee and manager)
   - npm start
3. Frontend:
   - cd frontend
   - npm install
   - npm start
4. Login credentials (seeded):
   - Employee: employee@example.com / employee123
   - Manager: manager@example.com / manager123

## Notes for submission
- Add screenshots to backend/README.md if needed.
- You can extend frontend UI or replace with your React+Redux implementation.


## Submission Repo Name
This repository is prepared for GitHub under the name `attendance-management-system`.
