import Link from "next/link";

export async function generateMetadata({ params }) {
  const { blogID } = await params;
  return {
    title: `Blog ID ${blogID}`,
  };
}

export default async function BlogID({ params }) {
  const { blogID } = await params;
  return (
    <>
      <h1>Blog ID: {blogID}</h1>
      <Link href={`/blogs/${blogID}/comments`}>Comments</Link>
    </>
  );
}
