export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <p className="text-6xl font-display font-bold grad-text mb-4">404</p>
      <p className="text-ink-secondary text-lg mb-6">Page not found</p>
      <a href="/" className="btn-primary">← Back to Dashboard</a>
    </div>
  );
}
