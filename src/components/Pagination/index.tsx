import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getPageRange(current: number, total: number): (number | '…')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | '…')[] = [1];

  if (current > 3) pages.push('…');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('…');
  pages.push(total);

  return pages;
}

const btnBase =
  'inline-flex items-center justify-center w-10 h-10 rounded-[10px] text-[0.9rem] font-medium font-display border-[1.5px] transition-all duration-150 cursor-pointer';

const inactiveBtn =
  'border-black/10 bg-white text-[#1a2b3d] hover:bg-[#f1f5f9] hover:border-black/20';

const navBtn =
  'border-black/10 bg-white text-[#64748b] hover:bg-[#f1f5f9] hover:border-black/20 disabled:opacity-40 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-[#94a3b8]';

const activeBtn =
  'border-[#1882FF] bg-[#1882FF] text-white font-bold shadow-[0_2px_8px_rgba(24,130,255,0.35)]';

export function Pagination({ currentPage, totalPages, onPageChange }: Props) {
  const pages = getPageRange(currentPage, totalPages);

  return (
    <div className="flex items-center justify-center gap-4 mt-12 flex-wrap">
      <nav aria-label="Pagination" className="flex items-center gap-1.5 flex-wrap justify-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className={`${btnBase} ${navBtn}`}
        >
          <ChevronLeft size={16} />
        </button>

        {pages.map((p, i) =>
          p === '…' ? (
            <span
              key={`ellipsis-${i}`}
              className="inline-flex items-center justify-center w-10 h-10 text-[0.9rem] text-[#64748b] select-none tracking-wider"
            >…</span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              aria-current={p === currentPage ? 'page' : undefined}
              className={`${btnBase} ${p === currentPage ? activeBtn : inactiveBtn}`}
            >
              {p}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className={`${btnBase} ${navBtn}`}
        >
          <ChevronRight size={16} />
        </button>
      </nav>
    </div>
  );
}
