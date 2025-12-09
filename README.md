# Sample Dashboard Application

A modern, responsive web dashboard application built with SvelteKit and TailwindCSS for monitoring sales transactions, managing finances, and user administration across multiple stores.

## Features

- **Interactive Dashboard** with real-time transaction charts and analytics
- **Transaction Management** with advanced filtering and search capabilities
- **Finance Management** for tracking payments and withdrawals
- **User Management** with role-based access control (RBAC)
- **Authentication System** with protected routes
- **Responsive Design** optimized for desktop and mobile devices
- **Modern UI/UX** with clean, professional interface

## Tech Stack

- **Framework**: SvelteKit 2.x
- **Language**: TypeScript
- **Styling**: TailwindCSS 3.x
- **Charts**: ApexCharts
- **Icons**: Lucide Svelte
- **Build Tool**: Vite
- **Package Manager**: npm

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18.x or higher)
- **npm** (version 9.x or higher) or **yarn** or **pnpm**

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd sveltekit-juskode
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- SvelteKit and Svelte
- TailwindCSS and PostCSS
- ApexCharts for charting
- Lucide Svelte for icons
- TypeScript and related tools

### 3. Start Development Server

```bash
npm run dev
```

The application will start on `http://localhost:5173` (or the next available port).

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

You will be redirected to the login page. Use the following credentials to access the dashboard:

**Default Login Credentials:**
- **Email**: `admin@sample.com`
- **Password**: `admin123`

> **Note**: These are mock credentials for development. In production, authentication should be handled by a secure backend API.

## Application Pages & Features

### 1. Login Page (`/login`)

The authentication entry point for the dashboard.

**Features:**
- Email and password authentication
- Form validation with error messages
- Automatic redirect to dashboard after successful login
- Protected route - redirects authenticated users to dashboard

**Usage:**
1. Enter your email address
2. Enter your password
3. Click "Login" button
4. You will be redirected to the dashboard upon successful authentication

---

### 2. Dashboard Overview (`/`)

The main dashboard page providing an overview of business metrics and recent activity.

**Features:**

#### Summary Cards
- **Total Revenue**: Sum of all paid transactions
- **Total Transactions**: Count of all transactions
- **Total Stores**: Number of active stores
- **Total Users**: Number of active users

#### Interactive Transaction Chart
- **Period Selection**: Choose between Day, Week, Month, or Year views
- **Store Filtering**: 
  - View all stores or select specific stores
  - Multi-select dropdown for store selection
- **Chart Types**: Area chart visualization (can be configured for line/bar)
- **Dual Metrics**: Displays both Revenue (IDR) and Transaction Count
- **Interactive Features**: Zoom, tooltip on hover, export options

#### Recent Activity Panel
- Displays the last 10 transactions
- Shows: Transaction ID, Store, Customer, Amount, Status, Time
- Click on any transaction to view details
- Quick link to view all transactions

**Usage:**
- Use the period dropdown to change the time range
- Toggle "All Stores" checkbox to filter by specific stores
- Select multiple stores from the dropdown when "All Stores" is unchecked
- Click on any transaction in the recent activity table to view details

---

### 3. Transactions Page (`/transactions`)

Comprehensive transaction management with advanced filtering and search capabilities.

**Features:**

#### Filters
- **Store Filter**: Select all stores or specific stores (multi-select)
- **Date Range**: Filter transactions by start and end date
- **Status Filter**: Filter by transaction status (All, Paid, Pending, Failed)
- **Payment Method Filter**: Filter by payment method (All, Cash, Card, E-wallet, Bank Transfer)
- **Search**: Search by Transaction ID, Store Name, or Customer Name

#### Transaction Table
- **Columns**: Transaction ID, Store Name, Customer Name, Items (summary), Total Amount, Payment Method, Status, Time
- **Pagination**: Navigate through pages of transactions
- **Sorting**: Click column headers to sort (if implemented)
- **Row Actions**: Click any row to view transaction details in a modal

#### Transaction Detail Modal
- Complete transaction information
- Itemized product list with quantities and prices
- Payment details and status
- Formatted currency display

**Usage:**
1. Use filters to narrow down transactions
2. Type in the search box to find specific transactions
3. Click on any transaction row to view full details
4. Use pagination controls to navigate through results

---

### 4. Finance Page (`/finance`)

Financial management dashboard for tracking payments received and store owner withdrawals.

**Features:**

#### Summary Cards
- **Total Payments**: Sum of all payments received
- **Total Withdrawals**: Sum of completed withdrawals
- **Pending Withdrawals**: Sum of pending/approved withdrawal requests

