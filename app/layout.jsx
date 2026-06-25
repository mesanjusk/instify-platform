import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import './globals.css';

export const metadata = {
  title: 'PrintMart — India\'s #1 Printing & Customization Marketplace',
  description: 'Find verified printing suppliers for business cards, banners, brochures, and more.',
  manifest: '/manifest.json',
  themeColor: '#16a34a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
          <div className="flex flex-col min-h-screen overflow-x-hidden w-full">
            <Navbar />
            <main className="flex-grow w-full">{children}</main>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
