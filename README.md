# LMS App

A full-stack Learning Management System built with Next.js. The app supports instructor course creation, paid course enrollment, protected video lessons, student progress tracking, and instructor revenue analytics.

This project was built as a realistic online learning platform with separate student and teacher workflows, third-party service integrations, and a relational data model for courses, chapters, purchases, attachments, progress, and Stripe customers.

## Overview

LMS App lets instructors create and sell online courses while students browse available content, purchase access, watch video lessons, download resources, and track completion progress.

The application combines a modern dashboard UI with server-side data fetching, authenticated routes, media processing, payments, and database-backed progress tracking.

## Key Features

### Authentication and Access Control

- User authentication powered by Clerk.
- Protected dashboard, teacher, and course routes.
- Route-level authorization for course owners when editing course and chapter content.
- Locked paid chapters for users who have not purchased a course.
- Free preview support for selected chapters.

### Instructor Course Management

- Teacher dashboard for managing owned courses.
- Course creation flow with editable title, description, image, category, price, attachments, and chapters.
- Publishing checklist that requires key course fields before a course can be published.
- Course publish and unpublish controls.
- Chapter creation, editing, deletion, publishing, and unpublishing.
- Drag-and-drop chapter reordering with persisted chapter positions.
- File/resource attachments for course materials.
- Rich text editing and preview for course and chapter descriptions.

### Video Learning Experience

- Video upload workflow integrated with UploadThing.
- Mux integration for video asset creation, playback IDs, and streaming.
- Mux Player-based lesson playback.
- Automatic chapter completion when a purchased lesson video ends.
- Automatic navigation to the next chapter when available.
- Completion celebration when a student finishes the final chapter.

### Student Learning Flow

- Student dashboard showing courses in progress and completed courses.
- Course browsing with category filtering and search.
- Course cards with image, category, chapter count, price, and progress state.
- Course sidebar and chapter navigation.
- Progress indicators for purchased courses.
- Manual mark-complete and mark-incomplete behavior for chapters.
- Downloadable course attachments for enrolled students.

### Payments and Purchases

- Stripe Checkout integration for paid course enrollment.
- Stripe customer records linked to authenticated users.
- Webhook handling for completed checkout sessions.
- Purchase records stored in the database after successful payment.
- Duplicate purchase protection.

### Instructor Analytics

- Analytics dashboard for course creators.
- Total sales count.
- Total revenue calculation.
- Revenue grouped by course.
- Chart visualization using Recharts.

## Tech Stack

- **Framework:** Next.js 14, React 18, TypeScript
- **Styling:** Tailwind CSS, shadcn-style UI components, Radix UI primitives
- **Authentication:** Clerk
- **Database:** MySQL with Prisma ORM
- **Payments:** Stripe Checkout and Stripe webhooks
- **Video:** Mux and Mux Player
- **Uploads:** UploadThing
- **Forms and Validation:** React Hook Form, Zod
- **Tables and Charts:** TanStack Table, Recharts
- **UI Feedback:** Sonner toasts, React Confetti
- **Drag and Drop:** dnd-kit

## Architecture Highlights

- Uses the Next.js App Router with route groups for authentication, dashboard, teacher, and course areas.
- Separates student-facing course pages from teacher course management pages.
- Stores course structure in Prisma models for courses, categories, chapters, attachments, purchases, user progress, Mux metadata, and Stripe customers.
- Uses API routes for course updates, chapter updates, checkout creation, webhook handling, upload handling, and progress updates.
- Calculates student progress from completed published chapters.
- Calculates teacher analytics from purchase records for courses owned by the current instructor.
- Keeps payment fulfillment asynchronous through Stripe webhook events.

## Getting Started

Install dependencies:

```bash
pnpm install
```

Create a local environment file and configure the required services:

```bash
cp .env.example .env
```

If this project does not include an `.env.example`, create `.env` manually using the variables listed below.

Generate Prisma client and prepare the database:

```bash
pnpm exec prisma generate
pnpm exec prisma db push
pnpm exec prisma db seed
```

Run the development server:

```bash
pnpm dev
```

Open the app at:

```text
http://localhost:3000
```

## Environment Variables

The app depends on external services, so valid credentials are required to run all features locally.

```env
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=

MUX_TOKEN_ID=
MUX_TOKEN_SECRET=

STRIPE_API_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Available Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Database

The Prisma schema uses MySQL and includes models for:

- Courses
- Categories
- Chapters
- Mux video metadata
- Attachments
- User progress
- Purchases
- Stripe customers

Seed data is provided for course categories such as Computer Science, Music, Fitness, Photography, Accounting, Engineering, and Filming.

## Project Status

This is a portfolio project focused on demonstrating full-stack product development with authentication, payments, media handling, course authoring, student progress, and analytics.
