# Hospital Management System Prototype

## Features
- Admin login with PHP/MySQL validation
- Dashboard with summary cards
- Patients, Doctors, Appointments, and Reports modules
- CRUD operations through PHP REST APIs
- Responsive React UI

## Project Structure
- src/components - shared UI components
- src/pages - page-level views
- src/services - API service layer
- src/assets - static assets
- api - PHP backend endpoints
- database - SQL schema and sample data

## Run Locally
1. Start a local PHP server from the project root:
   - `php -S 127.0.0.1:8000 -t .`
   - The frontend expects the PHP API at `http://127.0.0.1:8000/api`
2. Make sure MySQL is running and import the SQL file from `database/hospital_management.sql`.
3. Update database credentials in `api/db.php` if needed.
4. Install frontend dependencies:
   - `npm install`
5. Start the React app:
   - `npm run dev`
6. Open the app in the browser and log in with:
   - Username: `admin`
   - Password: `admin123`
