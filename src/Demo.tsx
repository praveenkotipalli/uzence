import React, { useState } from 'react';
import { InputField, DataTable, Column } from './components';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

const Demo: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);

  const users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      status: 'active',
      lastLogin: '2024-01-15',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      status: 'active',
      lastLogin: '2024-01-14',
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'Moderator',
      status: 'inactive',
      lastLogin: '2024-01-10',
    },
    {
      id: 4,
      name: 'Alice Brown',
      email: 'alice@example.com',
      role: 'User',
      status: 'active',
      lastLogin: '2024-01-13',
    },
    {
      id: 5,
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      role: 'User',
      status: 'inactive',
      lastLogin: '2024-01-08',
    },
  ];

  const columns: Column<User>[] = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sortable: true,
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      sortable: true,
    },
    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sortable: true,
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      sortable: true,
      render: (value: string) => (
        <span
          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            value === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'lastLogin',
      title: 'Last Login',
      dataIndex: 'lastLogin',
      sortable: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            React Components Demo
          </h1>
          <p className="text-lg text-gray-600">
            Built with React, TypeScript, TailwindCSS, and Storybook
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* InputField Demo */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              InputField Component
            </h2>
            <div className="space-y-6">
              <InputField
                label="Basic Input"
                placeholder="Enter your text"
                value={inputValue}
                onChange={(e: any) => setInputValue(e.target.value)}
                helperText=""
                errorMessage=""
                id="basic-input"
                name="basic-input"
                autoComplete=""
                defaultValue=""
              />

              <InputField
                label="Email with Validation"
                placeholder="Enter your email"
                type="email"
                helperText="We'll never share your email"
                variant="filled"
                value=""
                onChange={() => {}}
                errorMessage=""
                id="email-input"
                name="email-input"
                autoComplete=""
                defaultValue=""
              />

              <InputField
                label="Password with Toggle"
                placeholder="Enter your password"
                type="password"
                showPasswordToggle={true}
                showClearButton={true}
                variant="outlined"
                value=""
                onChange={() => {}}
                helperText=""
                errorMessage=""
                id="password-input"
                name="password-input"
                autoComplete=""
                defaultValue=""
              />

              <InputField
                label="Error State"
                placeholder="Enter your text"
                defaultValue="invalid input"
                invalid={true}
                errorMessage="This field has an error"
                value="invalid input"
                onChange={() => {}}
                helperText=""
                id="error-input"
                name="error-input"
                autoComplete=""
              />

              <InputField
                label="Disabled Input"
                placeholder="This input is disabled"
                disabled={true}
                defaultValue="Disabled value"
                value="Disabled value"
                onChange={() => {}}
                helperText=""
                errorMessage=""
                id="disabled-input"
                name="disabled-input"
                autoComplete=""
              />
            </div>
          </div>

          {/* DataTable Demo */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              DataTable Component
            </h2>
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Selected users: {selectedUsers.length}
              </p>
            </div>
            <DataTable
              data={users}
              columns={columns}
              selectable={true}
              onRowSelect={setSelectedUsers}
              pagination={{
                current: 1,
                pageSize: 3,
                total: users.length,
                onChange: (page: any, pageSize: any) => {
                  console.log('Page changed:', page, 'Page size:', pageSize);
                },
              }}
            />
          </div>
        </div>

        {/* Component Features */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Component Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                InputField Features
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Multiple variants (filled, outlined, ghost)</li>
                <li>• Three sizes (small, medium, large)</li>
                <li>• Validation states (error, disabled)</li>
                <li>• Clear button and password toggle</li>
                <li>• Helper text and error messages</li>
                <li>• Full accessibility support</li>
                <li>• TypeScript support</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                DataTable Features
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Column sorting</li>
                <li>• Row selection (single/multiple)</li>
                <li>• Loading and empty states</li>
                <li>• Custom cell rendering</li>
                <li>• Pagination support</li>
                <li>• Responsive design</li>
                <li>• TypeScript generics</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;
