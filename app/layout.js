import "./globals.css";

export const metadata = {
  title: "Student Grade Calculator",
  description: "A simple student grade calculator built with Next.js and JavaScript."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}