import { useState } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SuccessState from "../components/SuccessState";
import { events } from "../data/events";
import { breadcrumbFor, findPage } from "../data/routes";

export default function BookingExperiencePage() {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const [selectedEvent, setSelectedEvent] = useState(events[0].id);
  const [selectedDate, setSelectedDate] = useState("2026-09-18");
  const [selectedTime, setSelectedTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const selected = events.find((event) => event.id === selectedEvent);

  if (pathname === "/events/schedule") return <><PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} /><section className="section"><div className="container schedule-list">{events.map((event) => <article key={event.id}><time>{event.date}</time><div><span className="tag">{event.format}</span><h3>{event.title}</h3><p>{event.location}</p></div><Button to={`/events/event-details?id=${event.id}`} variant="secondary">Details</Button></article>)}</div></section></>;

  return (
    <>
      <PageHero {...page} breadcrumbs={breadcrumbFor(pathname)} />
      <section className="section section--tint"><div className="container booking-shell">
        {confirmed ? <div className="registration-card"><SuccessState title="Time reserved" message={`Your mock booking for ${selected.title} is set for ${selectedDate} at ${selectedTime}.`} /><Button onClick={() => setConfirmed(false)} variant="secondary">Change booking</Button></div> : <>
          <div><span className="eyebrow">Step 1</span><h2>Select an event</h2><div className="booking-options">{events.map((event) => <button type="button" className={selectedEvent === event.id ? "is-selected" : ""} key={event.id} onClick={() => setSelectedEvent(event.id)}><strong>{event.title}</strong><span>{event.format}</span></button>)}</div></div>
          <div><span className="eyebrow">Step 2</span><h2>Choose a date and time</h2><input className="date-input" type="date" value={selectedDate} onChange={(event) => setSelectedDate(event.target.value)} /><div className="time-grid">{["09:00", "11:30", "14:00", "16:30"].map((time) => <button type="button" className={selectedTime === time ? "is-selected" : ""} key={time} onClick={() => setSelectedTime(time)}>{time}</button>)}</div><Button disabled={!selectedTime} onClick={() => setConfirmed(true)}>Confirm time</Button></div>
        </>}
      </div></section>
    </>
  );
}
