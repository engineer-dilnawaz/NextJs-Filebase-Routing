import Link from "next/link";

export default async function Comments({ params }) {
  const { blogID } = await params;
  return (
    <>
      <h1>Comments</h1>
      <ol>
        <li>
          <Link href={`/blogs/${blogID}/comments/1`}>Comment 1</Link>
        </li>
        <li>
          <Link href={`/blogs/${blogID}/comments/2`}>Comment 2</Link>
        </li>
        <li>
          <Link href={`/blogs/${blogID}/comments/3`}>Comment 3</Link>
        </li>
      </ol>
    </>
  );
}
