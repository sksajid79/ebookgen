# Overview

This ebook generation application empowers users to create professional ebooks using an AI-powered framework. It provides a complete workflow from initial book concept to final formatted output, featuring AI-driven chapter content generation, real-time visualization, and professional export options. The application aims to deliver publication-quality manuscripts ready for submission to major platforms and traditional publishers.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript (Vite build tool)
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS
- **Routing**: Wouter
- **State Management**: React hooks with TanStack Query
- **Form Handling**: React Hook Form with Zod validation
- **Key Features**: Real-time document structure visualization (interactive tree view, progress tracking, live statistics), export preview modal with document layout visualization, AI-powered writing assistant, comprehensive user profile system, and enhanced chapter management interface.

## Backend Architecture
- **Server**: Express.js with TypeScript
- **API Design**: RESTful endpoints with Zod schemas for validation
- **Collaborative Editing**: WebSocket infrastructure for real-time document synchronization and commenting.

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM (Neon Database for serverless hosting)
- **Schema Management**: Drizzle Kit for migrations.

## Authentication and Authorization
- **Session Management**: Connect-pg-simple for PostgreSQL session storage.

## Core Features
- **AI-Powered Content Generation**: Generates book frameworks and chapter content.
- **Flexible Chapter Count**: Supports 2-50 chapters.
- **Professional Export Formats**: Produces publication-quality PDF, DOCX, and EPUB files, ensuring industry-standard typography, margins, and layout, with all markdown artifacts removed.
- **AI-Powered Writing Assistant**: Offers real-time content analysis, intelligent suggestions for grammar, style, clarity, engagement, and structure, and contextual text enhancement.
- **Intelligent Chapter Length Optimizer**: Provides real-time optimization scoring, word count recommendations, and consistency analysis.

# External Dependencies

## AI Integration
- **Anthropic Claude API**: Primary AI service for content generation (using `claude-sonnet-4-20250514` model).

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting.

## UI and Styling
- **Radix UI**: Component library.
- **Tailwind CSS**: Utility-first CSS framework.
- **Lucide React**: Icon library.

## Development Tools
- **Vite**: Frontend build tool.
- **TypeScript**: Type safety.
- **ESBuild**: Production bundling for server-side code.

## Form and Validation
- **React Hook Form**: Form state management.
- **Zod**: Schema validation.