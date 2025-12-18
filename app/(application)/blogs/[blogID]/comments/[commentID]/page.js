import Link from "next/link";

export default async function CommentID({ params }) {
  const { commentID, blogID } = await params;
  return (
    <>
      <h2>Blog ID: {blogID}</h2>
      <p>
        Comment ID: <i>{commentID}</i>
      </p>
      <Link href={`/blogs/${blogID}/comments`}>Back to Comments</Link>
    </>
  );
}
