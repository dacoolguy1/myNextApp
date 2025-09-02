# PollHub - Modern Polling Application

A full-featured polling application built with Next.js 15, TypeScript, and Tailwind CSS. Create, share, and participate in polls with a beautiful, responsive interface powered by Shadcn/ui components.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Poll Management**: Create, edit, and delete polls with multiple options
- **Real-time Voting**: Cast votes and see results instantly
- **Dashboard**: Comprehensive analytics and poll management
- **Responsive Design**: Beautiful UI that works on all devices
- **Search & Filters**: Find polls by category, popularity, and more
- **Social Features**: Share polls, bookmark favorites, and view trending content

## 🛠 Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Date Handling**: [date-fns](https://date-fns.org/)

## 📁 Project Structure

```
my-app/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   ├── polls/
│   │   └── create-poll/
│   ├── api/
│   │   ├── auth/
│   │   └── polls/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/           # Shadcn/ui components
│   ├── auth/         # Authentication components
│   ├── polls/        # Poll-related components
│   └── layout/       # Layout components
├── lib/
│   └── utils.ts      # Utility functions
├── hooks/            # Custom React hooks
├── types/
│   └── index.ts      # TypeScript type definitions
└── public/           # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd my-app
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Install additional required dependencies:
```bash
npm install @radix-ui/react-slot @radix-ui/react-label @radix-ui/react-avatar @radix-ui/react-progress @radix-ui/react-switch @radix-ui/react-select @radix-ui/react-popover @radix-ui/react-calendar class-variance-authority clsx tailwind-merge lucide-react date-fns
```

4. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file in the root directory and add the following variables:

```bash
# Database
DATABASE_URL="your_database_connection_string"

# Authentication
NEXTAUTH_SECRET="your_nextauth_secret"
NEXTAUTH_URL="http://localhost:3000"

# JWT
JWT_SECRET="your_jwt_secret"

# Email (optional)
SMTP_HOST="your_smtp_host"
SMTP_PORT="587"
SMTP_USER="your_email"
SMTP_PASS="your_password"
```

### Database Setup

This project is designed to work with various databases. You'll need to:

1. Set up your preferred database (PostgreSQL, MySQL, SQLite, etc.)
2. Configure the connection string in your environment variables
3. Implement the database schema and queries in the API routes

## 📚 Usage

### Authentication

- **Register**: Create a new account at `/register`
- **Login**: Sign in to your account at `/login`
- **Dashboard**: Access your personalized dashboard at `/dashboard`

### Creating Polls

1. Navigate to `/create-poll` or click "Create Poll" from the dashboard
2. Fill in the poll title, description, and options
3. Configure poll settings (multiple votes, expiration, visibility)
4. Submit to create your poll

### Voting

- Browse public polls on the homepage or polls page
- Click on a poll to view details and cast your vote
- View real-time results after voting

## 🎨 Customization

### Theming

The project uses Tailwind CSS with custom CSS variables for theming. You can customize colors in `app/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 224 71.4% 4.1%;
  --primary: 262.1 83.3% 57.8%;
  /* ... other color variables */
}
```

### Components

All UI components are built with Shadcn/ui and can be customized by editing files in the `components/ui/` directory.

## 🚧 Development Status

This is a scaffold/template project with the following implementation status:

### ✅ Completed
- Project structure and file organization
- TypeScript type definitions
- UI components (Shadcn/ui integration)
- Authentication forms and pages
- Poll creation and display components
- Dashboard layout and components
- API route placeholders

### 🚧 In Progress / TODO
- Database integration
- Actual authentication logic
- Real-time voting functionality
- User profile management
- Search and filtering
- Email notifications
- Analytics and reporting
- Tests

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) team for the amazing framework
- [Shadcn](https://ui.shadcn.com/) for the beautiful UI component system
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the icon library

## 📞 Support

If you have any questions or need help getting started, please open an issue on GitHub.

---

Happy polling! 🗳️