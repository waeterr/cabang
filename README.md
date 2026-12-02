# CaBang — Lost & Found System for UPT Perpustakaan UNDIP

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)

CaBang is a web application for managing lost and found items within
**UPT Perpustakaan Universitas Diponegoro (UNDIP)** — the UNDIP Library Unit.

The repository contains two parts:

- `backend/` — Laravel 13 REST API with MySQL and Sanctum authentication.
- `frontend/` — React 19 + Vite single page application.

---

## Purpose of This Website

To provide a single official channel for reporting lost items and managing found
items at UPT Perpustakaan UNDIP that is transparent, well-organized, and easy to audit.

1. **One reporting channel.** Students report lost items through one standard form
   instead of private messages to staff or social media groups.
2. **Consolidated found-item records.** Staff register every found item handed to the
   library, including photo, location, and discovery date.
3. **Secure ownership verification.** Claims can only be filed against officially
   registered found items and require KTM (student ID) and campus email verification.
4. **Process transparency.** Owners can track report status, claims, and conversations
   with staff without repeated visits.
5. **Accountable management.** Every admin action (verification, archiving, disposal of
   unclaimed items) is recorded and traceable.

---

## Problems This Website Solves

### 1. Found items are scattered and never centralized
Items found at reading desks, lockers, the lobby, and discussion rooms change hands
without consistent records. As a result, items rarely return to their owners and pile
up in storage.

**Solution:** centralized found-item records with photos, categories, locations, and
searchable public status.

### 2. Student reports are non-standard and hard to verify
Losses are reported through many different channels (chat, social media, verbal
reports to staff). Key information is often missing, hard to match against found
items, and there is no proof of reporting.

**Solution:** a standardized report form, explicit statuses (`pending`, `approved`,
`rejected`, `resolved`), and automatic notifications whenever the status changes.

### 3. Unverified claims open the door to wrong handovers
Without identity and ownership proof, an item can be handed to someone who is not
entitled to it.

**Solution:** claims are limited to approved `found` reports and can only be filed by
students with a verified KTM and a verified campus email.

### 4. Unclaimed items pile up with no procedure
Items left uncollected have no official notification mechanism before disposal.

**Solution:** a *removal notice* — a public announcement with a collection deadline.
Once the deadline passes, claims close automatically and the item can be archived.
Archived records are retained and only permanently deleted when clearly wrong or
duplicated.

### 5. Manual processes are slow and error-prone
KTM verification, report approval, and claim matching are handled outside any system.

**Solution:** an admin dashboard with KTM verification queue, report moderation, claim
moderation, category management, and activity history.

---

## Key Features

**Students / public**
- Home page with statistics and recent activity.
- Separate lost and found browsing, with search and pagination.
- Item detail page with a large photo, location info, and removal deadline.
- Lost-item reporting with photo upload (JPG/PNG/PDF, max 2 MB).
- Report history, claim status, and my claims.
- Found-item claims plus a conversation room with staff.
- Inbox notifications, activity history, light/dark theme.
- Registration with KTM upload, email verification, and self-service password reset.

**Admin / library staff**
- Statistics dashboard (pending KTM, users, reports, claims).
- Approve or reject student KTM verification.
- Report moderation: approve, reject, mark as resolved.
- Found-item registration (auto-approved).
- Archive and restore reports; permanent deletion limited to wrong/duplicate records.
- Removal notice configuration with a public deadline.
- Claim verification, rejection with reasons, and claim history.
- User and category management.

**Security & operations**
- Token-based authentication with Laravel Sanctum; sensitive endpoints are guarded.
- Backend role separation: students can only create `lost`, admins only `found`.
- Throttling on login, password reset requests, and email verification endpoints.
- Verification, notification, and password reset emails delivered over SMTP.
- Activity logging for admin actions affecting user data.

---

## Tech Stack

### Backend

