interface EventCardProps {
    title: string;
    description: string;
    date: string;
    location: string;
}

export default function EventCard({title, description, date, location}: EventCardProps) {
    return(
        <div className="event-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <span>{date}.{location}</span>
        </div>
    )
}