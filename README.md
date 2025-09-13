# React Components Library

A modern React component library built with TypeScript, TailwindCSS, and Storybook. This project demonstrates clean, maintainable, and scalable component development practices.

## 🚀 Features

- **InputField Component**: A flexible input component with validation states, multiple variants, and accessibility features
- **DataTable Component**: A powerful data table with sorting, selection, pagination, and custom rendering
- **TypeScript**: Full type safety and IntelliSense support
- **TailwindCSS**: Modern, utility-first CSS framework
- **Storybook**: Interactive component documentation and testing
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Accessibility**: ARIA labels and keyboard navigation support

## 📦 Components

### InputField

A versatile input component with the following features:

- **Variants**: `filled`, `outlined`, `ghost`
- **Sizes**: `sm`, `md`, `lg`
- **States**: `disabled`, `invalid`, `loading`
- **Features**: Clear button, password toggle, helper text, error messages
- **Accessibility**: Full ARIA support and keyboard navigation

#### Props

```typescript
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  type?: 'text' | 'password' | 'email' | 'number';
  className?: string;
  id?: string;
  name?: string;
  required?: boolean;
  autoComplete?: string;
}
```

### DataTable

A feature-rich data table component with:

- **Sorting**: Click column headers to sort data
- **Selection**: Single or multiple row selection
- **Pagination**: Built-in pagination controls
- **Custom Rendering**: Custom cell content with render functions
- **Loading States**: Skeleton loading animation
- **Empty States**: Customizable empty state messages

#### Props

```typescript
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  className?: string;
  rowKey?: keyof T | ((record: T) => string | number);
  emptyText?: string;
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
}

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
  render?: (value: any, record: T, index: number) => React.ReactNode;
  width?: string | number;
  align?: 'left' | 'center' | 'right';
}
```

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 18+ (tested with v18.20.8)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd uzence
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run Storybook:
```bash
npm run storybook
```

5. Run tests:
```bash
npm test
```

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── InputField.tsx   # Input field component
│   ├── DataTable.tsx    # Data table component
│   ├── __tests__/       # Component tests
│   └── *.stories.tsx    # Storybook stories
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── Demo.tsx             # Demo page showcasing components
└── App.tsx              # Main application component
```

## 🎨 Usage Examples

### InputField

```tsx
import { InputField } from './components';

// Basic usage
<InputField 
  label="Email"
  placeholder="Enter your email"
  type="email"
/>

// With validation
<InputField 
  label="Password"
  type="password"
  showPasswordToggle={true}
  showClearButton={true}
  helperText="Password must be at least 8 characters"
  required
/>

// Error state
<InputField 
  label="Username"
  value="invalid-username"
  invalid={true}
  errorMessage="Username must be alphanumeric"
/>
```

### DataTable

```tsx
import { DataTable } from './components';

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
];

const columns = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { 
    key: 'role', 
    title: 'Role', 
    dataIndex: 'role',
    render: (value) => (
      <span className="badge">{value}</span>
    )
  },
];

<DataTable 
  data={data}
  columns={columns}
  selectable={true}
  onRowSelect={(selectedRows) => console.log(selectedRows)}
  pagination={{
    current: 1,
    pageSize: 10,
    total: 100,
    onChange: (page, pageSize) => console.log(page, pageSize)
  }}
/>
```

## 🧪 Testing

The project includes comprehensive tests for both components:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

## 📚 Storybook

Storybook provides interactive documentation and testing for all components:

```bash
# Start Storybook
npm run storybook
```

Visit `http://localhost:6006` to explore the component library.

## 🎯 Development Approach

### Design Principles

1. **Type Safety**: Full TypeScript support with proper interfaces
2. **Accessibility**: ARIA labels, keyboard navigation, and screen reader support
3. **Responsive Design**: Mobile-first approach with TailwindCSS
4. **Reusability**: Generic components with flexible props
5. **Performance**: Optimized rendering and minimal re-renders
6. **Testing**: Comprehensive test coverage

### Code Quality

- **ESLint**: Code linting and formatting
- **Prettier**: Consistent code formatting
- **TypeScript**: Static type checking
- **Testing**: Unit tests with React Testing Library

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy Storybook

The project is configured to deploy Storybook to various platforms:

- **Chromatic**: `npx chromatic --project-token=<token>`
- **Vercel**: Connect your GitHub repository
- **Netlify**: Deploy the `storybook-static` folder

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Links

- [React Documentation](https://reactjs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [TailwindCSS Documentation](https://tailwindcss.com/)
- [Storybook Documentation](https://storybook.js.org/)

---

Built with ❤️ using React, TypeScript, TailwindCSS, and Storybook"# uzence" 
