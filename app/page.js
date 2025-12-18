import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Techinical Agency Website</h1>
      <ol>
        <li>
          <Link href="/blogs">Blogs</Link>
        </li>
        <li>
          <Link href="/about">About</Link>
        </li>
        <li>
          <Link href="/services">Services</Link>
        </li>
      </ol>
    </>
  );
}
