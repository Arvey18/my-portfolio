import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import useThemeStore from '@/stores/theme';
import { Switch } from '@/components/ui/switch';
import Sun from '@/assets/svg/sun.svg?react';
import Moon from '@/assets/svg/moon.svg?react';
import { motion } from 'motion/react';

/**
 * Navigation bar for sub-pages (such as /contact): a breadcrumb back to Home
 * plus the theme switch. The <html> theme class is applied in `App`.
 */
const SubPageNavigationBar = () => {
  const location = useLocation();
  const changeTheme = useThemeStore((state) => state.changeTheme);

  // Read the theme once for the switch's starting position (no re-render on toggle).
  const [defaultChecked] = useState(
    () => useThemeStore.getState().style === 'dark'
  );

  const changeThemeMode = (value: boolean) => {
    changeTheme(value ? 'dark' : 'light');
  };

  // The last part of the path, e.g. "/contact" -> "contact".
  const currentPage = location.pathname.split('/').filter(Boolean).pop() ?? '';

  return (
    <motion.nav
      initial={{ top: '-100%', opacity: 0 }}
      animate={{ top: '0rem', opacity: 1 }}
      className="relative z-10 flex h-[80px] w-full flex-row items-center border-b border-solid border-border bg-background px-4"
    >
      <div className="relative mx-auto flex w-full max-w-full items-center gap-8 xl:max-w-screen-xl 2xl:max-w-screen-2xl">
        <div className="flex-1">
          <Breadcrumb>
            <BreadcrumbList className="text-lg">
              <BreadcrumbItem>
                {/* Router link: goes Home without reloading the whole site. */}
                <BreadcrumbLink asChild className="hover:text-primary">
                  <Link to="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage className="font-medium capitalize">
                  {currentPage}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
        <div className="flex items-center">
          <Switch
            defaultChecked={defaultChecked}
            onValueChanged={changeThemeMode}
            primaryIcon={<Sun />}
            secondaryIcon={<Moon />}
          />
        </div>
      </div>
    </motion.nav>
  );
};

export default SubPageNavigationBar;
