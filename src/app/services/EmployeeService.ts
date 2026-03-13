// Kriteria i: Namespace/Package berbeda (services)
import { Employee, IEmployee } from '../models/Employee';
import { Manager, IManager } from '../models/Manager';

// Kriteria h: Interface untuk CRUD operations
export interface ICRUDService<T> {
  create(item: T): void;
  read(): T[];
  update(id: number, item: T): void;
  delete(id: number): void;
}

// Kriteria g: Menyimpan dan membaca data dari media penyimpanan (localStorage)
// Kriteria k: Menggunakan storage sebagai "basis data"
export class EmployeeService implements ICRUDService<IEmployee | IManager> {
  private readonly STORAGE_KEY = 'db_karyawan';
  private employees: (Employee | Manager)[]; // Kriteria f: Array

  constructor() {
    this.employees = [];
    this.loadFromStorage();
  }

  // Kriteria g: Membaca data dari storage
  private loadFromStorage(): void {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      // Kriteria d: Control structure (if)
      if (data) {
        const parsed: (IEmployee | IManager)[] = JSON.parse(data);
        
        // Kriteria d: Control structure (for loop)
        // Kriteria f: Menggunakan array
        for (let i = 0; i < parsed.length; i++) {
          const item = parsed[i];
          
          // Kriteria h: Polymorphism - membuat objek sesuai tipe
          if (item.tipe === 'manajer') {
            const managerData = item as IManager;
            this.employees.push(
              new Manager(
                managerData.nama,
                managerData.jabatan,
                managerData.gaji,
                managerData.departemen,
                managerData.id
              )
            );
          } else {
            this.employees.push(
              new Employee(item.nama, item.jabatan, item.gaji, item.id)
            );
          }
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  // Kriteria g: Menyimpan data ke storage
  private saveToStorage(): void {
    try {
      const data = this.employees.map(emp => emp.toJSON());
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }

  // Kriteria e: Method untuk generate ID
  private generateId(): number {
    // Kriteria d: Control structure (if-else)
    if (this.employees.length === 0) {
      return 1;
    } else {
      const maxId = Math.max(...this.employees.map(emp => emp.id));
      return maxId + 1;
    }
  }

  // Kriteria e: CRUD Methods
  public create(employeeData: IEmployee | IManager): void {
    const newId = this.generateId();
    
    let employee: Employee | Manager;
    
    // Kriteria d: Control structure (if-else)
    // Kriteria h: Polymorphism
    if (employeeData.tipe === 'manajer') {
      const managerData = employeeData as IManager;
      employee = new Manager(
        managerData.nama,
        managerData.jabatan,
        managerData.gaji,
        managerData.departemen,
        newId
      );
    } else {
      employee = new Employee(
        employeeData.nama,
        employeeData.jabatan,
        employeeData.gaji,
        newId
      );
    }

    this.employees.push(employee);
    this.saveToStorage();
  }

  public read(): (IEmployee | IManager)[] {
    return this.employees.map(emp => emp.toJSON());
  }

  public update(id: number, employeeData: IEmployee | IManager): void {
    // Kriteria d: Control structure (for loop)
    for (let i = 0; i < this.employees.length; i++) {
      // Kriteria d: Control structure (if)
      if (this.employees[i].id === id) {
        // Update properties
        this.employees[i].nama = employeeData.nama;
        this.employees[i].jabatan = employeeData.jabatan;
        this.employees[i].gaji = employeeData.gaji;
        
        if (employeeData.tipe === 'manajer' && this.employees[i] instanceof Manager) {
          (this.employees[i] as Manager).departemen = (employeeData as IManager).departemen;
        }
        
        this.saveToStorage();
        return;
      }
    }
  }

  public delete(id: number): void {
    // Kriteria f: Array filtering
    const initialLength = this.employees.length;
    this.employees = this.employees.filter(emp => emp.id !== id);
    
    // Kriteria d: Control structure (if)
    if (this.employees.length < initialLength) {
      this.saveToStorage();
    }
  }

  // Method tambahan untuk searching
  public searchByName(keyword: string): (IEmployee | IManager)[] {
    // Kriteria d: Control structure & Array methods
    return this.employees
      .filter(emp => emp.nama.toLowerCase().includes(keyword.toLowerCase()))
      .map(emp => emp.toJSON());
  }

  // Method untuk statistik
  public getStatistics(): { total: number; totalGaji: number; rataRataGaji: number } {
    const total = this.employees.length;
    let totalGaji = 0;
    
    // Kriteria d: Control structure (for loop)
    for (let i = 0; i < this.employees.length; i++) {
      totalGaji += this.employees[i].gaji;
    }
    
    const rataRataGaji = total > 0 ? totalGaji / total : 0;
    
    return { total, totalGaji, rataRataGaji };
  }
}