#### Payments Table
- **Columns**: Invoice ID, Store Name, Amount Received, Payment Method, Status, Date
- **Filters**: Store filter, Status filter, Date range, Search
- **Export**: Export payments data to CSV/Excel
- **Pagination**: Navigate through payment records

#### Withdrawals Table
- **Columns**: Withdrawal Request ID, Store Name, Amount, Bank Details (Name, Account Number, Account Name), Status, Request Date, Process Date
- **Status Types**: Requested, Approved, Processing, Completed, Failed
- **Filters**: Store filter, Status filter, Date range, Search
- **Export**: Export withdrawals data to CSV/Excel
- **Pagination**: Navigate through withdrawal records

**Usage:**
1. Toggle "All Stores" to filter by specific stores
2. Use the export buttons to download data as CSV
3. Apply filters to find specific financial records
4. View detailed bank information for withdrawals

---

### 5. Users Page (`/users`)

User management system for dashboard access control and role assignment.

**Features:**

#### User Table
- **Columns**: Name, Email, Role, Status, Last Login, Actions
- **Roles**: 
  - **Admin**: Full access to all features
  - **Manager**: Access to transactions and finance
  - **Viewer**: Read-only access
- **Status**: Active or Suspended
- **Filters**: Role filter, Status filter, Search
- **Pagination**: Navigate through user records

#### User Actions
- **Add User**: Create new dashboard user
- **Edit User**: Modify user details and role
- **Enable/Disable**: Toggle user access status
- **Delete**: Remove user (if implemented)

#### Add/Edit User Modal
- **Fields**: Name, Email, Role, Password
- **Validation**: Required field validation, password strength
- **Role Assignment**: Select from available roles
- **Password Management**: Set password for new users, optional update for existing users

**Usage:**
1. Click "Add User" to create a new user
2. Click the edit icon on any user row to modify details
3. Use filters to find specific users
4. Toggle user status to enable/disable access

---

### 6. Profile Page (`/profile`)

User profile management page for updating personal information and changing password.

**Features:**
- **Display Current Information**: Name, Email, Role
- **Update Profile**: Modify name and email
- **Change Password**: Update password with validation
- **Form Validation**: Ensures data integrity
- **Save Changes**: Updates user information

**Usage:**
1. View your current profile information
2. Update name or email in the form fields
3. Enter new password (optional for password change)
4. Click "Save Changes" to update your profile

---

## Project Structure

```
sveltekit-juskode/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── charts/          # Chart components
│   │   │   ├── forms/           # Form components
│   │   │   ├── layout/          # Layout components (Sidebar, TopNavbar)
│   │   │   ├── modals/          # Modal components
│   │   │   ├── tables/          # Table components
│   │   │   └── ui/              # Reusable UI components
│   │   ├── data/
│   │   │   └── mockData.ts     # Mock data for development
│   │   ├── stores/
│   │   │   └── auth.ts         # Authentication store
│   │   └── types/
│   │       └── index.ts        # TypeScript type definitions
│   ├── routes/
│   │   ├── +layout.svelte      # Main layout wrapper
│   │   ├── +page.svelte        # Dashboard page
│   │   ├── finance/            # Finance page
│   │   ├── login/              # Login page
│   │   ├── profile/            # Profile page
│   │   ├── transactions/       # Transactions page
│   │   └── users/              # Users page
│   ├── app.css                 # Global styles
│   ├── app.d.ts                # TypeScript declarations
│   └── app.html                # HTML template
├── static/                      # Static assets
├── package.json                 # Dependencies and scripts
├── tailwind.config.js           # TailwindCSS configuration
├── vite.config.ts              # Vite configuration
└── tsconfig.json               # TypeScript configuration
```

## Development Commands

### Start Development Server
```bash
npm run dev
```
Starts the development server with hot module replacement.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `build` directory.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally before deployment.

### Type Checking
```bash
npm run check
```
Run Svelte type checking.

### Watch Type Checking
```bash
npm run check:watch
```
Run Svelte type checking in watch mode.

## Configuration

### TailwindCSS
The project uses TailwindCSS with a custom color palette. The primary color is `#4C5424` (earthy green). Configuration can be found in `tailwind.config.js`.

### Authentication
Currently uses mock authentication. To integrate with a real backend:
1. Update `src/lib/stores/auth.ts` to call your API
2. Replace mock user data with API responses
3. Implement proper session management

### Mock Data
Mock data is located in `src/lib/data/mockData.ts`. Replace this with API calls when integrating with a backend:
- Update data fetching functions
- Replace mock data imports with API calls
- Implement proper error handling

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

---

**Built with ❤️ using SvelteKit**
