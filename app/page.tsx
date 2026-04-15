// import EventCard from "../components/EventCard"
// import { Event } from "../types/Event"

import EventCard from "./components/EventCard"

// export default function Home() {

//   const events: Event[] = [
//     {
//       id: "1",
//       title: "React Conference",
//       date: "June 20",
//       location: "Douala",
//       description: "Join us for the biggest React conference of the year!"
//     },
//     {
//       id: "2",
//       title: "Cybersecurity Meetup",
//       date: "July 5",
//       location: "Buea",
//       description: "A meetup for security enthusiasts."
//     },
//     {
//       id: "3",
//       title: "AI Summit",
//       date: "August 10",
//       location: "Yaounde",
//       description: "Discuss the future of artificial intelligence."
//     }
//   ]

//   return (
//     <main style={{padding: "60px"}}>

//       <h1 style={{
//         fontSize:"48px",
//         fontWeight:"bold"
//       }}>
//         Discover Tech Events
//       </h1>

//       <p style={{
//         marginTop:"10px",
//         color:"var(--text-muted)"
//       }}>
//         Connect with developers, attend events and share knowledge.
//       </p>

//       <div style={{
//         marginTop:"40px",
//         display:"flex",
//         gap:"20px"
//       }}>

//         {events.map(event => (
//           <EventCard key={event.id} event={event} />
//         ))}

//       </div>

//     </main>
//   )
// }






export default function Home() {
  return (
    <main style={{padding: "40px"}}>
      <section style={{marginBottom: "40px"}}>
      <h1 style={{fontSize: "36px"}}>Discover Events Across Cameroon</h1>
      <p style={{color: "var(--muted)", marginTop: "10px"}}>Find conferences, meetups, workshops and community programs.</p>
      </section>

      <section style={{
        padding: "60px 40px"
      }}>
        <h2 style={{textAlign: "center", marginBottom: "40px"}}>Browse by category</h2>

        <div>
          <div className="category-card">Tech</div>
          <div className="category-card"> Medicine</div>
          <div className="category-card">Business</div>
          <div className="category-card">Education</div>
          <div className="category-card">Community</div>
        </div>

      </section>

      <section style={{padding: "60px 40px"}}>
        <h2 style={{textAlign:"center", marginBottom: "40px"}}>Upcoming Events</h2>

        <div className="events-grid">
            <EventCard
            title="Tech Meetup Buea"
            description="Networking for developers and tech founders."
            date="April 20"
            location="Buea"
            />

            <EventCard
            title="Medical Research Conference"
            description="Exploring new discoveries in medicine."
            date="May 3"
            location="Douala"
            />
            <EventCard
            title="Startup Pitch Night"
            description="Founders pitching innovative startups."
            date="May 15"
            location="Yaounde"
            />
            </div>
      </section>

      <section
      style={{padding: "80px 40px", textAlign: "center", background: "var(--primary)", color:"var(--card)", borderRadius: "10px", marginTop: "60px"}}>
        <h2 style={{fontSize: "32px", marginBottom: "20px"}}>Want to Host Your Own Event? </h2>
        <p style={{fontSize: "18px", marginBottom: "30px"}}>Share your event with the community and reach people who care.</p>
        <button type="submit" className="primary-btn">Create Event</button>
      </section>
      
    </main>
  )
}