'use client';

export function PanelRingkas({ jumlahDokumen }: { jumlahDokumen: number }) {
  const ringkas = window.innerWidth < 768;
  return (
    <aside style={{ background: '#f4f6f8', padding: 12, borderRadius: 8 }}>
      {ringkas ? `${jumlahDokumen} dok.` : `${jumlahDokumen} dokumen terlampir`}
    </aside>
  );
}
