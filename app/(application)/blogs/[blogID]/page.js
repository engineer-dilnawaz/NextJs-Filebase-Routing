import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { blogID } = await params;
  return {
    title: `Blog ID ${blogID}`,
  };
}

export default async function BlogID({ params }) {
  const { blogID } = await params;

  if (!/^\d+$/.test(blogID)) {
    notFound();
  }

  return (
    <>
      <h1>Blog ID: {blogID}</h1>
      <Link href={`/blogs/${blogID}/comments`}>Comments</Link>
    </>
  );
}
