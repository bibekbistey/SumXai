'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardLayout } from '@/layout/DashboardLayout';
import { EditableTable } from '@/components/table/EditableTable';
import { mockUsers, userColumns } from '@/utils/mockData';
import { User } from '@/utils/mockData';
import { toast } from 'sonner';

export default function UsersPage() {
  const [data, setData] = useState<User[]>(mockUsers);
  const [loading, setLoading] = useState(false);

  const handleEdit = (rowIndex: number, rowData: User) => {
    console.log('Editing row:', rowIndex, rowData);
  };

  const handleSave = async (rowIndex: number, rowData: User) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update the data
      const newData = [...data];
      newData[rowIndex] = rowData;
      setData(newData);
      
      toast.success('User updated successfully!');
    } catch (error) {
      toast.error('Failed to update user');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (rowIndex: number) => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newData = data.filter((_, index) => index !== rowIndex);
      setData(newData);
      
      toast.success('User deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete user');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (rowIndex: number) => {
    console.log('Cancelled editing row:', rowIndex);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Users Management</h1>
          <p className="text-muted-foreground">
            Manage user information with inline editing capabilities.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>User Directory</CardTitle>
            <CardDescription>
              Click on any cell to edit inline. All fields include validation and formatting.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EditableTable
              data={data}
              columns={userColumns}
              onEdit={handleEdit}
              onSave={handleSave}
              onDelete={handleDelete}
              onCancel={handleCancel}
              loading={loading}
              pageSize={10}
              enableSorting={true}
              enableFiltering={true}
              enablePagination={true}
              enableColumnResizing={true}
            />
          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
}
