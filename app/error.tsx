'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-fairy">
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-display font-bold gradient-text mb-4">Oups !</h1>
        <p className="text-xl text-muted mb-8">
          Quelque chose s'est mal passé... Mais ne vous inquiétez pas, la magie revient bientôt !
        </p>
        <button
          onClick={reset}
          className="inline-block px-8 py-4 bg-gradient-rose text-white rounded-full font-semibold hover:shadow-rose-lg transition-all"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
