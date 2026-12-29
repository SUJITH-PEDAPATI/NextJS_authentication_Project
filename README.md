<div align="center">

# Next.js Authentication Project

Full-stack authentication app built with **Next.js 14 (App Router)**, **MongoDB Atlas & Mongoose**, **JWT HTTP-only cookies**, **Nodemailer (Mailtrap)**, and a **Japanese spring blossom (Mount Fuji & Sakura) glassmorphism UI**.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-149eca?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_9-47a248?style=flat-square&logo=mongodb)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38bdf8?style=flat-square&logo=tailwindcss)

</div>

---

## Screenshots

| Login | Sign Up |
| --- | --- |
| ![Login Page](public/screenshots/login.png) | ![Sign Up Page](public/screenshots/signup.png) |

| Forgot Password | Update Password |
| --- | --- |
| ![Forgot Password Page](public/screenshots/forgot-password.png) | ![Update Password Page](public/screenshots/update-password.png) |

| Verify Email | User Profile (`/profile/[id]`) |
| --- | --- |
| ![Verify Email Page](public/screenshots/verify-email.png) | ![User Profile Page](public/screenshots/profile.png) |

---

## Features

- **User Signup** with salted password hashing (`bcryptjs`) and automatic verification email delivery.
- **User Login & Logout** using signed JWTs stored in `httpOnly` cookies (`token`).
- **Route Protection Middleware** guarding `/` and `/profile` while redirecting authenticated users away from `/login` and `/signup`.
- **Email Verification Flow** with expiring tokens (`verifyToken` / `verifyTokenExpiry`, 1-hour expiry) and URL-safe encoding.
- **Forgot & Reset Password Flow** sending time-limited reset links (`forgotPasswordToken` / `forgotPasswordTokenExpiry`, 1-hour expiry) that clear the token once used.
- **Authenticated Profile Page** fetching the signed-in user via `/api/users/meUser` and linking to dynamic user profile routes (`/profile/[id]`).
- **Resilient MongoDB Connection** (`src/dbConfig/dbConfig.ts`) with automatic DNS SRV fallback (for Node.js 24 on Windows), retry logic, and shared connection deduplication.
- **Sakura & Mount Fuji Glassmorphism UI** featuring a real Lake Kawaguchiko Mount Fuji background photo with subtle breathing motion, frosted glass cards, rose & matcha accents (zero purple), and 16 infinitely drifting sakura petals (`prefers-reduced-motion` aware).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `14.2.35` (App Router) |
| UI & Styling | React `18.3.1`, Tailwind CSS `4.3.3` (`@tailwindcss/postcss`), custom CSS animations |
| Language | TypeScript `5` |
| Database | MongoDB Atlas with Mongoose `9.13.6` |
| Auth & Security | `jsonwebtoken` (`JWT`), `bcryptjs`, `httpOnly` cookies |
| Email | `nodemailer` with Mailtrap SMTP Sandbox |
| HTTP & Feedback | `axios`, `react-hot-toast` |

---

## Project Structure

```text
src/
├── middleware.ts                         # Cookie-based route protection
├── dbConfig/
│   └── dbConfig.ts                       # MongoDB connection with DNS fallback & retries
├── helpers/
│   ├── getDataFromToken.ts               # Verifies JWT cookie & returns user ID
│   └── mailer.ts                         # Nodemailer / Mailtrap email sender (VERIFY & RESET)
├── models/
│   └── userModel.js                      # Mongoose user schema
└── app/
    ├── layout.tsx                        # Shared background photo, falling petals & font
    ├── globals.css                       # Glassmorphism styles & sakura animations
    ├── page.tsx                          # Home page (protected)
    ├── login/page.tsx                    # Login form
    ├── signup/page.tsx                   # Signup form
    ├── verifyemail/page.tsx              # Email verification handler page
    ├── forgotPassword/page.tsx           # Request password reset email
    ├── updatePassword/page.tsx           # Set a new password using reset token
    ├── profile/
    │   ├── page.tsx                      # Logged-in profile actions (Details & Logout)
    │   └── [id]/page.tsx                 # Dynamic profile page
    └── api/users/
        ├── signup/route.ts               # POST   - Register user & send verify email
        ├── login/route.ts                # POST   - Authenticate & set JWT cookie
        ├── logOut/route.ts               # GET    - Clear JWT cookie
        ├── meUser/route.ts               # GET    - Get current user (without password)
        ├── verifyEmail/route.ts          # POST   - Verify email token
        ├── forgotPassword/route.ts       # POST   - Send password reset email
        └── updatePassword/route.ts       # PATCH  - Reset password using reset token

public/
├── sakura-fuji-bg.jpg                    # Mount Fuji & Lake Kawaguchiko background photo
└── screenshots/                          # README preview screenshots
```

