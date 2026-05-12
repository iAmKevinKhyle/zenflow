# ZenFlow Role-Based Functionality Documentation

## Overview
ZenFlow is a React-based platform for home-service massage therapy bookings. The system supports three primary user roles: **Customer**, **Therapist**, and **Admin**. Each role has distinct features, permissions, and workflows implemented through role-based routing, protected components, and dedicated service APIs.

## User Roles & Authentication

### Authentication System
- **JWT-based authentication** with localStorage persistence
- **Role-based routing** via `ProtectedRoute` and `PublicRoute` components
- **Maintenance mode** support (admins only can access during maintenance)
- **Auto-logout** on invalid/expired tokens

### User Roles
1. **Customer** - End users who book therapy services
2. **Therapist** - Service providers who offer massage therapy
3. **Admin** - Platform administrators managing operations

## Customer Role Features

### Core Functionality
- **Browse Therapists**: Search and filter therapists by specialty, price, and location
- **Therapist Profiles**: View detailed therapist information, specialties, and ratings
- **Appointment Booking**: Schedule appointments with location selection
- **Payment Processing**: Secure booking payments through the platform

### Profile Management
- **Personal Information**: Update name, email, phone number
- **Address Management**: Add, edit, set default addresses for service locations
- **Avatar Upload**: Profile picture management
- **Password Change**: Secure password updates

### Wallet & Transactions
- **Wallet Top-up**: Request wallet funding with payment proof upload
- **Transaction History**: View all wallet transactions
- **Booking History**: Track past and upcoming appointments

### Service Interactions
- **Review System**: Leave reviews for completed services
- **Booking Management**: Cancel/modify bookings (where allowed)

### Pages & Routes
- `/catalog` - Therapist browsing
- `/therapist/:id` - Therapist details
- `/checkout` - Booking payment
- `/success` - Booking confirmation
- `/dashboard` - Overview dashboard
- `/settings` - Profile settings
- `/booking/:id` - Booking details
- `/history/transactions` - Transaction history
- `/history/bookings` - Booking history

### API Interactions
- `customerService.js`: Profile, bookings, transactions, reviews
- `authService.js`: Login, password change

## Therapist Role Features

### Dashboard & Operations
- **Online Status Toggle**: Control availability for new bookings
- **Daily Stats**: Today's earnings, bookings, rating, completion rate
- **Appointment Management**: Accept/reject pending bookings, update status
- **Schedule Overview**: View confirmed appointments and personal blocks

### Profile Management
- **Professional Bio**: Detailed service description
- **Experience & Credentials**: Years of experience tracking
- **Specialty Management**: Add/remove service specialties with pricing
- **Address Management**: Service location management
- **Avatar Upload**: Professional profile picture
- **Document Upload**: Government ID and professional license verification

### Schedule Management
- **Time Blocking**: Mark personal time as unavailable
- **Calendar View**: 14-day schedule overview
- **Appointment Timeline**: Hourly view of bookings and blocks

### Earnings & Payouts
- **Earnings Dashboard**: Track total earnings and wallet balance
- **Payout Requests**: Request withdrawals with payment details
- **Transaction History**: View all earnings and payouts

### Verification Process
- **Document Submission**: Upload ID and license for verification
- **Status Tracking**: Monitor verification status (pending/verified)

### Pages & Routes
- `/therapist/dashboard` - Main dashboard with stats
- `/therapist/profile` - Professional profile management
- `/therapist/earnings` - Earnings and payout tracking
- `/therapist/schedules` - Schedule and time blocking

### API Interactions
- `therapistServices.js`: Profile, bookings, earnings, schedule, documents
- `authService.js`: Login, password change

## Admin Role Features

### System Overview
- **Financial Dashboard**: GMV, platform revenue, user metrics, booking stats
- **Revenue Reports**: Generate PDF reports with date filtering
- **Maintenance Mode**: Toggle platform availability with admin notes

### User Management
- **User Directory**: Search and filter all users by role/status
- **User Actions**: View profiles, suspend/activate accounts
- **User Creation**: Add new users directly to the system

### Therapist Verification
- **Application Review**: Process pending therapist applications
- **Document Verification**: View uploaded IDs and licenses
- **Approval Workflow**: Approve/reject applications with admin notes

### Financial Operations
- **Top-up Requests**: Review and process customer wallet funding requests
- **Payout Requests**: Process therapist withdrawal requests
- **Transaction Oversight**: Monitor all platform financial activities

### Operational Controls
- **System Settings**: Maintenance mode management
- **Security**: Admin password changes
- **Audit Trail**: Track admin actions and decisions

### Pages & Routes
- `/admin/dashboard` - Financial overview and quick actions
- `/admin/users` - User management interface
- `/admin/:id/details` - Individual user profile view
- `/admin/applications` - Therapist application queue
- `/admin/topup` - Customer top-up request management
- `/admin/payout` - Therapist payout request processing
- `/admin/topup/:id` - Individual top-up request details
- `/admin/payout/:id` - Individual payout request details
- `/admin/verify/:id` - Therapist verification interface

### API Interactions
- `adminService.js`: All administrative operations
- `authService.js`: Login, password change

## Security & Access Control

### Route Protection
- **ProtectedRoute**: Enforces role-based access, redirects unauthorized users
- **PublicRoute**: Redirects logged-in users away from auth pages
- **MaintenanceGuard**: Blocks non-admin access during maintenance

### API Security
- **JWT Authentication**: Bearer token required for all API calls
- **Role Validation**: Backend validates user roles for sensitive operations
- **File Security**: Authenticated file downloads for documents

### Data Privacy
- **Encrypted Storage**: User documents stored securely
- **Access Logging**: Admin actions tracked for audit purposes
- **Role Isolation**: Users can only access data appropriate to their role

## Technical Architecture

### Frontend Structure
- **React Router**: Client-side routing with role-based guards
- **Context API**: Global auth state management
- **Axios Interceptors**: Automatic token attachment and error handling
- **Component Library**: Reusable UI components across roles

### Service Layer
- **Role-specific Services**: Dedicated API clients for each user type
- **Error Handling**: Consistent error responses and user feedback
- **Loading States**: UI feedback during async operations

### State Management
- **Local State**: Component-level state for UI interactions
- **Context State**: Global user authentication and role data
- **Persistent State**: localStorage for session persistence

## Workflow Examples

### Customer Booking Flow
1. Browse therapists in catalog
2. View therapist details and availability
3. Select service and schedule appointment
4. Choose service location from saved addresses
5. Complete payment and receive confirmation

### Therapist Onboarding Flow
1. Register with basic information
2. Complete professional profile (bio, specialties, pricing)
3. Upload verification documents (ID, license)
4. Submit application for admin review
5. Receive approval and gain booking access

### Admin Verification Flow
1. Review pending therapist applications
2. Examine submitted documents
3. Approve or reject with admin notes
4. Notify therapist of decision
5. Update system access permissions

This documentation covers all identified features and capabilities based on the current codebase implementation. The system maintains clear role separation while providing comprehensive functionality for each user type.