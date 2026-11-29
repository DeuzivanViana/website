import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-5 py-24">
      <p className="font-mono text-[15px] text-mut">
        ~/<b className="font-medium text-ink">404</b>
      </p>
      <h1 className="text-[clamp(36px,6vw,56px)] leading-[1.05] font-semibold tracking-[-0.035em]">
        This page does not exist.
      </h1>
      <p className="text-mut">It may have moved, or the link may be wrong.</p>
      <Link href="/" className="btn btn-primary">
        Back home
      </Link>
    </main>
  );
}
