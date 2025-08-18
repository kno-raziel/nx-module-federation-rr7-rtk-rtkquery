import { createTheme, ThemeProvider } from '@mui/material';
import { createBrowserRouter, RouteObject, RouterProvider } from 'react-router';
import RemoteModuleErrorBoundary from './components/RemoteModuleErrorBoundary';
import RouteErrorBoundary from './components/RouteErrorBoundary';
import SuspenseWithSkeleton from './components/SuspenseWithSkeleton';
import LayoutDrawerAppBar from './layouts/LayoutDrawerAppBar';

const routes: RouteObject[] = [
  {
    path: '*',
    element: <p>not found</p>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: '/login/*',
    element: (
      <SuspenseWithSkeleton>
        <span role="img" aria-label="construction">
          🚧
        </span>
      </SuspenseWithSkeleton>
    ),
    errorElement: <RemoteModuleErrorBoundary />,
  },
  {
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        element: <LayoutDrawerAppBar />,
        children: [
          {
            index: true,
            element: (
              <SuspenseWithSkeleton>
                <span role="img" aria-label="construction">
                  🚧
                </span>
              </SuspenseWithSkeleton>
            ),
          },

          {
            path: '/payments/*',
            element: (
              <SuspenseWithSkeleton>
                <span role="img" aria-label="construction">
                  🚧
                </span>{' '}
                Payments{' '}
                <span role="img" aria-label="construction">
                  🚧
                </span>
              </SuspenseWithSkeleton>
            ),
          },
          {
            path: '/reports/*',
            element: (
              <SuspenseWithSkeleton>
                <span role="img" aria-label="construction">
                  🚧
                </span>{' '}
                Reports{' '}
                <span role="img" aria-label="construction">
                  🚧
                </span>
              </SuspenseWithSkeleton>
            ),
          },
          {
            path: '/support/*',
            element: (
              <SuspenseWithSkeleton>
                <span role="img" aria-label="construction">
                  🚧
                </span>{' '}
                Support{' '}
                <span role="img" aria-label="construction">
                  🚧
                </span>
              </SuspenseWithSkeleton>
            ),
          },
          {
            path: '*',
            element: <p>not found</p>,
          },
        ],
      },
    ],
  },
];

const router = createBrowserRouter(routes, {});

export function App() {
  return (
    <ThemeProvider theme={createTheme()}>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;
