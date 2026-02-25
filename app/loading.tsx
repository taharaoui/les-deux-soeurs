export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-fairy">
      <div className="text-center">
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full border-4 border-accent-3/30"></div>
          <div className="absolute inset-0 rounded-full border-4 border-accent border-t-transparent animate-spin"></div>
        </div>
        <p className="text-xl font-display text-muted">Chargement de la magie...</p>
      </div>
    </div>
  );
}
