# FinFlow - Financial Dashboard

A comprehensive financial management dashboard built with modern React technologies, designed to provide users with complete control over their financial data through intuitive visualizations, transaction management, and insightful analytics.

## 🚀 Features

### Core Dashboard Overview
- **Summary Cards**: Real-time financial metrics including total balance, monthly income, expenses, and savings
- **Interactive Charts**: Balance trends and spending breakdowns with Recharts visualization
- **Recent Transactions**: Quick overview of latest financial activities
- **Savings Goals**: Track progress towards financial objectives

### Transaction Management
- **Full CRUD Operations**: Add, edit, delete, and view transactions
- **Advanced Filtering**: Filter by date range, category, type (income/expense), and amount
- **Search Functionality**: Real-time search through transaction descriptions
- **Pagination**: Efficient handling of large transaction datasets
- **Data Validation**: Comprehensive form validation with error handling

### Role-Based User Interface
- **Admin Role**: Full access to all features and settings
- **User Role**: Standard access with limited administrative controls
- **Dynamic UI**: Interface adapts based on user permissions
- **Secure Access**: Role-based feature restrictions

### Smart Insights & Analytics
- **Overspending Alerts**: Automatic detection of unusual spending patterns
- **Budget Monitoring**: Track spending against predefined budgets
- **Category Analysis**: Detailed breakdown of spending by categories
- **Trend Analysis**: Historical spending and income trends
- **Recommendations**: AI-powered financial insights and suggestions

### Advanced Features
- **Notifications System**: Real-time alerts for important financial events
- **Budget Management**: Set and monitor spending limits by category
- **Data Export**: Export financial data in multiple formats (CSV, PDF)
- **Dark/Light Mode**: Theme switching with persistent preferences
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Data Persistence**: Local storage with automatic data backup

### Technical Excellence
- **Type Safety**: Full TypeScript implementation
- **Performance**: Optimized rendering with React best practices
- **Accessibility**: WCAG compliant components with ShadCN UI
- **Testing**: Comprehensive test suite with Vitest and Playwright
- **Code Quality**: ESLint configuration with strict rules

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: ShadCN UI (Radix UI primitives)
- **State Management**: React Context API with localStorage persistence
- **Routing**: React Router DOM
- **Charts**: Recharts for data visualization
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Testing**: Vitest + React Testing Library + Playwright
- **Package Manager**: Bun

## 📋 Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun package manager

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fin-flow-main
   ```

2. **Install dependencies**
   ```bash
   # Using bun (recommended)
   bun install

   # Or using npm
   npm install

   # Or using yarn
   yarn install
   ```

3. **Start development server**
   ```bash
   # Using bun
   bun run dev

   # Or using npm
   npm run dev

   # Or using yarn
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run end-to-end tests
npx playwright test

# Run linting
npm run lint
```

## 📦 Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # ShadCN UI components
│   ├── dashboard/      # Dashboard-specific components
│   └── layout/         # Layout components
├── context/            # React Context for state management
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── pages/              # Route components
└── test/               # Test files
```
## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configurations:

```env
VITE_APP_TITLE=FinFlow
VITE_API_BASE_URL=http://localhost:3000/api
```

### Theme Configuration
Themes are configured in `tailwind.config.ts` and can be extended in `src/lib/utils.ts`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [ShadCN UI](https://ui.shadcn.com/) for the beautiful component library
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Recharts](https://recharts.org/) for the charting library
- [Framer Motion](https://www.framer.com/motion/) for animations
- [React](https://reactjs.org/) for the amazing framework

---
