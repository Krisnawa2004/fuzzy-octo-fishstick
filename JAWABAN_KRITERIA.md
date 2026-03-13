# JAWABAN KRITERIA PROGRAM

## a. Program yang dibuat harus sesuai dengan rancangan (Data Flow Diagram/Use Case)

**Jawaban:** 
Program ini mengimplementasikan sistem CRUD (Create, Read, Update, Delete) untuk manajemen karyawan sesuai rancangan use case:
- **Use Case 1:** Tambah Karyawan/Manajer (Create)
- **Use Case 2:** Tampilkan Daftar Karyawan (Read)
- **Use Case 3:** Edit Data Karyawan (Update)
- **Use Case 4:** Hapus Karyawan (Delete)
- **Use Case 5:** Cari Karyawan berdasarkan nama
- **Use Case 6:** Lihat Statistik Karyawan

File terkait: `/src/app/App.tsx`, `/src/app/services/EmployeeService.ts`

---

## b. Menerapkan coding guidelines sesuai dengan bahasa pemrograman yang digunakan

**Jawaban:**
Program mengikuti coding guidelines TypeScript/React modern:
- Menggunakan TypeScript untuk type safety
- Penamaan variabel menggunakan camelCase
- Penamaan class menggunakan PascalCase
- Menggunakan functional components dengan hooks
- Proper file organization dengan folder structure
- Dokumentasi dengan comments

File terkait: Semua file `.ts` dan `.tsx`

---

## c. Program yang dibuat mempunyai interface input dan output (tampilan) ke pengguna

**Jawaban:**
Program memiliki interface yang lengkap:

**Interface Input:**
- Form tambah/edit karyawan (`EmployeeForm.tsx`)
- Input search untuk mencari karyawan
- Select dropdown untuk memilih tipe (Karyawan/Manajer)
- Input fields untuk nama, jabatan, gaji, departemen

**Interface Output:**
- Dashboard dengan statistik (`EmployeeStats.tsx`)
- Tabel daftar karyawan (`EmployeeList.tsx`)
- Toast notifications untuk feedback
- Alert dialog untuk konfirmasi hapus

File terkait: `/src/app/components/employee/*.tsx`, `/src/app/App.tsx`

---

## d. Program yang dibuat harus menerapkan tipe data yang sesuai, mengikuti syntax bahasa pemrograman, dan mempunyai struktur control percabangan (if..then..else) dan pengulangan (do while, for, dll)

**Jawaban:**

**Tipe Data:**
- `string` untuk nama, jabatan, departemen
- `number` untuk id, gaji
- `boolean` untuk kondisi
- Custom types: `IEmployee`, `IManager`

**Control Percabangan (if-else):**
```typescript
// Di EmployeeService.ts line 71-84
if (employeeData.tipe === 'manajer') {
  employee = new Manager(...);
} else {
  employee = new Employee(...);
}
```

**Pengulangan (for loop):**
```typescript
// Di EmployeeService.ts line 41-56
for (let i = 0; i < parsed.length; i++) {
  const item = parsed[i];
  // Process each item
}
```

**Array methods (map, filter):**
```typescript
// Di EmployeeList.tsx line 57-82
{employees.map((employee) => (
  <TableRow key={employee.id}>
    // Render employee data
  </TableRow>
))}
```

File terkait: `/src/app/services/EmployeeService.ts`, `/src/app/components/employee/*.tsx`

---

## e. Program yang dibuat harus menerapkan penggunaan prosedur, fungsi, atau method

**Jawaban:**
Program menggunakan banyak functions/methods:

**Methods di Class:**
```typescript
// EmployeeService.ts
public create(employeeData: IEmployee | IManager): void
public read(): (IEmployee | IManager)[]
public update(id: number, employeeData: IEmployee | IManager): void
public delete(id: number): void
public searchByName(keyword: string)
public getStatistics()
```

**Helper Functions:**
```typescript
// Di EmployeeList.tsx
function formatRupiah(amount: number): string

// Di validation.ts
export function validateNama(nama: string): boolean
export function validateGaji(gaji: number): boolean
```

