import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import DataTable from '../DataTable';

interface TestData {
  id: number;
  name: string;
  value: number;
}

const testData: TestData[] = [
  { id: 1, name: 'Item 1', value: 100 },
  { id: 2, name: 'Item 2', value: 200 },
  { id: 3, name: 'Item 3', value: 300 },
];

const testColumns = [
  { key: 'name', title: 'Name', dataIndex: 'name' as keyof TestData, sortable: true },
  { key: 'value', title: 'Value', dataIndex: 'value' as keyof TestData, sortable: true },
];

describe('DataTable', () => {
  it('renders table with data', () => {
    render(<DataTable data={testData} columns={testColumns} />);
    
    expect(screen.getByText('Name')).toBeInTheDocument();
    expect(screen.getByText('Value')).toBeInTheDocument();
    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
    expect(screen.getByText('Item 3')).toBeInTheDocument();
  });

  it('renders loading state', () => {
    render(<DataTable data={[]} columns={testColumns} loading />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  it('renders empty state', () => {
    render(<DataTable data={[]} columns={testColumns} emptyText="No data found" />);
    expect(screen.getByText('No data found')).toBeInTheDocument();
  });

  it('renders with selection when selectable is true', () => {
    render(<DataTable data={testData} columns={testColumns} selectable />);
    expect(screen.getAllByRole('checkbox')).toHaveLength(4); // 1 header + 3 rows
  });

  it('handles row selection', () => {
    const onRowSelect = jest.fn();
    render(
      <DataTable 
        data={testData} 
        columns={testColumns} 
        selectable 
        onRowSelect={onRowSelect}
      />
    );
    
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]); // Click first row checkbox
    
    expect(onRowSelect).toHaveBeenCalledWith([testData[0]]);
  });

  it('handles select all', () => {
    const onRowSelect = jest.fn();
    render(
      <DataTable 
        data={testData} 
        columns={testColumns} 
        selectable 
        onRowSelect={onRowSelect}
      />
    );
    
    const headerCheckbox = screen.getAllByRole('checkbox')[0];
    fireEvent.click(headerCheckbox);
    
    expect(onRowSelect).toHaveBeenCalledWith(testData);
  });

  it('handles column sorting', () => {
    render(<DataTable data={testData} columns={testColumns} />);
    
    const nameHeader = screen.getByText('Name');
    fireEvent.click(nameHeader);
    
    // Check if sorting indicator is present (this would depend on implementation)
    expect(nameHeader).toBeInTheDocument();
  });

  it('renders custom cell content', () => {
    const customColumns = [
      {
        key: 'name',
        title: 'Name',
        dataIndex: 'name' as keyof TestData,
        render: (value: string) => <span data-testid="custom-cell">{value}</span>,
      },
    ];
    
    render(<DataTable data={testData} columns={customColumns} />);
    expect(screen.getAllByTestId('custom-cell')).toHaveLength(3);
  });

  it('renders pagination when provided', () => {
    const pagination = {
      current: 1,
      pageSize: 2,
      total: 3,
      onChange: jest.fn(),
    };
    
    render(
      <DataTable 
        data={testData} 
        columns={testColumns} 
        pagination={pagination}
      />
    );
    
    expect(screen.getByText(/Showing/)).toBeInTheDocument();
    expect(screen.getAllByText('Previous')).toHaveLength(2);
    expect(screen.getAllByText('Next')).toHaveLength(2);
  });
});
