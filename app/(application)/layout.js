export default function ApplicationLayout({ children }) {
  return (
    <>
      <header style={{ backgroundColor: "green" }}>Application Header</header>
      {children}
      <footer style={{ backgroundColor: "pink" }}>Application Footer</footer>
    </>
  );
}
