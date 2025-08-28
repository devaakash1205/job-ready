import './globals.css';

export const metadata = {
  title: 'HiStudy - Your Gateway to a Career in Digital Marketing',
  description: 'Live classes, real-world projects, and placement support to help you launch your career in digital marketing.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
