export default function MarketingLayout({ children }) {
  return (
    <>
      <header style={{ backgroundColor: "orange" }}>Marketing Header</header>
      {children}
      <footer style={{ backgroundColor: "green" }}>Marketing Footer</footer>
    </>
  );
}
