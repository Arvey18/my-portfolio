import { Outlet } from 'react-router-dom';

// components
import NavigationBar from '@/components/navigation-bar';
import Footer from '@/components/footer';

/** Layout for the home page: main navigation, the page content, then the footer. */
const MainLayout = () => {
  return (
    <>
      <NavigationBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
