import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DonateButton } from '../components/DonateButton';
import { EkadashiModal } from '../components/EkadashiModal';
import { MantraTicker } from '../components/MantraTicker';
import { PageBanner } from '../components/PageBanner';
import { SectionHeader } from '../components/SectionHeader';
import {
  EKADASHI_2027,
  formatEkadashiDate,
  formatEkadashiWeekday,
  getEkadashiGoogleCalendarUrl,
} from '../data/ekadashiData';
import {
  DAMODAR_MONTH_2027,
  EVENTS_2027,
  FESTIVAL_YEAR,
  formatEventDate,
  formatEventWeekday,
  getCountdownLabel,
  getDaysUntilEvent,
  getGoogleCalendarUrl,
  getNextUpcomingEvent,
  isCurrentlyDamodarMonth,
  isEventOnDate,
  isEventPast,
  isInDamodarMonth,
  monthHasDamodar,
  MONTH_NAMES,
  MONTH_SHORT_NAMES,
  parseLocalDate,
  toIsoDate,
  WEEKDAY_SHORT_NAMES,
} from '../data/eventsData';
import { SITE_INFO } from '../data/siteData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { EkadashiDay, FestivalEvent } from '../types';

type ViewMode = 'calendar' | 'list';
type TimelineEntry =
  | { kind: 'festival'; date: string; data: FestivalEvent }
  | { kind: 'ekadashi'; date: string; data: EkadashiDay };

function buildMonthCells(year: number, monthIndex: number): (number | null)[] {
  const firstDayOfWeek = new Date(year, monthIndex, 1).getDay();
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const cells: (number | null)[] = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push(day);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

function getEventsForMonth(events: FestivalEvent[], monthIndex: number): FestivalEvent[] {
  const monthStart = toIsoDate(FESTIVAL_YEAR, monthIndex, 1);
  const monthEnd = toIsoDate(FESTIVAL_YEAR, monthIndex, new Date(FESTIVAL_YEAR, monthIndex + 1, 0).getDate());
  return events.filter((event) => {
    const eventEnd = event.endDate ?? event.date;
    return event.date <= monthEnd && eventEnd >= monthStart;
  });
}

function getEkadashisForMonth(monthIndex: number): EkadashiDay[] {
  const monthStart = toIsoDate(FESTIVAL_YEAR, monthIndex, 1);
  const monthEnd = toIsoDate(FESTIVAL_YEAR, monthIndex, new Date(FESTIVAL_YEAR, monthIndex + 1, 0).getDate());
  return EKADASHI_2027.filter((item) => item.date >= monthStart && item.date <= monthEnd);
}

function getTimelineForMonth(monthIndex: number): TimelineEntry[] {
  const festivals: TimelineEntry[] = getEventsForMonth(EVENTS_2027, monthIndex).map((data) => ({
    kind: 'festival',
    date: data.date,
    data,
  }));
  const ekadashis: TimelineEntry[] = getEkadashisForMonth(monthIndex).map((data) => ({
    kind: 'ekadashi',
    date: data.date,
    data,
  }));
  return [...festivals, ...ekadashis].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    // Show temple festivals before Ekadashi when on the same date (e.g., Gita Jayanti + Mokshada Ekadashi)
    return a.kind === 'festival' ? -1 : 1;
  });
}

