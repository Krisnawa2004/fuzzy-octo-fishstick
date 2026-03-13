import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, DollarSign, TrendingUp, Briefcase } from 'lucide-react';

interface EmployeeStatsProps {
  total: number;
  totalGaji: number;
  rataRataGaji: number;
  totalManajer: number;
}

// Kriteria e: Function untuk format currency
function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount);
}

export function EmployeeStats({ total, totalGaji, rataRataGaji, totalManajer }: EmployeeStatsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
            <Users className="w-4 h-4" />
            Total Karyawan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{total}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {totalManajer} Manajer, {total - totalManajer} Karyawan
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Total Gaji
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatRupiah(totalGaji)}</div>
          <p className="text-xs text-muted-foreground mt-1">Per bulan</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Rata-rata Gaji
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatRupiah(rataRataGaji)}</div>
          <p className="text-xs text-muted-foreground mt-1">Per karyawan</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Manajer
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{totalManajer}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {total > 0 ? ((totalManajer / total) * 100).toFixed(1) : 0}% dari total
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
