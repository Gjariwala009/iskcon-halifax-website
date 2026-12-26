import { Link } from 'react-router-dom';
import {
  DAMODAR_MONTH_2027,
  formatEventDate,
  formatEventWeekday,
  getCountdownLabel,
  getDaysUntilEvent,
  getGoogleCalendarUrl,
  getUpcomingEvents,
  isCurrentlyDamodarMonth,
  MONTH_SHORT_NAMES,
  parseLocalDate,
} from '../data/eventsData';
import { SITE_INFO } from '../data/siteData';

export function UpcomingEventSpotlight() {
  const upcoming = getUpcomingEvents(3);
  const nextEvent = upcoming[0];
  const followingEvents = upcoming.slice(1);

  if (!nextEvent) {
    return (
      <section className="section section--maroon event-spotlight-section">
        <div className="container text-center">
          <p className="section-header__subtitle" style={{ color: 'var(--saffron-light)' }}>
            Festivals &amp; Gatherings
          </p>
          <h2 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Join Us Every Saturday</h2>
          <p style={{ color: 'var(--sand)', maxWidth: '640px', margin: '0 auto 1.75rem' }}>
            Explore our festival calendar and visit us at {SITE_INFO.shortAddress} for weekly Saturday Feasts, kirtan,
            and Bhagavad-Gita classes.
          </p>
          <Link to="/events" className="btn btn--primary">
            <i className="fas fa-calendar-alt" /> View Festival Calendar
          </Link>
        </div>
      </section>
    );
  }

  const nextStart = parseLocalDate(nextEvent.date);
  const nextEnd = nextEvent.endDate ? parseLocalDate(nextEvent.endDate) : null;
  const daysUntil = getDaysUntilEvent(nextEvent);
  const countdownText = getCountdownLabel(daysUntil);
  const showDamodarCallout = isCurrentlyDamodarMonth();

  return (
    <section className="section section--maroon event-spotlight-section" aria-label="Next upcoming festival">
      <div className="container">
        {showDamodarCallout && (
          <div className="damodar-callout damodar-callout--dark">
            <div className="damodar-callout__icon" aria-hidden="true">
              <i className="fas fa-fire-flame-simple" />
            </div>
            <div className="damodar-callout__content">
              <span className="damodar-callout__eyebrow">Auspicious Month • Oct 15 – Nov 14, 2027</span>
              <h3 className="damodar-callout__title">{DAMODAR_MONTH_2027.title}</h3>
              <p className="damodar-callout__desc">{DAMODAR_MONTH_2027.description}</p>
            </div>
            <Link to="/events" className="btn btn--primary">
              <i className="fas fa-calendar-alt" /> View Calendar
            </Link>
          </div>
        )}
        <div className={`event-spotlight ${nextEvent.highlight ? 'event-spotlight--major' : ''}`}>
          <div className="event-spotlight__date-card" aria-hidden="true">
            <span className="event-spotlight__month">{MONTH_SHORT_NAMES[nextStart.getMonth()]}</span>
            <span className="event-spotlight__day">
              {nextEnd && nextEnd.getMonth() === nextStart.getMonth()
                ? `${nextStart.getDate()}–${nextEnd.getDate()}`
                : nextStart.getDate()}
            </span>
            <span className="event-spotlight__year">{nextStart.getFullYear()}</span>
          </div>

          <div className="event-spotlight__body">
            <div className="event-spotlight__meta">
              <span className="event-badge event-badge--countdown">
                <i className="fas fa-clock" /> {countdownText}
              </span>
              {nextEvent.highlight ? (
                <span className="event-badge event-badge--major-solid">
                  <i className="fas fa-star" /> Grand Annual Festival
                </span>
              ) : (
                <span className={`event-badge event-badge--${nextEvent.category}`}>
                  {nextEvent.category === 'kirtan' ? 'Kirtan Fest' : 'Upcoming Festival'}
                </span>
              )}
              {nextEvent.tentative && <span className="event-badge event-badge--tentative">Tentative</span>}
            </div>

            <h2 className="event-spotlight__title">{nextEvent.title}</h2>
            <p className="event-spotlight__when">
              <i className="far fa-calendar-alt" /> {formatEventWeekday(nextEvent)}, {formatEventDate(nextEvent)}
              <span className="event-spotlight__sep">•</span>
              <i className="fas fa-map-marker-alt" /> {SITE_INFO.shortAddress}
            </p>
            <p className="event-spotlight__desc">{nextEvent.description}</p>
            {nextEvent.note && (
              <p className="event-spotlight__note">
                <i className="fas fa-info-circle" /> {nextEvent.note}
              </p>
            )}

            <div className="event-spotlight__actions">
              <Link to="/events" className="btn btn--primary">
                <i className="fas fa-calendar-alt" /> View Full 2027 Calendar
              </Link>
              <a
                href={getGoogleCalendarUrl(nextEvent)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-light"
              >
                <i className="fas fa-calendar-plus" /> Add to Calendar
              </a>
            </div>
          </div>

          {followingEvents.length > 0 && (
            <div className="event-spotlight__next-list">
              <p className="event-spotlight__next-heading">Coming Up After</p>
              {followingEvents.map((event) => {
                const start = parseLocalDate(event.date);
                return (
                  <Link
                    key={event.id}
                    to="/events"
                    className={`event-spotlight__mini ${event.highlight ? 'event-spotlight__mini--major' : ''}`}
                  >
                    <div className="event-spotlight__mini-date">
                      <span>{MONTH_SHORT_NAMES[start.getMonth()]}</span>
                      <strong>{start.getDate()}</strong>
                    </div>
                    <div className="event-spotlight__mini-info">
                      <span className="event-spotlight__mini-title">
                        {event.highlight && <i className="fas fa-star event-mini-star" aria-hidden="true" />}
                        {event.title}
                      </span>
                      <span className="event-spotlight__mini-sub">
                        {formatEventWeekday(event)} • {event.category === 'kirtan' ? 'Kirtan' : 'Festival'}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
