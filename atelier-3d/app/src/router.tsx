import { createBrowserRouter, Outlet } from 'react-router-dom';
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider';
import HomeRoute from '@/routes/home';
import HeroBlankRoute from '@/routes/hero-blank';
import MaterialStudyRoute from '@/routes/material-study';
import ScrollDemoRoute from '@/routes/scroll-demo';

function RootLayout() {
  return (
    <SmoothScrollProvider>
      <Outlet />
    </SmoothScrollProvider>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomeRoute /> },
      { path: '/hero-blank', element: <HeroBlankRoute /> },
      { path: '/material-study', element: <MaterialStudyRoute /> },
      { path: '/scroll-demo', element: <ScrollDemoRoute /> },
    ],
  },
]);
