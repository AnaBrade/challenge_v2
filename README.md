# Rick & Morty Challenge

A Next.js application that displays Rick and Morty character information using the Rick and Morty GraphQL API. This project features user authentication, character browsing with pagination, and responsive design.

## Demo

https://rick-and-morty-challenge-kfkf.vercel.app

## Features

- **User Profile Management**: Create and edit user profiles with username and job title
- **Character Browser**: Browse Rick and Morty characters with pagination
- **Character Details**: View detailed information about each character in a modal
- **Responsive Design**: Mobile-first design with responsive layouts
- **Dark/Light Theme Support**: Theme switching capabilities
- **GraphQL Integration**: Uses Apollo Client to fetch data from Rick and Morty API
- **Type Safety**: Full TypeScript support with custom types
- **Testing**: Comprehensive test suite with Jest and Testing Library
- **Accessibility**: Screen reader friendly with proper ARIA labels

## Tech Stack

- **Framework**: Next.js 15.4.6 with App Router
- **UI Library**: Chakra UI 3.24.2
- **State Management**: Apollo Client 3.13.9 for GraphQL state
- **Styling**: Chakra UI with next-themes for theme management
- **Testing**: Jest 30.0.5 with Testing Library
- **TypeScript**: Full type safety
- **Icons**: React Icons 5.5.0

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (redirects based on auth)
│   ├── layout.tsx         # Root layout with metadata
│   ├── unlock/            # Profile creation/edit page
│   └── information/       # Character browsing page
├── components/            # Reusable React components
│   ├── CharacterGrid.tsx  # Character grid display
│   ├── CharacterModal.tsx # Character detail modal
│   ├── Pagination.tsx     # Pagination controls
│   ├── ProfileForm.tsx    # User profile form
│   ├── ProfileHeader.tsx  # Profile display header
│   └── ui/               # UI components
├── lib/                   # Utilities and configurations
│   ├── apollo-client.ts   # GraphQL client setup
│   ├── profile-storage.ts # Local storage management
│   ├── hooks/            # Custom React hooks
│   └── types/            # TypeScript type definitions
├── messages/             # Internationalization messages
└── __tests__/            # Test files
```

## Key Assumptions & Solution Choices

**Authentication Strategy:**
- **Assumption**: Client-side authentication sufficient for demo
- **Choice**: localStorage over cookies/JWT tokens
- **Rationale**: Meets requirements without backend complexity

## Improvement Areas for Production

**Security Improvements:**
- Improve basic XSS sanitization (`replace(/[<>]/g, '')`)
- Implement server side authentication
- ADD CSRF protection and security headers

**Infrastructure Improvements:**
- Add backend database for user data persistence
- Setup CI/CD pipeline and deployment automation
- Add monitoring, logging, and error tracking

**Performance Improvements:**
- Add caching layer in addition to ApolloCache (Redis or similar)
- Add offline support 
- Add prefetching of adjacent pages

**Scalability Improvements:**
- Add user session management or timeouts
- Add rate limiting and error recovery strategies

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd challenge_v2
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report

## Application Flow

1. **Home Page** (`/`): Checks if user has a valid profile
   - If profile exists → redirects to `/information`
   - If no profile → redirects to `/unlock`

2. **Profile Setup** (`/unlock`): User creates or edits their profile
   - Form validation for username and job title
   - Saves profile to localStorage
   - Redirects to information page

3. **Character Browser** (`/information`): Main application interface
   - Displays paginated character grid
   - Click characters to view details in modal
   - Profile header with edit/logout options
   - URL-based pagination (`?page=1`)

## API Integration

The application integrates with the [Rick and Morty GraphQL API](https://rickandmortyapi.com/graphql):

- **Endpoint**: `https://rickandmortyapi.com/graphql`
- **Query**: Fetches character data including name, image, status, species, origin, and location
- **Caching**: Apollo Client handles caching with page-based cache keys
- **Images**: Next.js Image component with optimized loading

## Testing

The project includes comprehensive tests:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

Test coverage includes:
- Component rendering and user interactions
- GraphQL query mocking
- Profile storage functionality
- Authentication flow
- Pagination logic

## Responsive Design

The application is mobile-first with responsive breakpoints:
- **Base**: Mobile (< 768px)
- **SM**: Small tablets (≥ 768px)
- **MD**: Desktop (≥ 992px)

## Authentication

Simple localStorage-based authentication:
- User profiles stored locally
- Profile validation on page access
- Logout clears stored data
- Protected routes redirect to profile creation

## Performance Optimizations

- **Image Optimization**: Next.js Image component with remote patterns
- **Bundle Optimization**: Chakra UI package imports optimization
- **GraphQL Caching**: Apollo Client with type policies
- **Code Splitting**: Next.js automatic code splitting
- **TypeScript**: Compile-time optimizations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is part of a coding challenge and is for educational purposes.