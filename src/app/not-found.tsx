import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[50vh] flex-col items-center justify-center py-32 text-center">
      <h1 className="label label-wide">Nothing here</h1>
      <p className="copy mt-6 max-w-[34ch]">
        The piece or page you are looking for has been moved, or was never made.
      </p>
      <Link href="/" className="label link-underline mt-10">
        Return
      </Link>
    </div>
  );
}