![PHP](https://img.shields.io/badge/PHP-777BB4?style=for-the-badge&logo=php&logoColor=white)
![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![PHPUnit](https://img.shields.io/badge/PHPUnit-3776AB?style=for-the-badge&logo=php&logoColor=white)

| Component | Version / Notes |
| --- | --- |
| Language | PHP 8.3 |
| Framework | Laravel 13 |
| API authentication | Laravel Sanctum 4 |
| Database | MySQL (production & development), SQLite in-memory (testing) |
| Mail | Laravel Mail (SMTP) |
| Testing | PHPUnit 12 |
| Code style | Laravel Pint |
| Dev tooling | Laravel Boost, Laravel Pail, Laravel Tinker |

### Frontend

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

| Component | Version / Notes |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 8 |
| Routing | React Router 7 |
| State management | Zustand 5 |
| HTTP client | Axios |
| Animation | Framer Motion |
| Icons | Lucide React |
| UI notifications | React Hot Toast |
| Linter | Oxlint |

### Infrastructure

- File storage: Laravel `public` disk (local); S3-compatible object storage is
  recommended for production.
- SMTP: Mailtrap for development, Brevo or another provider for production.

---

## Repository Structure

```
cabang/
├── backend/                 # Laravel REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/        # Public & student endpoints
│   │   ├── Http/Controllers/Api/Admin/  # Admin endpoints
│   │   ├── Http/Middleware/             # Admin & verified middleware
│   │   ├── Mail/                        # Email templates
│   │   ├── Models/                      # User, Report, Claim, etc.
│   │   └── Services/                    # ActivityLogger
│   ├── database/
│   │   ├── migrations/
│   │   ├── factories/
│   │   └── seeders/
│   ├── lang/id/                         # Indonesian messages
│   ├── resources/views/emails/          # Email templates
│   ├── routes/api.php
│   └── tests/                           # Feature & unit tests
├── frontend/                # Single Page Application
│   ├── src/
│   │   ├── api/                         # Axios modules per domain
│   │   ├── components/                  # Shared components
│   │   ├── pages/                       # Application pages
│   │   ├── store/                       # Zustand stores
│   │   └── utils/
│   └── vite.config.js
└── README.md
```

---

## System Flow

1. A student registers with NIM, campus email, and a KTM photo.
2. The student verifies their email through the emailed link.
3. An admin verifies the KTM; the account becomes verified.
4. The student creates a lost-item report; initial status is `pending`.
5. An admin approves or rejects the report.
6. Staff register found items handed to the library.
7. The student files a claim on an approved found item.
8. An admin verifies the claim; follow-up communication happens in the chat room.
9. Items left uncollected receive a *removal notice* with a collection deadline.
10. After the deadline, claims close and the item can be archived.

---

## Running Locally

### Prerequisites

- PHP 8.3 or newer with standard Laravel extensions
- Composer
- Node.js 22 or newer
- MySQL

### Backend

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

Adjust `.env`:

```env
APP_NAME="CaBang UPT Perpustakaan UNDIP"
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=cabang
DB_USERNAME=root
DB_PASSWORD=

FILESYSTEM_DISK=public
FRONTEND_URL=http://localhost:5173

MAIL_MAILER=smtp
MAIL_HOST=smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=
MAIL_PASSWORD=
MAIL_FROM_ADDRESS=noreply@cabang.undip.ac.id
```

Then:

```bash
php artisan migrate
php artisan storage:link
php artisan serve
```

The API is served at `http://localhost:8000/api`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Create a frontend `.env` if needed:

```env
VITE_API_URL=http://localhost:8000/api
```

The app runs at `http://localhost:5173`.

### Running Tests

```bash
cd backend
php artisan test
```

Tests use an in-memory SQLite database, so the development database is untouched.

---

## Deployment Notes

Before going to production:

- Use MySQL as the database and enable scheduled backups.
- Move file storage (KTM, item photos, claim proofs) to persistent object storage;
  local disks are wiped on platforms with ephemeral filesystems.
- Configure a real SMTP provider (e.g. Brevo) with an authenticated sending domain.
- Enable HTTPS, restrict CORS to the frontend domain, and set `APP_DEBUG=false`.
- Run `php artisan config:cache`, `route:cache`, and `view:cache`.
- Prepare a privacy policy page and staff contact details before public release.