function EkadashiCard({
  ekadashi,
  highlighted,
  onSelect,
}: {
  ekadashi: EkadashiDay;
  highlighted?: boolean;
  onSelect: (item: EkadashiDay) => void;
}) {
  const start = parseLocalDate(ekadashi.date);

  return (
    <article
      className={['ekadashi-card', highlighted ? 'ekadashi-card--selected' : ''].filter(Boolean).join(' ')}
    >
      <button
        type="button"
        className="ekadashi-card__main"
        onClick={() => onSelect(ekadashi)}
        aria-label={`Read details and story of ${ekadashi.name}`}
      >
        <div className="ekadashi-card__date">
          <span className="ekadashi-card__month">{MONTH_SHORT_NAMES[start.getMonth()]}</span>
          <span className="ekadashi-card__day">{start.getDate()}</span>
          <span className="ekadashi-card__weekday">{formatEkadashiWeekday(ekadashi)}</span>
        </div>

        <div className="ekadashi-card__body">
          <div className="event-card__badges">
            <span className="event-badge event-badge--ekadashi">
              <i className="fas fa-moon" /> Ekadashi Fast
            </span>
            <span className="ekadashi-card__paksha">{ekadashi.month} • {ekadashi.paksha}</span>
          </div>

          <h3 className="ekadashi-card__title">{ekadashi.name}</h3>
          <p className="ekadashi-card__meaning">{ekadashi.meaning}</p>
          <p className="ekadashi-card__date-line">
            <i className="far fa-calendar-alt" /> {formatEkadashiDate(ekadashi)}
          </p>
          <p className="ekadashi-card__desc">{ekadashi.summary}</p>
        </div>
      </button>

      <div className="ekadashi-card__actions">
        <button
          type="button"
          className="ekadashi-card__story-btn"
          onClick={() => onSelect(ekadashi)}
        >
          <i className="fas fa-book-open" /> Read Story &amp; Details
        </button>
        <a
          href={getEkadashiGoogleCalendarUrl(ekadashi)}
          target="_blank"
          rel="noopener noreferrer"
          className="event-card__cal-btn ekadashi-card__cal-btn"
          title={`Add ${ekadashi.name} to Google Calendar`}
        >
          <i className="fas fa-calendar-plus" /> Add to Calendar
        </a>
      </div>
    </article>
  );
}

