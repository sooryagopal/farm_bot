# TODO: Create Admin Dashboard and Fix Farmer Dashboard User Data

## Steps to Complete:
- [x] Create Admin Dashboard page at `frontend/src/app/dashboard/admin/page.tsx` with basic admin features (user management, system stats)
- [x] Update Farmer Login page (`frontend/src/app/login/farmer/page.tsx`) to store JWT token and user data in localStorage after successful login
- [x] Update Farmer Dashboard (`frontend/src/app/dashboard/farmer/page.tsx`) to fetch real user data from `/api/user` endpoint using stored JWT token
- [x] Add profile button in Farmer Dashboard header that opens a modal showing detailed farmer info (name, email, phone, etc.)
- [x] Ensure all API calls in Farmer Dashboard include Authorization header with JWT token

## Followup Steps:
- [ ] Test admin login and dashboard access
- [ ] Test farmer login, dashboard display with real name, and profile modal
- [ ] Verify JWT authentication works for protected endpoints
