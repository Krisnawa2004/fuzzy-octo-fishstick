import { Employee, IEmployee } from './Employee';

// Kriteria h: Inheritance (extends Employee)
export interface IManager extends IEmployee {
  departemen: string;
}

export class Manager extends Employee {
  private _departemen: string;
  public readonly tipe: 'karyawan' | 'manajer' = 'manajer';

  // Kriteria h: Overloading (Constructor dengan parameter berbeda)
  constructor(nama: string, jabatan: string, gaji: number, departemen: string, id: number = 0);
  constructor(nama: string, jabatan: string, gaji: number, id?: number);
  constructor(
    nama: string,
    jabatan: string,
    gaji: number,
    departemenOrId?: string | number,
    id: number = 0
  ) {
    super(nama, jabatan, gaji, typeof departemenOrId === 'number' ? departemenOrId : id);
    
    if (typeof departemenOrId === 'string') {
      this._departemen = departemenOrId;
    } else {
      this._departemen = 'Umum';
    }
  }

  // Property getter & setter
  get departemen(): string {
    return this._departemen;
  }

  set departemen(value: string) {
    this._departemen = value;
  }

  // Kriteria h: Polymorphism (Override method dari parent)
  public override getInfo(): string {
    return `Manajer [ID=${this.id}, Nama=${this.nama}, Jabatan=${this.jabatan}, Departemen=${this._departemen}, Gaji=${this.gaji}]`;
  }

  // Override toJSON untuk menyimpan data manajer
  public override toJSON(): IManager {
    return {
      id: this.id,
      nama: this.nama,
      jabatan: this.jabatan,
      gaji: this.gaji,
      tipe: this.tipe,
      departemen: this._departemen,
    };
  }
}