function EventCard({ event, highlighted }: { event: FestivalEvent; highlighted?: boolean }) {
  const start = parseLocalDate(event.date);
  const end = event.endDate ? parseLocalDate(event.endDate) : null;
  const past = isEventPast(event);
  const daysUntil = getDaysUntilEvent(event);

  return (
    <article
      className={[
        'event-card',
        event.highlight ? 'event-card--highlight' : '',
        past ? 'event-card--past' : '',
        highlighted ? 'event-card--selected' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="event-card__date">
        <span className="event-card__month">{MONTH_SHORT_NAMES[start.getMonth()]}</span>
        <span className="event-card__day">
          {end && end.getMonth() === start.getMonth() ? `${start.getDate()}–${end.getDate()}` : start.getDate()}
        </span>
        <span className="event-card__weekday">{formatEventWeekday(event)}</span>
      </div>

      <div className="event-card__body">
        <div className="event-card__badges">
          {event.highlight ? (
            <span className="event-badge event-badge--major-solid">
              <i className="fas fa-star" /> Grand Festival
            </span>
          ) : (
            <span className={`event-badge event-badge--${event.category}`}>
              {event.category === 'kirtan' ? 'Kirtan Fest' : 'Festival'}
            </span>
          )}
          {event.tentative && <span className="event-badge event-badge--tentative">Tentative</span>}
          {!past && daysUntil <= 30 && (
            <span className="event-badge event-badge--soon">{getCountdownLabel(daysUntil)}</span>
          )}
          {past && <span className="event-badge event-badge--past">Completed</span>}
        </div>

        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__date-line">
          <i className="far fa-calendar-alt" /> {formatEventDate(event)}
          {event.note && (
            <span className="event-card__note">
              <i className="fas fa-info-circle" /> {event.note}
            </span>
          )}
        </p>
        <p className="event-card__desc">{event.description}</p>
      </div>

      <div className="event-card__actions">
        <a
          href={getGoogleCalendarUrl(event)}
          target="_blank"
          rel="noopener noreferrer"
          className="event-card__cal-btn"
          title={`Add ${event.title} to Google Calendar`}
        >
          <i className="fas fa-calendar-plus" /> Add to Calendar
        </a>
      </div>
    </article>
  );
}

export function EventsPage() {
  useDocumentTitle('2027 Festivals & Events - ISKCON Halifax');

  const nextEvent = useMemo(() => getNextUpcomingEvent(), []);
  const showDamodarCallout = useMemo(() => isCurrentlyDamodarMonth(), []);
  const defaultMonth = nextEvent ? parseLocalDate(nextEvent.date).getMonth() : 0;

  const [viewMode, setViewMode] = useState<ViewMode>('calendar');
  const [activeMonth, setActiveMonth] = useState<number>(defaultMonth);
  const [selectedDayIso, setSelectedDayIso] = useState<string | null>(null);
  const [selectedEkadashiId, setSelectedEkadashiId] = useState<string | null>(null);

  const selectedEkadashiIndex = useMemo(
    () => (selectedEkadashiId ? EKADASHI_2027.findIndex((item) => item.id === selectedEkadashiId) : -1),
    [selectedEkadashiId]
  );
  const selectedEkadashi = selectedEkadashiIndex >= 0 ? EKADASHI_2027[selectedEkadashiIndex] : null;

  const monthCells = useMemo(() => buildMonthCells(FESTIVAL_YEAR, activeMonth), [activeMonth]);
  const monthTimeline = useMemo(() => getTimelineForMonth(activeMonth), [activeMonth]);

  const handleChangeMonth = (newMonth: number) => {
    setActiveMonth(newMonth);
    setSelectedDayIso(null);
  };

  return (
    <>
      <PageBanner title="2027 Festivals & Events" backgroundImage="/images/Rathyatra.jpeg" />
      <MantraTicker />

      {/* Next Event Spotlight Banner */}
      {nextEvent && (
        <section className="section section--cream" style={{ paddingBottom: '2.5rem' }}>
          <div className="container">
            <div className={`events-next-banner fade-in ${nextEvent.highlight ? 'events-next-banner--major' : ''}`}>
              <div>
                <span className="events-next-banner__eyebrow">
                  <i className={nextEvent.highlight ? 'fas fa-star' : 'fas fa-bell'} />{' '}
                  {nextEvent.highlight ? 'Grand Festival Ahead' : 'Next Upcoming Event'} •{' '}
                  {getCountdownLabel(getDaysUntilEvent(nextEvent))}
                </span>
                <h2 className="events-next-banner__title">{nextEvent.title}</h2>
                <p className="events-next-banner__meta">
                  <i className="far fa-calendar-alt" /> {formatEventWeekday(nextEvent)}, {formatEventDate(nextEvent)}{' '}
                  &nbsp;•&nbsp; <i className="fas fa-map-marker-alt" /> {SITE_INFO.shortAddress}
                </p>
              </div>
              <div className="events-next-banner__actions">
                <a
                  href={getGoogleCalendarUrl(nextEvent)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  <i className="fas fa-calendar-plus" /> Add to Calendar
                </a>
                <Link to="/visit-us" className="btn btn--outline-light">
                  <i className="fas fa-directions" /> Directions
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Calendar & Full Schedule Section */}
      <section className="section section--warm" id="calendar">
        <div className="container">
          <SectionHeader
            subtitle={`${FESTIVAL_YEAR} Temple Calendar`}
            title="Plan Your Year of Festivals & Kirtan"
            description="Browse our full 2027 festival calendar by month or switch to the complete schedule list. Specific event timings are announced ahead of each celebration."
          />

          {/* Controls Bar */}
          <div className="events-controls">
            <div className="events-view-toggle" role="group" aria-label="Switch calendar view">
              <button
                type="button"
                className={`events-view-btn ${viewMode === 'calendar' ? 'events-view-btn--active' : ''}`}
                onClick={() => setViewMode('calendar')}
              >
                <i className="fas fa-calendar-alt" /> Calendar
              </button>
              <button
                type="button"
                className={`events-view-btn ${viewMode === 'list' ? 'events-view-btn--active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <i className="fas fa-list" /> Full Schedule
              </button>
            </div>
          </div>

          {viewMode === 'calendar' ? (
            <>
              {/* Month Jump Pills */}
              <div className="month-pills" role="tablist" aria-label="Select month in 2027">
                {MONTH_SHORT_NAMES.map((label, idx) => {
                  const itemsInMonth = getEventsForMonth(EVENTS_2027, idx);
                  const ekadashisInMonth = getEkadashisForMonth(idx);
                  const count = itemsInMonth.length + ekadashisInMonth.length;
                  const hasMajor = itemsInMonth.some((event) => event.highlight);
                  const isDamodar = monthHasDamodar(idx);
                  return (
                    <button
                      key={label}
                      type="button"
                      role="tab"
                      aria-selected={activeMonth === idx}
                      className={`month-pill ${activeMonth === idx ? 'month-pill--active' : ''} ${
                        count === 0 ? 'month-pill--empty' : ''
                      } ${hasMajor ? 'month-pill--major' : ''} ${isDamodar ? 'month-pill--damodar' : ''}`}
                      onClick={() => handleChangeMonth(idx)}
                      title={`${MONTH_NAMES[idx]}: ${itemsInMonth.length} festival/kirtan, ${ekadashisInMonth.length} Ekadashi${
                        isDamodar ? ' • Includes Damodar Month' : ''
                      }`}
                    >
                      {hasMajor && <i className="fas fa-star month-pill__star" aria-hidden="true" />}
                      {isDamodar && <i className="fas fa-fire-flame-simple month-pill__lamp" aria-hidden="true" />}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {showDamodarCallout && monthHasDamodar(activeMonth) && (
                <div className="damodar-callout">
                  <div className="damodar-callout__icon" aria-hidden="true">
                    <i className="fas fa-fire-flame-simple" />
                  </div>
                  <div className="damodar-callout__content">
                    <span className="damodar-callout__eyebrow">
                      {DAMODAR_MONTH_2027.subtitle} • Oct 15 – Nov 14, 2027
                    </span>
                    <h3 className="damodar-callout__title">{DAMODAR_MONTH_2027.title}</h3>
                    <p className="damodar-callout__desc">{DAMODAR_MONTH_2027.description}</p>
                    <p className="damodar-callout__note">
                      <i className="fas fa-info-circle" /> {DAMODAR_MONTH_2027.note}
                    </p>
                  </div>
                </div>
              )}

              <div className="calendar-layout">
                {/* Month Calendar Grid */}
                <div className="calendar-panel">
                  <div className="calendar-panel__header">
                    <button
                      type="button"
                      className="calendar-nav-btn"
                      onClick={() => handleChangeMonth(Math.max(0, activeMonth - 1))}
                      disabled={activeMonth === 0}
                      aria-label="Previous month"
                    >
                      <i className="fas fa-chevron-left" />
                    </button>
                    <h3 className="calendar-panel__title">
                      {MONTH_NAMES[activeMonth]} {FESTIVAL_YEAR}
                    </h3>
                    <button
                      type="button"
                      className="calendar-nav-btn"
                      onClick={() => handleChangeMonth(Math.min(11, activeMonth + 1))}
                      disabled={activeMonth === 11}
                      aria-label="Next month"
                    >
                      <i className="fas fa-chevron-right" />
                    </button>
                  </div>

                  <div className="calendar-grid__weekdays" aria-hidden="true">
                    {WEEKDAY_SHORT_NAMES.map((day) => (
                      <div key={day} className="calendar-grid__weekday">
                        {day}
                      </div>
                    ))}
                  </div>

                  <div className="calendar-grid">
                    {monthCells.map((day, idx) => {
                      if (day === null) {
                        return <div key={`empty-${idx}`} className="calendar-cell calendar-cell--empty" />;
                      }

                      const iso = toIsoDate(FESTIVAL_YEAR, activeMonth, day);
                      const dayEvents = EVENTS_2027.filter((event) => isEventOnDate(event, iso));
                      const dayEkadashis = EKADASHI_2027.filter((item) => item.date === iso);
                      const hasEvents = dayEvents.length > 0;
                      const hasEkadashi = dayEkadashis.length > 0;
                      const isInteractive = hasEvents || hasEkadashi;
                      const hasMajorEvent = dayEvents.some((event) => event.highlight);
                      const inDamodar = isInDamodarMonth(iso);
                      const isDamodarBoundary =
                        iso === DAMODAR_MONTH_2027.startDate || iso === DAMODAR_MONTH_2027.endDate;
                      const isSelected = selectedDayIso === iso;
                      const isNextEventDay = nextEvent ? isEventOnDate(nextEvent, iso) : false;

                      return (
                        <div
                          key={iso}
                          role={isInteractive ? 'button' : undefined}
                          tabIndex={isInteractive ? 0 : undefined}
                          className={[
                            'calendar-cell',
                            inDamodar ? 'calendar-cell--damodar' : '',
                            hasEkadashi && !hasEvents ? 'calendar-cell--ekadashi' : '',
                            hasEvents ? 'calendar-cell--has-event' : '',
                            hasMajorEvent ? 'calendar-cell--major' : '',
                            isSelected ? 'calendar-cell--selected' : '',
                            isNextEventDay ? 'calendar-cell--next' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          onClick={() => {
                            if (!isInteractive) return;
                            if (hasEkadashi && !hasEvents) {
                              setSelectedEkadashiId(dayEkadashis[0].id);
                            } else {
                              setSelectedDayIso((prev) => (prev === iso ? null : iso));
                            }
                          }}
                          onKeyDown={(e) => {
                            if (!isInteractive) return;
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              if (hasEkadashi && !hasEvents) {
                                setSelectedEkadashiId(dayEkadashis[0].id);
                              } else {
                                setSelectedDayIso((prev) => (prev === iso ? null : iso));
                              }
                            }
                          }}
                          aria-label={
                            [
                              `${MONTH_NAMES[activeMonth]} ${day}, ${FESTIVAL_YEAR}`,
                              inDamodar ? 'Damodar Month' : '',
                              hasEvents ? dayEvents.map((e) => e.title).join(', ') : '',
                              hasEkadashi ? `${dayEkadashis.map((e) => e.name).join(', ')} (click for story)` : '',
                            ]
                              .filter(Boolean)
                              .join(': ')
                          }
                        >
                          <span className="calendar-cell__day-row">
                            <span className="calendar-cell__day">{day}</span>
                            <span className="calendar-cell__icons" aria-hidden="true">
                              {hasEkadashi && (
                                <i
                                  className="fas fa-moon calendar-cell__moon"
                                  title="Ekadashi Fast — Click for story"
                                />
                              )}
                              {inDamodar && (
                                <i
                                  className="fas fa-fire-flame-simple calendar-cell__lamp"
                                  title="Damodar Month — Lamp Offering"
                                />
                              )}
                              {hasMajorEvent && <i className="fas fa-star calendar-cell__star" />}
                            </span>
                          </span>
                          {isDamodarBoundary && !isInteractive && (
                            <span className="calendar-damodar-tag">
                              {iso === DAMODAR_MONTH_2027.startDate ? 'Damodar Starts' : 'Damodar Ends'}
                            </span>
                          )}
                          {isInteractive && (
                            <>
                              <div className="calendar-cell__chips">
                                {dayEvents.map((event) => (
                                  <span
                                    key={event.id}
                                    className={`calendar-chip ${
                                      event.highlight
                                        ? 'calendar-chip--major'
                                        : `calendar-chip--${event.category}`
                                    }`}
                                    title={event.title}
                                  >
                                    {event.highlight ? `★ ${event.title}` : event.title}
                                  </span>
                                ))}
                                {dayEkadashis.map((ekadashi) => (
                                  <button
                                    key={ekadashi.id}
                                    type="button"
                                    className="calendar-chip calendar-chip--ekadashi"
                                    title={`${ekadashi.name} — Click to read meaning & story`}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedEkadashiId(ekadashi.id);
                                    }}
                                  >
                                    ☾ {ekadashi.name.replace(' Ekadashi', '')}
                                  </button>
                                ))}
                              </div>
                              <div className="calendar-cell__dots" aria-hidden="true">
                                {dayEvents.map((event) => (
                                  <span
                                    key={event.id}
                                    className={`calendar-dot ${
                                      event.highlight
                                        ? 'calendar-dot--major'
                                        : `calendar-dot--${event.category}`
                                    }`}
                                  />
                                ))}
                                {dayEkadashis.map((ekadashi) => (
                                  <span key={ekadashi.id} className="calendar-dot calendar-dot--ekadashi" />
                                ))}
                              </div>
                            </>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Active Month Events Sidebar */}
                <div className="calendar-sidebar">
                  <div className="calendar-sidebar__header">
                    <h3>{MONTH_NAMES[activeMonth]} Schedule</h3>
                    {selectedDayIso && (
                      <button
                        type="button"
                        className="calendar-sidebar__clear"
                        onClick={() => setSelectedDayIso(null)}
                      >
                        Show full month
                      </button>
                    )}
                  </div>

                  {monthTimeline.length === 0 ? (
                    <div className="events-empty">
                      <i className="far fa-calendar" />
                      <p>No matching events scheduled for {MONTH_NAMES[activeMonth]} {FESTIVAL_YEAR}.</p>
                    </div>
                  ) : (
                    <div className="events-list">
                      {monthTimeline
                        .filter((entry) => {
                          if (!selectedDayIso) return true;
                          return entry.kind === 'festival'
                            ? isEventOnDate(entry.data, selectedDayIso)
                            : entry.data.date === selectedDayIso;
                        })
                        .map((entry) =>
                          entry.kind === 'festival' ? (
                            <EventCard
                              key={entry.data.id}
                              event={entry.data}
                              highlighted={selectedDayIso ? isEventOnDate(entry.data, selectedDayIso) : false}
                            />
                          ) : (
                            <EkadashiCard
                              key={entry.data.id}
                              ekadashi={entry.data}
                              highlighted={selectedDayIso === entry.data.date}
                              onSelect={(item) => setSelectedEkadashiId(item.id)}
                            />
                          )
                        )}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="full-schedule">
              {MONTH_NAMES.map((monthName, monthIndex) => {
                const items = getTimelineForMonth(monthIndex);
                if (items.length === 0) return null;

                return (
                  <div key={monthName} className="schedule-month">
                    <div className="schedule-month__header">
                      <h3>
                        {monthName} {FESTIVAL_YEAR}
                      </h3>
                    </div>
                    {showDamodarCallout && monthHasDamodar(monthIndex) && (
                      <div className="damodar-callout damodar-callout--compact">
                        <div className="damodar-callout__icon" aria-hidden="true">
                          <i className="fas fa-fire-flame-simple" />
                        </div>
                        <div className="damodar-callout__content">
                          <span className="damodar-callout__eyebrow">
                            {monthIndex === 9
                              ? 'Begins Oct 15 • Continues through Nov 14, 2027'
                              : 'Continues from Oct 15 • Concludes Nov 14, 2027'}
                          </span>
                          <h4 className="damodar-callout__title">{DAMODAR_MONTH_2027.title}</h4>
                          <p className="damodar-callout__desc">{DAMODAR_MONTH_2027.description}</p>
                        </div>
                      </div>
                    )}
                    <div className="events-list">
                      {items.map((entry) =>
                        entry.kind === 'festival' ? (
                          <EventCard key={`${monthName}-${entry.data.id}`} event={entry.data} />
                        ) : (
                          <EkadashiCard
                            key={`${monthName}-${entry.data.id}`}
                            ekadashi={entry.data}
                            onSelect={(item) => setSelectedEkadashiId(item.id)}
                          />
                        )
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <p className="events-disclaimer">
            <i className="fas fa-info-circle" /> Dates marked <strong>Tentative</strong> may shift closer to the
            festival. Ekadashi fasting dates follow the Gaudiya Vaishnava calendar — please confirm exact local
            Halifax <em>Parana</em> (break-fast) times via GCal or our temple. Follow our{' '}
            <a href={SITE_INFO.social.facebook} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>{' '}
            and{' '}
            <a href={SITE_INFO.social.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>{' '}
            pages for timings and updates.
          </p>
        </div>
      </section>

      {/* Weekly Schedule Pointer */}
      <section className="section section--white">
        <div className="container text-center">
          <SectionHeader
            subtitle="Every Week"
            title="Regular Temple Darshan & Programs"
            description={`In addition to our annual festivals, our doors are open every week at ${SITE_INFO.address}.`}
          />
          <Link to="/visit-us" className="btn btn--maroon btn--large">
            <i className="fas fa-clock" /> View Weekly Darshan Schedule
          </Link>
        </div>
      </section>

      {/* Sponsor CTA */}
      <section className="section section--saffron text-center">
        <div className="container fade-in">
          <h2 style={{ color: 'var(--maroon-deep)', marginBottom: '1rem' }}>Sponsor a Festival or Feast</h2>
          <p
            style={{
              color: 'var(--brown-text)',
              maxWidth: '640px',
              margin: '0 auto 2rem',
              fontSize: '1.1rem',
              fontWeight: 500,
            }}
          >
            Help bring our 2027 festivals, kirtans, and free prasadam feasts to life for families across Halifax and
            the Maritimes.
          </p>
          <DonateButton className="btn btn--maroon btn--large">
            <i className="fas fa-heart" /> Donate Now
          </DonateButton>
        </div>
      </section>
      {selectedEkadashi && (
        <EkadashiModal
          ekadashi={selectedEkadashi}
          onClose={() => setSelectedEkadashiId(null)}
          onPrevious={
            selectedEkadashiIndex > 0
              ? () => setSelectedEkadashiId(EKADASHI_2027[selectedEkadashiIndex - 1].id)
              : undefined
          }
          onNext={
            selectedEkadashiIndex >= 0 && selectedEkadashiIndex < EKADASHI_2027.length - 1
              ? () => setSelectedEkadashiId(EKADASHI_2027[selectedEkadashiIndex + 1].id)
              : undefined
          }
        />
      )}
    </>
  );
}
