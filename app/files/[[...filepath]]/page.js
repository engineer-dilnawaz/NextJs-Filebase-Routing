export const metadata = {
  title: "Files",
};

export default async function FilePage({ params }) {
  const { filepath } = await params;
  return (
    <>
      <h1>File Page</h1>
      <p>File path: /{filepath?.join("/")}</p>
    </>
  );
}
