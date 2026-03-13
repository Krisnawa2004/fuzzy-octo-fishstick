// Kriteria h: Interface
export interface IEmployee {
  id: number;
  nama: string;
  jabatan: string;
  gaji: number;
  tipe: 'karyawan' | 'manajer';
}

// Kriteria h: Properties with access modifiers
export class Employee implements IEmployee {
  private _id: number;
  private _nama: string;
  private _jabatan: string;
  private _gaji: number;
  public readonly tipe: 'karyawan' | 'manajer' = 'karyawan';

  // Kriteria e: Constructor (Method)
  constructor(nama: string, jabatan: string, gaji: number, id: number = 0) {
    this._id = id;
    this._nama = nama;
    this._jabatan = jabatan;
    this._gaji = gaji;
  }

  // Kriteria h: Properties (Getters & Setters)
  get id(): number {
    return this._id;
  }

  set id(value: number) {
    this._id = value;
  }

  get nama(): string {
    return this._nama;
  }

  set nama(value: string) {
    this._nama = value;
  }

  get jabatan(): string {
    return this._jabatan;
  }

  set jabatan(value: string) {
    this._jabatan = value;
  }

  get gaji(): number {
    return this._gaji;
  }

  set gaji(value: number) {
    this._gaji = value;
  }

  // Kriteria e: Method
  // Kriteria h: Polymorphism (dapat di-override)
  public getInfo(): string {
    return `Karyawan [ID=${this._id}, Nama=${this._nama}, Jabatan=${this._jabatan}, Gaji=${this._gaji}]`;
  }

  // Method untuk konversi ke format penyimpanan
  public toJSON(): IEmployee {
    return {
      id: this._id,
      nama: this._nama,
      jabatan: this._jabatan,
      gaji: this._gaji,
      tipe: this.tipe,
    };
  }
}
