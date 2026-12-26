import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { ZEFFY_DONATION_URL } from '../data/siteData';

const ZEFFY_IFRAME_ID = 'zeffy-iframe';
const ALLOWED_ORIGINS = new Set(['https://www.zeffy.com', 'https://app.simplyk.io']);

interface DonationModalContextValue {
  openDonationModal: () => void;
  closeDonationModal: () => void;
}

const DonationModalContext = createContext<DonationModalContextValue | null>(null);

function buildCacheBustedUrl(baseUrl: string): string {
  const url = new URL(baseUrl);
  url.searchParams.set('cachebust', String(Date.now()));
  return url.toString();
}

export function DonationModalProvider({ children }: { children: ReactNode }) {
  const [iframeSrc, setIframeSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const openDonationModal = useCallback(() => {
    setIsLoaded(false);
    setIframeSrc(buildCacheBustedUrl(ZEFFY_DONATION_URL));
  }, []);

  const closeDonationModal = useCallback(() => {
    setIframeSrc(null);
    setIsLoaded(false);
  }, []);

  const isOpen = iframeSrc !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDonationModal();
      }
    };

    const handleMessage = (event: MessageEvent) => {
      if (
        event.isTrusted &&
        ALLOWED_ORIGINS.has(event.origin) &&
        event.data?.id === ZEFFY_IFRAME_ID &&
        event.data?.close
      ) {
        closeDonationModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('message', handleMessage);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('message', handleMessage);
    };
  }, [isOpen, closeDonationModal]);

  const handleIframeLoad = () => {
    setIsLoaded(true);
    iframeRef.current?.contentWindow?.postMessage(
      { id: ZEFFY_IFRAME_ID, open: true },
      'https://www.zeffy.com'
    );
  };

  return (
    <DonationModalContext.Provider value={{ openDonationModal, closeDonationModal }}>
      {children}

      {isOpen && (
        <div
          className="zeffy-modal__backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Donation Form"
          onClick={closeDonationModal}
        >
          <div className="zeffy-modal__dialog" onClick={(event) => event.stopPropagation()}>
            {!isLoaded && (
              <>
                <button
                  type="button"
                  className="zeffy-modal__close"
                  onClick={closeDonationModal}
                  aria-label="Close donation form"
                >
                  <i className="fas fa-times" />
                </button>
                <div className="zeffy-modal__loading" aria-live="polite">
                  <i className="fas fa-spinner fa-spin" />
                  <span>Loading secure donation form...</span>
                </div>
              </>
            )}

            <iframe
              ref={iframeRef}
              title="Form powered and secured by Zeffy"
              src={iframeSrc}
              allow="payment"
              className="zeffy-modal__iframe"
              onLoad={handleIframeLoad}
            />
          </div>
        </div>
      )}
    </DonationModalContext.Provider>
  );
}

export function useDonationModal(): DonationModalContextValue {
  const context = useContext(DonationModalContext);
  if (!context) {
    throw new Error('useDonationModal must be used within a DonationModalProvider');
  }
  return context;
}
