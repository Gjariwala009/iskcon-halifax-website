import type { CSSProperties, ReactNode } from 'react';
import { useDonationModal } from '../context/DonationModalContext';

interface DonateButtonProps {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function DonateButton({ className = 'btn btn--maroon', style, children }: DonateButtonProps) {
  const { openDonationModal } = useDonationModal();

  return (
    <button
      type="button"
      className={className}
      style={{ cursor: 'pointer', ...style }}
      onClick={openDonationModal}
    >
      {children}
    </button>
  );
}
