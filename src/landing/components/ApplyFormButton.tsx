import React from 'react';
import { FileText } from 'lucide-react';

interface ApplyFormButtonProps {
  label?: string;
  variant?: 'default' | 'compact';
  className?: string;
}

/**
 * Kopīga poga ritināšanai līdz mērķlapas iebūvētajai pieteikuma formai (`#pieteikuma-forma`).
 */
export default function ApplyFormButton({
  label = 'Nosūtīt pieteikumu',
  variant = 'default',
  className = '',
}: ApplyFormButtonProps) {
  const sizeClasses =
    variant === 'compact'
      ? 'px-4 py-2.5 text-xs sm:text-sm rounded-xl gap-2'
      : 'px-5 py-3 sm:py-3.5 text-sm rounded-xl gap-2';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('pieteikuma-forma');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <a
      href="#pieteikuma-forma"
      onClick={handleClick}
      className={`jp-landing-secondary-btn inline-flex w-full sm:w-auto items-center justify-center font-semibold sm:whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] ${sizeClasses} ${className}`}
    >
      <FileText className="h-4 w-4 text-[#DFBE78] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
