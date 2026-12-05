import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <p className="kicker">404</p>
      <h1 className="mt-3 text-5xl sm:text-6xl">This page scored a 1 out of 5.</h1>
      <p className="mx-auto mt-4 max-w-md text-mut">It does not exist. The rest of the site does.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Back home
      </Link>
    </section>
  );
}
