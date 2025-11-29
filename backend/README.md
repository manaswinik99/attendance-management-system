## Backend - Employee Attendance System (Node + Express + MongoDB)

### Setup
1. Install dependencies: `npm install`
2. Provide environment variables: copy `.env.example` to `.env` and edit values.
3. Seed sample data: `npm run seed`
4. Start server: `npm start` (runs on PORT in .env, default 5000)

APIs:
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/auth/me (protected)

Attendance:
- POST /api/attendance/checkin (protected)
- POST /api/attendance/checkout (protected)
- GET  /api/attendance/my-history (protected)
- GET  /api/attendance/my-summary (protected)
- GET  /api/attendance/today (protected)

Manager:
- GET /api/attendance/all (manager only)
- GET /api/attendance/summary (manager only)
- GET /api/attendance/export (manager only) - CSV download

Seed creates two users: employee and manager.
