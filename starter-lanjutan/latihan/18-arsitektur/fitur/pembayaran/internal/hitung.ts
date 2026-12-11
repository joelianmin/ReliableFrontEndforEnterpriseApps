// INTERNAL fitur pembayaran: boleh berubah kapan saja tanpa pemberitahuan ke tim lain.
export function kurangiRupiah(a: string, b: string): bigint {
  return BigInt(a) - BigInt(b);
}

export function formatRupiah(n: bigint): string {
  return `Rp ${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}
