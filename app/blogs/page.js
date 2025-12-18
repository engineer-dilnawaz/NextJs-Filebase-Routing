import Link from "next/link";

export default function Blogs() {
  return (
    <>
      <h1>Blogs</h1>
      <ol>
        <li>
          <Link href="/blogs/nextjs">NextJS</Link>
        </li>
        <li>
          <Link href="/blogs/coding">Coding</Link>
        </li>
        <li>
          <Link href="/blogs/programming">Programming</Link>
        </li>
      </ol>
    </>
  );
}
