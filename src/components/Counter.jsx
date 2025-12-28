export default function Counter({ value, label }) {
    return (
      <div className="counter">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    );
  }
  