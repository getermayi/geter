export function SuccessCheck({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex flex-col items-center py-8 text-center" role="status">
      <svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
        <circle className="draw" pathLength={1} cx="36" cy="36" r="33" fill="none" stroke="var(--success)" strokeWidth="3" />
        <path
          className="draw"
          pathLength={1}
          style={{ animationDelay: "0.45s", animationDuration: "0.4s" }}
          d="M23 37 l9 9 l17 -19"
          fill="none"
          stroke="var(--success)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <p className="text-h3 mt-5">{title}</p>
      <p className="mt-2 max-w-sm text-muted">{message}</p>
    </div>
  );
}
