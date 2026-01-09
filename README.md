# Book Storage Frontend

A modern Next.js frontend application for managing books with payment integration using Paystack.

## Features

- 🔐 **Authentication**: Login and registration with JWT
- 📚 **Book Management**: Full CRUD operations for books
- 💳 **Payment Integration**: Paystack payment gateway
- 🎨 **Modern UI**: Built with shadcn/ui and Tailwind CSS
- 🔄 **State Management**: Redux Toolkit Query for API calls

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit Query
- **Type Safety**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend API running on `http://localhost:3000`

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3001](http://localhost:3001) in your browser

## Project Structure

```
frontend/
├── app/                    # Next.js app router pages
│   ├── books/             # Books management page
│   ├── login/             # Login page
│   ├── register/          # Registration page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page (redirects)
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── BookList.tsx      # Book listing component
│   ├── BookForm.tsx      # Book create/edit form
│   ├── PaymentDialog.tsx # Payment dialog
│   └── Navbar.tsx        # Navigation bar
├── lib/                  # Utilities and API
│   ├── api/              # RTK Query API slices
│   ├── store.ts          # Redux store
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features Overview

### Authentication
- User registration and login
- JWT token storage in localStorage
- Protected routes
- Automatic token refresh

### Book Management
- View all books in a grid layout
- Create new books
- Edit existing books
- Delete books
- Real-time updates with RTK Query

### Payment Integration
- Initialize Paystack payments
- Verify payment status
- Automatic stock management after successful payment

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `http://localhost:3000` |

## API Integration

The frontend uses Redux Toolkit Query for all API calls:

- **Auth API**: `/lib/api/authApi.ts`
- **Book API**: `/lib/api/bookApi.ts`
- **Payment API**: `/lib/api/paymentApi.ts`

## Styling

The project uses Tailwind CSS with shadcn/ui components. All UI components are located in `/components/ui/`.

## Contributing

1. Make sure the backend API is running
2. Update `.env.local` with the correct API URL
3. Start the development server
4. Make your changes
5. Test thoroughly before committing

## License

MIT
