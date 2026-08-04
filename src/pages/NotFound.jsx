import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="flex min-h-[72vh] items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-10">
      <div className="max-w-2xl rounded-[32px] border border-white/10 bg-white/5 p-10 shadow-[0_30px_120px_rgba(8,15,40,0.45)]">
        <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Page not found</h1>
        <p className="mt-6 text-base leading-8 text-slate-300">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Use the navigation above to return to the portfolio.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
