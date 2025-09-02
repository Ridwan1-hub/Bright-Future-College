import React, { useState } from "react";
import "./Events.css";
import debate from "../assets/debate.jpeg"
import Grad from "../assets/graduation-ceremony.jpeg"
import cultural from "../assets/cultural-day.jpeg"
import Sportts from "../assets/annual-sports.jpeg"
import sciences from "../assets/Science-fair.jpeg"
import Charity from "../assets/Charity.jpg"


const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState(null);

  // const handleReadMore = (event) => {
  //   setSelectedEvent(event);
  // };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  const eventsData = {
    upcoming: [
      {
        title: "Science Fair 2025",
        date: "Sept 15, 2025",
        description: "Join us for an exciting showcase of student innovations.",
        details: "This year’s Science Fair will feature projects in robotics, AI, and renewable energy. Parents and community members are welcome!",
        image: sciences,
      },
      {
        title: "Annual Sports Day",
        date: "Oct 3, 2025",
        description: "A fun-filled day with athletics, games, and competitions.",
        details: "Students will compete in track, football, volleyball, and more. Prizes for winners and performances by the school band.",
        image: Sportts,
      },
      {
        title: "Cultural Day",
        date: "Nov 20, 2025",
        description: "Celebrating diversity with music, dance, and traditions.",
        details: "Cultural displays, traditional food, and performances highlighting the rich diversity of our student body.",
        image: cultural,
      },
    ],
    past: [
      {
        title: "Graduation Ceremony 2024",
        date: "July 25, 2024",
        description: "Honoring our graduates with awards and recognition.",
        details: "The ceremony included keynote speeches, awards, and a farewell dinner for students and parents.",
        image: Grad,
      },
      {
        title: "Debate Competition",
        date: "May 18, 2024",
        description: "Students debated contemporary issues with passion and skill.",
        details: "Final debate between Grade 11 and 12 students was the highlight. Judges praised the high level of research.",
        image: debate,
      },
      {
        title: "Charity Drive",
        date: "Feb 10, 2024",
        description: "Giving back to the community through donations and service.",
        details: "Funds and items collected were donated to local orphanages and health centers.",
        image: Charity,
      },
    ],
  };

  return (
    <div className="events-page">
      <div className="events-hero">
        <h1>Our School Events</h1>
        <p>Stay updated with our upcoming events and relive memories from past ones.</p>
      </div>

      {/* Upcoming Events */}
      <div className="events-section">
        <h2>Upcoming Events</h2>
        <div className="events-list">
          {eventsData.upcoming.map((event, index) => (
            <div className="event-card" key={index}>
              <img src={event.image} alt={event.title} />
              <div className="event-content">
                <h3>{event.title}</h3>
                <p className="date">{event.date}</p>
                <p>{event.description}</p>
                {/* <button
                  className="read-more-btn"
                  onClick={() => handleReadMore(event)}
                >
                  Read More
                </button> */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Events */}
      <div className="events-section">
        <h2>Past Events</h2>
        <div className="events-list">
          {eventsData.past.map((event, index) => (
            <div className="event-card" key={index}>
              <img src={event.image} alt={event.title} />
              <div className="event-content">
                <h3>{event.title}</h3>
                <p className="date">{event.date}</p>
                <p>{event.description}</p>
                {/* { <button
                  className="read-more-btn"
                  onClick={() => handleReadMore(event)}
                >
                  Read More
                </button> } */}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedEvent && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <img src={selectedEvent.image} alt={selectedEvent.title} />
            <h2>{selectedEvent.title}</h2>
            <p className="date">{selectedEvent.date}</p>
            <p>{selectedEvent.details}</p>
            <button className="close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
