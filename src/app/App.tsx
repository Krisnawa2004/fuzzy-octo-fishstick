// Kriteria a: Program sesuai rancangan (CRUD Employee Management)
// Kriteria b: Mengikuti coding guidelines TypeScript/React
// Kriteria c: Interface input/output ke pengguna

import { useState, useEffect } from 'react';
import { IEmployee, IManager } from './models/Employee';
import { EmployeeService } from './services/EmployeeService';
import { EmployeeForm } from './components/employee/EmployeeForm';
import { EmployeeList } from './components/employee/EmployeeList';
import { EmployeeStats } from './components/employee/EmployeeStats';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner'; // Kriteria j: Menggunakan external library
import { Building2, Search, X } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './components/ui/alert-dialog';

export default function App() {
  // Kriteria d: Tipe data yang sesuai
  // Kriteria f: Array
  const [employees, setEmployees] = useState<(IEmployee | IManager)[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<(IEmployee | IManager)[]>([]);
  const [searchKeyword, setSearchKeyword] = useState<string>('');
  const [editingEmployee, setEditingEmployee] = useState<IEmployee | IManager | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  
  // Kriteria e: Instantiate service class
  // Kriteria h: Menggunakan class dengan properties
  const [employeeService] = useState(() => new EmployeeService());

  // Kriteria e: Method untuk load data
  const loadEmployees = () => {
    const data = employeeService.read();
    setEmployees(data);
    setFilteredEmployees(data);
  };

  // Kriteria d: useEffect sebagai control flow
  useEffect(() => {
    loadEmployees();
  }, []);

  // Kriteria e: Method untuk handle search
  // Kriteria d: Control structure
  useEffect(() => {
    // Kriteria d: if-else
    if (searchKeyword.trim() === '') {
      setFilteredEmployees(employees);
    } else {
      const results = employeeService.searchByName(searchKeyword);
      setFilteredEmployees(results);
    }
  }, [searchKeyword, employees]);

  // Kriteria e: Method untuk handle submit
  const handleSubmit = (employeeData: IEmployee | IManager) => {
    // Kriteria d: Control structure (if-else)
    if (editingEmployee) {
      // Update existing employee
      employeeService.update(editingEmployee.id, employeeData);
      toast.success('Data karyawan berhasil diupdate!');
      setEditingEmployee(null);
    } else {
      // Kriteria g: Menyimpan data (melalui service)
      employeeService.create(employeeData);
      toast.success('Karyawan baru berhasil ditambahkan!');
    }
    loadEmployees();
  };

  // Kriteria e: Method untuk handle edit
  const handleEdit = (employee: IEmployee | IManager) => {
    setEditingEmployee(employee);
    toast.info('Mode edit. Silakan ubah data di form.');
  };

  // Kriteria e: Method untuk handle delete
  const handleDelete = (id: number) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    // Kriteria d: Control structure (if)
    if (deleteId !== null) {
      // Kriteria g: Menghapus data dari storage
      employeeService.delete(deleteId);
      toast.success('Karyawan berhasil dihapus!');
      loadEmployees();
      setDeleteId(null);
    }
  };

  // Kriteria e: Method untuk cancel edit
  const handleCancelEdit = () => {
    setEditingEmployee(null);
    toast.info('Mode edit dibatalkan');
  };

  // Kriteria e: Method untuk get statistics
  const getStats = () => {
    const stats = employeeService.getStatistics();
    // Kriteria d: Control structure & Array filter
    const totalManajer = employees.filter(emp => emp.tipe === 'manajer').length;
    return { ...stats, totalManajer };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-background">
      {/* Kriteria j: Menggunakan external library (sonner untuk toast) */}
      <Toaster />

      {/* Header - Kriteria c: Interface output */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Building2 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Sistem Manajemen Karyawan</h1>
              <p className="text-muted-foreground">
                Kelola data karyawan dan manajer perusahaan
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="data">Data Karyawan</TabsTrigger>
            <TabsTrigger value="tambah">
              {editingEmployee ? 'Edit' : 'Tambah'} Data
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-6">
            <EmployeeStats
              total={stats.total}
              totalGaji={stats.totalGaji}
              rataRataGaji={stats.rataRataGaji}
              totalManajer={stats.totalManajer}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Employees */}
              <EmployeeList
                employees={employees.slice(0, 5)} // Kriteria f: Array slicing
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            </div>
          </TabsContent>

          {/* Data Karyawan Tab */}
          <TabsContent value="data" className="space-y-6">
            {/* Kriteria c: Interface input - Search */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Cari berdasarkan nama..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="pl-10"
                />
              </div>
              {/* Kriteria d: Conditional rendering */}
              {searchKeyword && (
                <Button
                  variant="outline"
                  onClick={() => setSearchKeyword('')}
                >
                  <X className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}
            </div>

            <EmployeeList
              employees={filteredEmployees}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </TabsContent>

          {/* Form Tab - Kriteria c: Interface input */}
          <TabsContent value="tambah">
            <div className="max-w-2xl mx-auto">
              <EmployeeForm
                onSubmit={handleSubmit}
                editData={editingEmployee || undefined}
                onCancel={editingEmployee ? handleCancelEdit : undefined}
              />
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus data karyawan ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