**React Component Functions:**
```typescript
// Di App.tsx
const handleSubmit = (employeeData: IEmployee | IManager) => {...}
const handleEdit = (employee: IEmployee | IManager) => {...}
const handleDelete = (id: number) => {...}
```

File terkait: Semua file `.ts` dan `.tsx`

---

## f. Program yang dibuat harus menggunakan Array

**Jawaban:**
Program menggunakan Array di berbagai tempat:

```typescript
// EmployeeService.ts line 24
private employees: (Employee | Manager)[]; // Array of employees

// EmployeeService.ts line 42
const parsed: (IEmployee | IManager)[] = JSON.parse(data);

// EmployeeService.ts line 123
this.employees = this.employees.filter(emp => emp.id !== id);

// validation.ts line 26
const errors: string[] = []; // Array of error messages
```

**Array Operations:**
- `map()` - untuk transformasi data
- `filter()` - untuk filtering/searching
- `slice()` - untuk pagination
- `push()` - untuk menambah data

File terkait: `/src/app/services/EmployeeService.ts`, `/src/app/utils/validation.ts`

---

## g. Program yang dibuat harus mempunyai fasilitas untuk menyimpan dan membaca data di media penyimpan

**Jawaban:**
Program menggunakan localStorage sebagai media penyimpanan:

**Menyimpan Data:**
```typescript
// EmployeeService.ts line 64-70
private saveToStorage(): void {
  try {
    const data = this.employees.map(emp => emp.toJSON());
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}
```

**Membaca Data:**
```typescript
// EmployeeService.ts line 31-61
private loadFromStorage(): void {
  try {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      const parsed: (IEmployee | IManager)[] = JSON.parse(data);
      // Load data into employees array
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }
}
```

File terkait: `/src/app/services/EmployeeService.ts`

---

## h. Program harus menerapkan hak akses tipe data dengan benar, mempunyai properties, menerapkan inheritance, polymorphism, overloading, dan interface

**Jawaban:**

### **Interface:**
```typescript
// Employee.ts line 2-8
export interface IEmployee {
  id: number;
  nama: string;
  jabatan: string;
  gaji: number;
  tipe: 'karyawan' | 'manajer';
}

// EmployeeService.ts line 8-13
export interface ICRUDService<T> {
  create(item: T): void;
  read(): T[];
  update(id: number, item: T): void;
  delete(id: number): void;
}
```

### **Properties dengan Access Modifiers:**
```typescript
// Employee.ts line 11-15
export class Employee implements IEmployee {
  private _id: number;         // private
  private _nama: string;        // private
  private _jabatan: string;     // private
  private _gaji: number;        // private
  public readonly tipe: 'karyawan' | 'manajer' = 'karyawan'; // public readonly
```

### **Getters & Setters:**
```typescript
// Employee.ts line 25-47
get id(): number { return this._id; }
set id(value: number) { this._id = value; }
get nama(): string { return this._nama; }
set nama(value: string) { this._nama = value; }
```

### **Inheritance:**
```typescript
// Manager.ts line 8
export class Manager extends Employee {
  // Manager mewarisi semua properties dan methods dari Employee
```

### **Polymorphism (Override):**
```typescript
// Employee.ts line 52-54
public getInfo(): string {
  return `Karyawan [ID=${this._id}, Nama=${this._nama}, ...]`;
}

// Manager.ts line 33-35 (Override)
public override getInfo(): string {
  return `Manajer [ID=${this.id}, Nama=${this.nama}, Departemen=${this._departemen}, ...]`;
}
```

### **Overloading (Constructor):**
```typescript
// Manager.ts line 12-14
constructor(nama: string, jabatan: string, gaji: number, departemen: string, id: number = 0);
constructor(nama: string, jabatan: string, gaji: number, id?: number);
constructor(nama: string, jabatan: string, gaji: number, departemenOrId?: string | number, id: number = 0) {
  // Implementation supports both signatures
}
```

