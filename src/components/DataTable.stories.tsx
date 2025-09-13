import type { Meta, StoryObj } from '@storybook/react';
import DataTable from './DataTable';
import { Column } from '../types';

// Sample data type
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

// Sample data
const sampleData: User[] = [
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

// Sample columns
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

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    selectable: {
      control: { type: 'boolean' },
    },
    loading: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: sampleData,
    columns: columns,
  },
};

export const WithSelection: Story = {
  args: {
    data: sampleData,
    columns: columns,
    selectable: true,
    onRowSelect: (selectedRows: User[]) => {
      console.log('Selected rows:', selectedRows);
    },
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns: columns,
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns: columns,
    emptyText: 'No users found',
  },
};

export const WithPagination: Story = {
  args: {
    data: sampleData,
    columns: columns,
    pagination: {
      current: 1,
      pageSize: 3,
      total: sampleData.length,
      onChange: (page: number, pageSize: number) => {
        console.log('Page changed:', page, 'Page size:', pageSize);
      },
    },
  },
};

export const CustomRender: Story = {
  args: {
    data: sampleData,
    columns: [
      {
        key: 'name',
        title: 'Name',
        dataIndex: 'name',
        sortable: true,
        render: (value: string, record: User) => (
          <div className="flex items-center">
            <div className="h-8 w-8 rounded-full bg-primary-500 flex items-center justify-center text-white text-sm font-medium">
              {value.charAt(0).toUpperCase()}
            </div>
            <div className="ml-3">
              <div className="text-sm font-medium text-gray-900">{value}</div>
              <div className="text-sm text-gray-500">{record.email}</div>
            </div>
          </div>
        ),
      },
      {
        key: 'role',
        title: 'Role',
        dataIndex: 'role',
        sortable: true,
        render: (value: string) => (
          <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
            {value}
          </span>
        ),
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
        render: (value: string) => (
          <span className="text-sm text-gray-500">
            {new Date(value).toLocaleDateString()}
          </span>
        ),
      },
    ],
  },
};

export const AllFeatures: Story = {
  args: {
    data: sampleData,
    columns: columns,
    selectable: true,
    onRowSelect: (selectedRows: User[]) => {
      console.log('Selected rows:', selectedRows);
    },
    pagination: {
      current: 1,
      pageSize: 3,
      total: sampleData.length,
      onChange: (page: number, pageSize: number) => {
        console.log('Page changed:', page, 'Page size:', pageSize);
      },
    },
  },
};
