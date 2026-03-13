// Kriteria c: Interface output ke pengguna
import { IEmployee, IManager } from '../../models/Employee';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Pencil, Trash2, Users } from 'lucide-react';

interface EmployeeListProps {
  employees: (IEmployee | IManager)[]; // Kriteria f: Array
  onEdit: (employee: IEmployee | IManager) => void;
  onDelete: (id: number) => void;
}

// Kriteria e: Function untuk format currency
function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function EmployeeList({ employees, onEdit, onDelete }: EmployeeListProps) {
  // Kriteria d: Control structure (if)
  if (employees.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Daftar Karyawan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            Belum ada data karyawan. Silakan tambah karyawan baru.
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          Daftar Karyawan ({employees.length} orang)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[60px]">ID</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Jabatan</TableHead>
                <TableHead>Tipe</TableHead>
                <TableHead>Departemen</TableHead>
                <TableHead className="text-right">Gaji</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* Kriteria d: Control structure (map/loop) */}
              {/* Kriteria f: Menggunakan array */}
              {employees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell className="font-medium">{employee.id}</TableCell>
                  <TableCell>{employee.nama}</TableCell>
                  <TableCell>{employee.jabatan}</TableCell>
                  <TableCell>
                    <Badge variant={employee.tipe === 'manajer' ? 'default' : 'secondary'}>
                      {employee.tipe === 'manajer' ? 'Manajer' : 'Karyawan'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {/* Kriteria d: Control structure (conditional) */}
                    {employee.tipe === 'manajer' ? (employee as IManager).departemen : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    {formatRupiah(employee.gaji)}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(employee)}
                        className="h-8 w-8"
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(employee.id)}
                        className="h-8 w-8 text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
