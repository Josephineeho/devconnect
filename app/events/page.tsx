import EventCard from "../components/EventCard";

export default function EventsPage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "40px" }}>
        All Events
      </h1>

      <div className="events-grid">
        <EventCard
          title="Tech Meetup Buea"
          description="Networking for developers and tech founders"
          date="April 20"
          location="Buea"
        />
        <EventCard
          title="Medical Research Conference"
          description="Exploring new discoveries in medicine"
          date="May 3"
          location="Douala"
        />
        <EventCard
          title="Startup Pitch Night"
          description="Founders pitching innovative startups"
          date="May 15"
          location="Yaoundé"
        />
        <EventCard
          title="Community Gathering"
          description="Local community events for everyone"
          date="May 20"
          location="Bamenda"
        />
      </div>
    </main>
  );
}