File terkait: `/src/app/models/Employee.ts`, `/src/app/models/Manager.ts`

---

## i. Program yang dibuat harus terdiri dari 2 atau lebih namespace atau package

**Jawaban:**
Program terorganisir dalam beberapa packages/folders:

1. **models/** - Berisi model data (Employee, Manager)
   - `/src/app/models/Employee.ts`
   - `/src/app/models/Manager.ts`

2. **services/** - Berisi business logic
   - `/src/app/services/EmployeeService.ts`

3. **components/employee/** - Berisi UI components
   - `/src/app/components/employee/EmployeeForm.tsx`
   - `/src/app/components/employee/EmployeeList.tsx`
   - `/src/app/components/employee/EmployeeStats.tsx`

4. **utils/** - Berisi utility functions
   - `/src/app/utils/validation.ts`

5. **components/ui/** - Berisi reusable UI components (sudah ada)

File terkait: Struktur folder `/src/app/`

---

## j. Program yang dibuat harus menggunakan atau memanfaatkan eksternal library yang sudah ada dan tersedia

**Jawaban:**
Program menggunakan beberapa external libraries:

1. **React** - Framework UI
2. **lucide-react** - Icon library
   ```typescript
   import { Users, DollarSign, Building2 } from 'lucide-react';
   ```

3. **sonner** - Toast notification library
   ```typescript
   import { toast } from 'sonner';
   toast.success('Karyawan berhasil ditambahkan!');
   ```

4. **date-fns** - Date manipulation (via dependencies)

5. **Radix UI** - UI component primitives (Button, Dialog, Table, etc.)

File terkait: `/src/app/App.tsx`, `/package.json`

---

## k. Program harus menggunakan basis data

**Jawaban:**
Program menggunakan **localStorage sebagai basis data client-side** untuk menyimpan data karyawan secara persisten.

**Database Key:** `'db_karyawan'`

**Operasi Database:**
- **INSERT** - `employeeService.create()`
- **SELECT** - `employeeService.read()`
- **UPDATE** - `employeeService.update()`
- **DELETE** - `employeeService.delete()`
- **SEARCH** - `employeeService.searchByName()`

**Data Structure:**
```json
[
  {
    "id": 1,
    "nama": "John Doe",
    "jabatan": "Manager",
    "gaji": 15000000,
    "tipe": "manajer",
    "departemen": "IT"
  }
]
```

File terkait: `/src/app/services/EmployeeService.ts`

---

## CARA MENGGUNAKAN PROGRAM

1. **Tambah Karyawan:**
   - Klik tab "Tambah Data"
   - Isi form (nama, jabatan, gaji)
   - Pilih tipe (Karyawan/Manajer)
   - Jika Manajer, isi departemen
   - Klik "Tambah Karyawan"

2. **Lihat Data:**
   - Klik tab "Data Karyawan"
   - Lihat daftar dalam bentuk tabel
   - Gunakan search untuk mencari karyawan

3. **Edit Data:**
   - Klik icon pensil pada karyawan yang ingin diedit
   - Ubah data di form
   - Klik "Update Karyawan"

4. **Hapus Data:**
   - Klik icon trash pada karyawan yang ingin dihapus
   - Konfirmasi penghapusan

5. **Dashboard:**
   - Klik tab "Dashboard"
   - Lihat statistik total karyawan, total gaji, rata-rata gaji
   - Lihat data terbaru

---

## STRUKTUR FILE

```
/src/app/
├── models/
│   ├── Employee.ts        # Class Employee & Interface
│   └── Manager.ts         # Class Manager (Inheritance)
├── services/
│   └── EmployeeService.ts # CRUD Service & Database
├── components/
│   └── employee/
│       ├── EmployeeForm.tsx   # Form input
│       ├── EmployeeList.tsx   # Tampilan tabel
│       └── EmployeeStats.tsx  # Statistik
├── utils/
│   └── validation.ts      # Fungsi validasi
└── App.tsx                # Main application
```
