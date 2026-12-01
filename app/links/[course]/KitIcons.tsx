export const FolderIcon = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 64 52" aria-hidden>
    <path d="M3 9a5 5 0 0 1 5-5h15.5a5 5 0 0 1 3.6 1.5L31 9.5h25a5 5 0 0 1 5 5V44a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#3f9be8" />
    <path d="M3 17a4 4 0 0 1 4-4h50a4 4 0 0 1 4 4v27a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z" fill="#74bdf7" />
  </svg>
);

export function DocumentIcon({ extension, className }: { extension: string; className: string }) {
  const lines = extension === 'md' || extension === 'txt';
  return (
    <svg className={className} viewBox="0 0 48 60" aria-hidden>
      <path d="M6 2h25l13 13v41a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#fff" stroke="#cfccc8" strokeWidth="1.5" />
      <path d="M31 2v11a2 2 0 0 0 2 2h11" fill="#f4f2ef" stroke="#cfccc8" strokeWidth="1.5" />
      {lines ? (
        <path d="M12 26h24M12 32h24M12 38h24M12 44h16" stroke="#dcd9d5" strokeWidth="2" />
      ) : (
        <text x="24" y="44" textAnchor="middle" fontSize="10" fontWeight="700" fill="#8f8780">
          {extension.toUpperCase().slice(0, 4)}
        </text>
      )}
    </svg>
  );
}
