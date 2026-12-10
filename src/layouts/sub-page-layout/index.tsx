import { Outlet } from 'react-router-dom';

// components
import SubPageNavigationBar from '@/components/sub-page-navigation-bar';
import Footer from '@/components/footer';

/** Layout for sub-pages such as /contact: breadcrumb navigation, the page, then the footer. */
const SubPageLayout = () => {
  return (
    <>
      <SubPageNavigationBar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default SubPageLayout;
