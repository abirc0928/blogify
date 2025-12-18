import { Open_Sans, Roboto } from 'next/font/google'
import "./globals.css";
import Header from '@/components/Header';

const openSans = Open_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
})

const roboto = Roboto({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
  weight: ['100', '300', '400', '500', '700', '900'],
})

export const metadata = {
  title: "Blogify",
  description: "Build a blog site",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={roboto.className}
      >
        <Header></Header>
        {children}
      </body>
    </html>
  );
}
