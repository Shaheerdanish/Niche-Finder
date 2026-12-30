export default function Card({ children, className = "", padding = "p-6" }) {
  return (
    <div
      className={`rounded-md border border-slate-200 bg-white ${padding} ${className}`}
    >
      {children}
    </div>
  );
}
