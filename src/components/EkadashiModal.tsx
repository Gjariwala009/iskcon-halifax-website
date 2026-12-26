import { useEffect } from 'react';
import {
  formatEkadashiDate,
  formatEkadashiWeekday,
  getEkadashiGoogleCalendarUrl,
} from '../data/ekadashiData';
import type { EkadashiDay } from '../types';

interface EkadashiModalProps {
  ekadashi: EkadashiDay;
  onClose: () => void;
  onPrevious?: () => void;
  onNext?: () => void;
}

export function EkadashiModal({ ekadashi, onClose, onPrevious, onNext }: EkadashiModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="ekadashi-modal__backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ekadashi-modal-title"
      onClick={onClose}
    >
      <div className="ekadashi-modal__dialog" onClick={(event) => event.stopPropagation()}>
        <div className="ekadashi-modal__header">
          <div>
            <div className="ekadashi-modal__badges">
              <span className="event-badge event-badge--ekadashi-solid">
                <i className="fas fa-moon" /> Ekadashi Fast
              </span>
              <span className="ekadashi-modal__tithi">
                {ekadashi.month} Masa • {ekadashi.paksha}
              </span>
            </div>
            <h2 id="ekadashi-modal-title" className="ekadashi-modal__title">
              {ekadashi.name}
            </h2>
            {ekadashi.alternateName && (
              <p className="ekadashi-modal__alt">Also known as: {ekadashi.alternateName}</p>
            )}
            <p className="ekadashi-modal__date">
              <i className="far fa-calendar-alt" /> {formatEkadashiWeekday(ekadashi)}, {formatEkadashiDate(ekadashi)}
            </p>
          </div>

          <button
            type="button"
            className="ekadashi-modal__close"
            onClick={onClose}
            aria-label="Close Ekadashi details"
          >
            <i className="fas fa-times" />
          </button>
        </div>

        <div className="ekadashi-modal__body">
          <div className="ekadashi-modal__meaning">
            <span className="ekadashi-modal__label">Meaning</span>
            <p className="ekadashi-modal__meaning-text">{ekadashi.meaning}</p>
            <p className="ekadashi-modal__summary">{ekadashi.summary}</p>
          </div>

          <section className="ekadashi-modal__section">
            <h3 className="ekadashi-modal__section-title">
              <i className="fas fa-book-open" /> Story: {ekadashi.storyTitle}
            </h3>
            {ekadashi.story.map((paragraph, idx) => (
              <p key={idx} className="ekadashi-modal__paragraph">
                {paragraph}
              </p>
            ))}
            <p className="ekadashi-modal__source">
              <i className="fas fa-scroll" /> Traditional source: <em>{ekadashi.puranaSource}</em>
            </p>
          </section>

          <section className="ekadashi-modal__section">
            <h3 className="ekadashi-modal__section-title">
              <i className="fas fa-om" /> Spiritual Significance
            </h3>
            <p className="ekadashi-modal__paragraph">{ekadashi.spiritualSignificance}</p>
          </section>

          <section className="ekadashi-modal__section ekadashi-modal__tips">
            <h3 className="ekadashi-modal__section-title">
              <i className="fas fa-leaf" /> Observance Guide
            </h3>
            <ul>
              {ekadashi.observanceTips.map((tip) => (
                <li key={tip}>
                  <i className="fas fa-check-circle" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="ekadashi-modal__footer">
          <div className="ekadashi-modal__nav">
            <button
              type="button"
              className="ekadashi-modal__nav-btn"
              onClick={onPrevious}
              disabled={!onPrevious}
            >
              <i className="fas fa-chevron-left" /> Previous
            </button>
            <button
              type="button"
              className="ekadashi-modal__nav-btn"
              onClick={onNext}
              disabled={!onNext}
            >
              Next <i className="fas fa-chevron-right" />
            </button>
          </div>

          <a
            href={getEkadashiGoogleCalendarUrl(ekadashi)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ekadashi"
          >
            <i className="fas fa-calendar-plus" /> Add to Calendar
          </a>
        </div>
      </div>
    </div>
  );
}
