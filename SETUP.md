# Resume Management System Setup

This project consists of a Django REST API backend and a Next.js frontend for managing resumes.

## Backend Setup (Django)

1. Navigate to the Django project directory:
   ```bash
   cd resume_django
   ```

2. Create a virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. Run migrations:
   ```bash
   python manage.py migrate
   ```

6. Create a superuser:
   ```bash
   python manage.py createsuperuser
   ```

7. Start the development server:
   ```bash
   python manage.py runserver
   ```

The API will be available at `http://127.0.0.1:8000/`

## Frontend Setup (Next.js)

1. Navigate to the Next.js project directory:
   ```bash
   cd resume_next
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3000`

## Security Improvements Made

- Removed hardcoded SECRET_KEY and DEBUG settings
- Implemented proper CORS configuration
- Fixed typos in model field names
- Updated Next.js to latest version to fix security vulnerabilities
- Added proper TypeScript types
- Created environment configuration files

## API Endpoints

- `GET /core/applicant/` - List all profiles
- `GET /core/applicant/{id}/` - Get specific profile
- `POST /core/applicant/` - Create new profile
- `PUT /core/applicant/{id}/` - Update profile
- `DELETE /core/applicant/{id}/` - Delete profile

Similar endpoints exist for education, experience, projects, certifications, and achievements.