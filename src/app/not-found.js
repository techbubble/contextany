import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-5">
      <h1 className="h4">Not found</h1>
      <p className="text-secondary">That page does not exist or was removed.</p>
      <Link href="/" className="btn btn-primary">Back to the library</Link>
    </div>
  );
}
