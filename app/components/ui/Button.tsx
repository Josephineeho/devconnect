type ButtonProps = {
    label: string;
}

export default function Button({label}: ButtonProps) {
    return (
        <button
        style={{
            backgroundColor: "var(--color-primary)",
            color: "white",
            padding: "10px 18px",
            borderRadius: "8px",
            fontWeight: "600"
        }}>{label}</button>
    )
}