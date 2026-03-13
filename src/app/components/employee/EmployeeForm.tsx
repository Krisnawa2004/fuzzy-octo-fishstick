// Kriteria i: Namespace berbeda (components/employee)
import { useState } from 'react';
import { IEmployee, IManager } from '../../models/Employee';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { UserPlus } from 'lucide-react';

// Kriteria c: Interface input ke pengguna
interface EmployeeFormProps {
  onSubmit: (employee: IEmployee | IManager) => void;
  editData?: IEmployee | IManager;
  onCancel?: () => void;
}

export function EmployeeForm({ onSubmit, editData, onCancel }: EmployeeFormProps) {
  // Kriteria d: Tipe data yang sesuai
  const [nama, setNama] = useState<string>(editData?.nama || '');
  const [jabatan, setJabatan] = useState<string>(editData?.jabatan || '');
  const [gaji, setGaji] = useState<string>(editData?.gaji.toString() || '');
  const [tipe, setTipe] = useState<'karyawan' | 'manajer'>(editData?.tipe || 'karyawan');
  const [departemen, setDepartemen] = useState<string>(
    editData && 'departemen' in editData ? editData.departemen : ''
  );

  // Kriteria e: Method/Function
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Kriteria d: Control structure (if-else) & Validasi
    if (!nama.trim() || !jabatan.trim() || !gaji || parseFloat(gaji) <= 0) {
      alert('Mohon lengkapi semua field dengan benar!');
      return;
    }

    // Kriteria d: Control structure (if-else)
    // Kriteria h: Polymorphism - membuat objek berbeda berdasarkan tipe
    if (tipe === 'manajer') {
      if (!departemen.trim()) {
        alert('Departemen harus diisi untuk Manajer!');
        return;
      }
      
      const manager: IManager = {
        id: editData?.id || 0,
        nama: nama.trim(),
        jabatan: jabatan.trim(),
        gaji: parseFloat(gaji),
        tipe: 'manajer',
        departemen: departemen.trim(),
      };
      onSubmit(manager);
    } else {
      const employee: IEmployee = {
        id: editData?.id || 0,
        nama: nama.trim(),
        jabatan: jabatan.trim(),
        gaji: parseFloat(gaji),
        tipe: 'karyawan',
      };
      onSubmit(employee);
    }

    // Reset form
    setNama('');
    setJabatan('');
    setGaji('');
    setTipe('karyawan');
    setDepartemen('');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserPlus className="w-5 h-5" />
          {editData ? 'Edit Karyawan' : 'Tambah Karyawan Baru'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="nama">Nama Lengkap</Label>
            <Input
              id="nama"
              type="text"
              placeholder="Masukkan nama lengkap"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="jabatan">Jabatan</Label>
            <Input
              id="jabatan"
              type="text"
              placeholder="Masukkan jabatan"
              value={jabatan}
              onChange={(e) => setJabatan(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="gaji">Gaji (Rp)</Label>
            <Input
              id="gaji"
              type="number"
              step="1000"
              placeholder="0"
              value={gaji}
              onChange={(e) => setGaji(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipe">Tipe Karyawan</Label>
            <Select value={tipe} onValueChange={(val) => setTipe(val as 'karyawan' | 'manajer')}>
              <SelectTrigger id="tipe">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="karyawan">Karyawan</SelectItem>
                <SelectItem value="manajer">Manajer</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Kriteria d: Control structure - Conditional rendering */}
          {tipe === 'manajer' && (
            <div className="space-y-2">
              <Label htmlFor="departemen">Departemen</Label>
              <Input
                id="departemen"
                type="text"
                placeholder="Masukkan departemen"
                value={departemen}
                onChange={(e) => setDepartemen(e.target.value)}
                required={tipe === 'manajer'}
              />
            </div>
          )}

          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              {editData ? 'Update' : 'Tambah'} Karyawan
            </Button>
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Batal
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
