export const metadata = {
  title: "Learn Guitar Chords & Strumming Patterns - Beginner to Pro",
  description: "Master guitar chords and strumming patterns with our beginner-friendly tutorials, detailed charts, and step-by-step lessons. Start your musical journey today!"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0, fontFamily: 'Inter' }}>{children}</body>
    </html>
  );
}