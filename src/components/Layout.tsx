import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ScrollToHash from './ScrollToHash';
import BackToTop from './BackToTop';

export default function Layout() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <ScrollToHash />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
