import Link from "next/link";
// tayu673@123
export default function Navbar() {
    return (
        <nav style={{
            display:"flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "16px 40px",
            borderBottom: "1px solid var(--border)",
            background: "var(--card)"
            
        }}>
            <h2 style={{color: "var(--primary)"}}>CamConnect</h2>

            <div style={{display: "flex", gap: "20px"}}>
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/events" className="nav-link">Events</Link>
                <Link href="/create" className="nav-link">Create Events</Link>
            </div>
        </nav>

        
    )
}