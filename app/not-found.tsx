export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-fairy">
      <div className="text-center">
        <h1 className="text-9xl font-display font-bold gradient-text mb-4">404</h1>
        <p className="text-2xl text-muted mb-8">Cette page n'existe pas encore...</p>
        <a
          href="/"
          className="inline-block px-8 py-4 bg-gradient-rose text-white rounded-full font-semibold hover:shadow-rose-lg transition-all"
        >
          Retour à l'Accueil
        </a>
      </div>
    </div>
  );
}
