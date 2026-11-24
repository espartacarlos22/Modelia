import { lazy, Suspense, ReactElement, PropsWithChildren } from 'react';
import { Outlet, RouteObject, createBrowserRouter } from 'react-router-dom';

import PageLoader from '../components/loading/PageLoader';
import Splash from '../components/loading/Splash';
import { rootPaths } from './paths';
import paths from './paths';

const App = lazy<() => ReactElement>(() => import('../App'));

const MainLayout = lazy<({ children }: PropsWithChildren) => ReactElement>(
  () => import('../layouts/main-layout'),
);
const AuthLayout = lazy<({ children }: PropsWithChildren) => ReactElement>(
  () => import('../layouts/auth-layout'),
);

const Inicio  = lazy<() => ReactElement>(() => import('../pages/Inicio/Inicio'));
const Operation = lazy<() => ReactElement>(() => import('../pages/Operation/Operation'));
const Login = lazy<() => ReactElement>(() => import('../pages/authentication/Login'));
const SignUp = lazy<() => ReactElement>(() => import('../pages/authentication/SignUp'));
const ErrorPage = lazy<() => ReactElement>(() => import('../pages/error/ErrorPage'));

const routes: RouteObject[] = [
  {
    element: (
      <Suspense fallback={<Splash />}>
        <App />
      </Suspense>
    ),
    children: [
      {
        path: paths.home,
        element: (
          <MainLayout>
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </MainLayout>
        ),
        children: [
          {
            index: true,
            element: <Inicio />,
          },
        ],
      },
      {
        path: rootPaths.arbitrajeRoot,
        element: (
          <MainLayout>
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </MainLayout>
        ),
        children: [
          {
            path: paths.operation,
            element: <Operation />
          },
        ],
      },
      {
        path: rootPaths.authRoot,
        element: (
          <AuthLayout>
            <Suspense fallback={<PageLoader />}>
              <Outlet />
            </Suspense>
          </AuthLayout>
        ),
        children: [
          {
            path: paths.login,
            element: <Login />,
          },
          {
            path: paths.signup,
            element: <SignUp />,
          }          
        ],
      },
    ],
  },
  {
    path: '*',
    element: <ErrorPage />,
  },
];

const options: { basename: string } = {
  basename: '/cryptoarb',
};

const router = createBrowserRouter(routes, options);

export default router;
