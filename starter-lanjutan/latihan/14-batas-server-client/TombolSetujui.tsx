export function TombolSetujui({ disetujui, onSetujui }: { disetujui: boolean; onSetujui: () => void }) {
  return (
    <button type="button" onClick={onSetujui} disabled={disetujui}>
      {disetujui ? 'Disetujui ✓' : 'Setujui klaim'}
    </button>
  );
}