---

## Authentication Flow

```mermaid
flowchart LR
    A[Signup] --> B[Hash Password]
    B --> C[Save User in MongoDB]
    C --> D[Send Verify Email via Mailtrap]
    D --> E["/verifyemail?token=..."]
    E --> F[Mark isVerified = true]
    G[Login] --> H[Verify Password]
    H --> I[Sign JWT -> httpOnly Cookie]
    I --> J[Middleware Allows / & /profile]
    K[Forgot Password] --> L[Send Reset Email via Mailtrap]
    L --> M["/updatePassword?token=..."]
    M --> N[Update Password & Clear Token]
```

---

## API Reference

| Endpoint | Method | Description | Body / Auth |
| --- | --- | --- | --- |
| `/api/users/signup` | `POST` | Creates a new user, hashes password, sends verification email | `{ username, email, password }` |
| `/api/users/login` | `POST` | Verifies credentials and sets `httpOnly` `token` cookie (1d expiry) | `{ email, password }` |
| `/api/users/logOut` | `GET` | Clears the `token` cookie | Cookie |
| `/api/users/meUser` | `GET` | Returns the authenticated user document excluding `password` | `token` cookie |
| `/api/users/verifyEmail` | `POST` | Validates `verifyToken` & marks `isVerified: true` | `{ token }` |
| `/api/users/forgotPassword` | `POST` | Generates reset token & sends reset email | `{ email }` |
| `/api/users/updatePassword` | `PATCH` | Validates `forgotPasswordToken`, hashes & saves new password, clears token | `{ newPassword, confirmPassword, token }` |

---

## Frontend Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Protected | Home landing page |
| `/profile` | Protected | View user ID (`Get User Details`) and log out |
| `/profile/[id]` | Public | Dynamic user profile display |
| `/login` | Public (redirects to `/` if logged in) | User sign-in |
| `/signup` | Public (redirects to `/` if logged in) | User registration |
| `/verifyemail` | Public (accessible logged in or out) | Verifies email token from URL query param |
| `/forgotPassword` | Public | Request a password reset email |
| `/updatePassword` | Public | Update password using the reset email link |

---

## Getting Started

### 1. Prerequisites

- **Node.js** 18+ (tested with Node 24 on Windows)
- **MongoDB Atlas** cluster (or local MongoDB URI)
- **Mailtrap** Email Testing (SMTP sandbox) account

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root (already ignored by `.gitignore`):

```env
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/
TOKEN_SECRET=your_random_jwt_secret
DOMAIN=http://localhost:3000
MAIL_TRAP_USER=your_mailtrap_smtp_user
MAIL_TRAP_PASSWORD=your_mailtrap_smtp_password
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (redirects to `/login` when unauthenticated).

### Other Scripts

```bash
npm run build   # Create a production build
npm run start   # Start the production server
npm run lint    # Run ESLint
```

---

## Troubleshooting

- **`querySrv ECONNREFUSED _mongodb._tcp...`**: On Windows with Node.js 24, the local DNS resolver may default to `127.0.0.1` and refuse SRV queries. `src/dbConfig/dbConfig.ts` sets `8.8.8.8` / `1.1.1.1` across both `dns` and `dns/promises`.
- **`SSL alert number 80` (`tlsv1 alert internal error`)**: Usually caused by your current IP not being allowlisted in **MongoDB Atlas → Security → Network Access** (or an intermittent M0 proxy handshake drop). Add your current IP (or `0.0.0.0/0` for local development). `dbConfig.ts` also retries transient connection errors automatically.
- **Keep secrets safe**: Never commit `.env` to GitHub. If credentials are ever exposed, rotate them immediately in MongoDB Atlas / Mailtrap.

---

## Credits & Attribution

- Built while practicing full-stack authentication with Next.js & MongoDB.
- Background photograph: *Lake Kawaguchiko Sakura Mount Fuji 3.JPG* via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lake_Kawaguchiko_Sakura_Mount_Fuji_3.JPG).
