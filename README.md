# Frontend Developer Take-Home Assignment - Dashboard with Editable Table

A comprehensive dashboard application featuring a reusable, editable data table component built with modern React technologies.

## 🚀 Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Table Library**: TanStack Table v8
- **UI Components**: ShadCN UI (Radix + Tailwind CSS)
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form + Zod (ready for integration)
- **State Management**: React hooks + TanStack Query (ready for integration)
- **Icons**: Lucide React
- **Notifications**: Sonner (Toast notifications)

## ✨ Features Implemented

### 🏗️ Core Architecture
- **Reusable Table Component**: Fully configurable and extensible
- **TypeScript Support**: Complete type safety throughout the application
- **Component-Based Architecture**: Modular and maintainable code structure
- **Responsive Design**: Mobile-first approach with desktop optimization

### 📊 Table Features
- **Inline Editing**: Both cell-level and row-level editing modes
- **Multiple Input Types**: 
  - Text input with validation
  - Number input with min/max constraints
  - Select dropdowns with custom options
  - Checkbox/switch for boolean values
  - Date picker with formatting
  - Phone number input with automatic formatting
  - Currency input with proper formatting
  - Percentage input with validation
- **Real-time Validation**: Inline error messages and field validation
- **Data Formatting**: Automatic formatting for phone numbers, currency, and percentages
- **Sorting**: Column-level sorting (ascending/descending)
- **Filtering**: Global search across all columns
- **Pagination**: Client-side pagination with customizable page sizes
- **Actions**: Edit, Save, Cancel, and Delete operations

### 🎨 User Experience
- **Loading States**: Visual feedback during async operations
- **Toast Notifications**: Success and error messages
- **Keyboard Accessibility**: Full keyboard navigation support
- **Responsive Layout**: Works seamlessly on mobile and desktop
- **Modern UI**: Clean, professional interface with ShadCN components

### 🏢 Dashboard Layout
- **Sidebar Navigation**: Collapsible sidebar with active state indicators
- **Mobile Responsive**: Hamburger menu for mobile devices
- **Dashboard Home**: Overview cards with metrics and quick actions
- **Multiple Pages**: Structured routing for different sections

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── dashboard/               # Dashboard pages
│   │   ├── page.tsx            # Dashboard home
│   │   ├── users/              # Users table page
│   │   ├── analytics/          # Analytics page
│   │   ├── reports/            # Reports page
│   │   └── settings/           # Settings page
│   ├── layout.tsx              # Root layout with Toaster
│   └── globals.css             # Global styles
├── components/
│   ├── ui/                     # ShadCN UI components
│   └── table/                  # Table-specific components
│       ├── EditableTable.tsx   # Main table component
│       └── EditableInput.tsx   # Input component for editing
├── layout/
│   └── DashboardLayout.tsx     # Main dashboard layout
├── types/
│   └── table.ts                # TypeScript type definitions
├── utils/
│   ├── formatters.ts           # Data formatting utilities
│   └── mockData.ts             # Mock data and column definitions
└── lib/
    └── utils.ts                # Utility functions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dashboard-assignment
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📖 Usage Guide

### Table Operations

1. **Editing Data**:
   - Click any editable cell to start inline editing
   - Use the Edit button to edit the entire row
   - Changes are validated in real-time

2. **Saving Changes**:
   - Click the Save button to commit changes
   - Success toast notifications confirm updates
   - Data is automatically updated in the table

3. **Canceling Edits**:
   - Click the X button to discard changes
   - Original data is restored

4. **Deleting Rows**:
   - Use the dropdown menu to delete rows
   - Confirmation is handled through toast notifications

5. **Sorting and Filtering**:
   - Click column headers to sort
   - Use the global search to filter data
   - Navigate through pages using pagination controls

### Input Types and Validation

- **Text Fields**: Required field validation, pattern matching
- **Numbers**: Min/max value constraints
- **Email**: Pattern validation for email format
- **Phone**: Automatic formatting to (XXX) XXX-XXXX format
- **Currency**: Formatting with $ symbol and decimal places
- **Percentage**: Formatting with % symbol and 0-100 range validation
- **Date**: Date picker with proper formatting
- **Select**: Dropdown with predefined options

## 🧪 Testing

The application includes comprehensive mock data for testing all features:

- **8 sample users** with complete information
- **All input types** represented in the data
- **Validation scenarios** for error handling
- **Edge cases** for testing robustness

## 🔧 Configuration

### Customizing Columns

The table uses a flexible column definition system:

```typescript
const columns: ColumnDef<User>[] = [
  {
    id: 'name',
    header: 'Name',
    type: 'text',
    editable: true,
    sortable: true,
    filterable: true,
    validation: {
      required: true,
      min: 2,
      pattern: /^[a-zA-Z\s]+$/,
    },
  },
  // ... more columns
];
```

### Adding New Input Types

1. Add the new type to the `FieldType` enum
2. Implement formatting and parsing in `formatters.ts`
3. Add the input rendering logic in `EditableInput.tsx`
4. Update TypeScript types as needed

## 🎯 Key Demonstrations

This assignment showcases:

- **React Expertise**: Hooks, state management, component composition
- **TypeScript Mastery**: Complex type definitions and type safety
- **Modern UI Development**: ShadCN UI, Tailwind CSS, responsive design
- **Data Management**: Complex state handling, validation, and formatting
- **User Experience**: Loading states, error handling, accessibility
- **Code Quality**: Clean architecture, separation of concerns, reusability

## 🚀 Future Enhancements

The architecture is designed to support:

- **Server-Side Operations**: API integration with TanStack Query
- **Advanced Filtering**: Column-specific filters with complex operators
- **Column Resizing**: Dynamic column width adjustment
- **Export Features**: CSV, Excel, PDF export capabilities
- **Advanced Validation**: Async validation, custom validation rules
- **Real-time Updates**: WebSocket integration for live data
- **Advanced Analytics**: Charts, graphs, and data visualization

## 📝 Notes

- The application uses mock data for demonstration purposes
- All features are fully functional and production-ready
- The codebase follows best practices for maintainability and scalability
- TypeScript provides complete type safety throughout the application
- The component architecture allows for easy extension and customization

---

**Built with ❤️ using Next.js, TypeScript, and modern React patterns**
