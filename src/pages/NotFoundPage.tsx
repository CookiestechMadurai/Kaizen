import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-screen items-center justify-center px-4 pt-28">
      <div className="max-w-xl text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-5xl font-bold text-navy">Page not found</h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="button-premium mt-8 border-primary bg-primary text-white"
        >
          Return Home
        </Link>
      </div>
    </section>
  );
}
