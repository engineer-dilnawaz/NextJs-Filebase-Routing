export const metadata = {
  title: {
    default: "Technical Agency",
    template: "%s | Technical Agency",
  },
  description: "Technical Agency Description",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
