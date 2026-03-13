// Kriteria i: Namespace/package berbeda (utils)
// Kriteria e: Functions untuk validasi

// Kriteria d: Tipe data yang sesuai
export function validateNama(nama: string): boolean {
  // Kriteria d: Control structure (if-else)
  if (!nama || nama.trim().length < 3) {
    return false;
  }
  return true;
}

export function validateGaji(gaji: number): boolean {
  // Kriteria d: Control structure (if-else)
  if (gaji <= 0 || isNaN(gaji)) {
    return false;
  }
  return true;
}

export function validateJabatan(jabatan: string): boolean {
  if (!jabatan || jabatan.trim().length < 2) {
    return false;
  }
  return true;
}

// Kriteria e: Function dengan multiple parameters
export function validateEmployee(
  nama: string,
  jabatan: string,
  gaji: number
): { valid: boolean; errors: string[] } {
  const errors: string[] = []; // Kriteria f: Array
  
  // Kriteria d: Control structure (if)
  if (!validateNama(nama)) {
    errors.push('Nama harus minimal 3 karakter');
  }
  
  if (!validateJabatan(jabatan)) {
    errors.push('Jabatan harus minimal 2 karakter');
  }
  
  if (!validateGaji(gaji)) {
    errors.push('Gaji harus lebih dari 0');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}
