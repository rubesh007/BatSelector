# Cricket Bat Selector

A fully responsive Next.js web application that helps cricketers find their perfect bat based on height, age, and skill level.

## Features

✅ **User Authentication**
- Register and login with localStorage-based authentication
- SHA-256 password hashing
- Protected routes with automatic redirection
- Persistent login sessions

✅ **Bat Recommendations**
- Personalized recommendations based on:
  - Height (automatic SH/LH determination)
  - Age group
  - Experience level
- Smart filtering algorithm

✅ **Browse & Search**
- 25+ realistic cricket bats
- Search by name or description
- Filter by type (English Willow, Kashmir Willow, Tennis Ball, Youth, Junior)
- Filter by price range
- Detailed specifications for each bat

✅ **Compare Bats**
- Select up to 2 bats for side-by-side comparison
- Highlighted differences
- Responsive comparison table
- Persistent selections via localStorage

✅ **Responsive Design**
- Mobile-first approach
- Tailwind CSS styling
- Smooth animations and transitions
- Optimized images with Next.js Image component

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Storage**: localStorage (no backend database)
- **Authentication**: SHA-256 password hashing

## Project Structure
For a simplified overview of the project structure and concepts, see the [Onboarding Guide](project_onboarding_guide.md).

```
batSelector/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── globals.css             # Global styles
│   ├── page.tsx                # Home page (protected)
│   ├── login/
│   │   └── page.tsx            # Login page
│   ├── register/
│   │   └── page.tsx            # Registration page
│   ├── recommend/
│   │   └── page.tsx            # Recommendation page
│   ├── bats/
│   │   ├── page.tsx            # Bats listing page
│   │   └── [id]/
│   │       └── page.tsx        # Bat details page
│   └── compare/
│       └── page.tsx            # Comparison page
├── components/
│   ├── Navigation.tsx          # Responsive navigation
│   ├── ProtectedRoute.tsx      # Route protection wrapper
│   ├── BatCard.tsx             # Bat display card
│   ├── ComparisonTable.tsx     # Side-by-side comparison
│   └── LoadingSkeleton.tsx     # Loading states
├── contexts/
│   ├── AuthContext.tsx         # Authentication state
│   └── BatContext.tsx          # Bat selection state
├── data/
│   └── bats.json               # 25 cricket bats with specs
├── types/
│   └── index.ts                # TypeScript interfaces
├── utils/
│   ├── auth.ts                 # Password hashing & validation
│   └── recommendations.ts      # Bat recommendation logic
├── public/
│   └── images/                 # Bat images
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm package manager

### Installation

1. **Navigate to the project directory**
   ```bash
   cd c:\Rubesh\batSelector
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### First Time Usage

1. Click "Register here" on the login page
2. Create an account with:
   - Full name
   - Email address
   - Password (min 8 characters with letters and numbers)
3. Login with your credentials
4. Start exploring!

## Usage Guide

### Getting Recommendations

1. Navigate to "Get Recommendation"
2. Enter your height (in cm or feet/inches)
3. Select your age group
4. Choose your experience level
5. Click "Get Recommendation"
6. View recommended bats based on your profile

**Handle Size Logic:**
- Height < 5'3" (160cm) → Short Handle (SH)
- Height ≥ 5'3" (160cm) → Long Handle (LH)

### Browsing Bats

1. Navigate to "Browse Bats"
2. Use search to find specific bats
3. Filter by type or price range
4. Click "View Details" to see full specifications
5. Click "+" to add to comparison

### Comparing Bats

1. Add up to 2 bats from the browse page
2. Navigate to "Compare"
3. View side-by-side specifications
4. Differences are highlighted in yellow
5. Click "Clear Comparison" to start over

## Build for Production

```bash
npm run build
npm start
```

## Linting

```bash
npm run lint
```

## Important Notes

⚠️ **LocalStorage Only**: This application uses localStorage for all data persistence. User accounts and selections are stored in the browser only.

⚠️ **Password Security**: SHA-256 hashing is used for demonstration purposes. For production, use a proper backend with bcrypt/argon2.

⚠️ **Images**: Placeholder images are used. Replace with actual bat images in the `public/images/bats/` directory.

## Features Breakdown

### Authentication
- Email/password registration
- SHA-256 password hashing
- Form validation
- Error handling
- Persistent sessions

### Bat Data
- 25 realistic cricket bats
- Multiple categories:
  - English Willow (premium)
  - Kashmir Willow (budget-friendly)
  - Tennis Ball (casual play)
  - Youth/Junior (for children)
- Detailed specifications:
  - Weight, sweet spot, edge thickness
  - Spine height, balance, handle type
  - Recommended age and skill level
  - Price

### State Management
- AuthContext: User authentication state
- BatContext: Selected bats for comparison
- localStorage sync on every change
- Automatic persistence across sessions

### Responsive Design
- Mobile-first approach
- Breakpoints: mobile (< 768px), tablet (768px-1024px), desktop (> 1024px)
- Hamburger menu on mobile
- Stacked comparison on mobile
- Optimized images with lazy loading

## License

This project is for educational purposes.

## Author

Built with Next.js, TypeScript, and Tailwind CSS
