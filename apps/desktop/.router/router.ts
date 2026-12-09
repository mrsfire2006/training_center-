import { createRouter } from 'sv-router';
import authHooks from '../src/renderer/src/routes/auth/hooks';
import AuthLoginIndex from '../src/renderer/src/routes/auth/login/index.svelte';
import AuthRegisterIndex from '../src/renderer/src/routes/auth/register/index.svelte';
import DashboardBookingsIndex from '../src/renderer/src/routes/dashboard/bookings/index.svelte';
import DashboardCoursesIndex from '../src/renderer/src/routes/dashboard/courses/index.svelte';
import dashboardHooks from '../src/renderer/src/routes/dashboard/hooks';
import DashboardIndex from '../src/renderer/src/routes/dashboard/index.svelte';
import DashboardLayout from '../src/renderer/src/routes/dashboard/layout.svelte';
import DashboardReportsIndex from '../src/renderer/src/routes/dashboard/reports/index.svelte';
import DashboardStudentsIndex from '../src/renderer/src/routes/dashboard/students/index.svelte';
import DashboardTeachersIndex from '../src/renderer/src/routes/dashboard/teachers/index.svelte';
import Index from '../src/renderer/src/routes/index.svelte';
import Layout from '../src/renderer/src/routes/layout.svelte';

export const routes = {
  '/auth': {
    'hooks': authHooks,
    '/login': {
      '/': AuthLoginIndex
    },
    '/register': {
      '/': AuthRegisterIndex
    }
  },
  '/dashboard': {
    '/bookings': {
      '/': DashboardBookingsIndex
    },
    '/courses': {
      '/': DashboardCoursesIndex
    },
    'hooks': dashboardHooks,
    '/': DashboardIndex,
    'layout': DashboardLayout,
    '/reports': {
      '/': DashboardReportsIndex
    },
    '/students': {
      '/': DashboardStudentsIndex
    },
    '/teachers': {
      '/': DashboardTeachersIndex
    }
  },
  '/': Index,
  'layout': Layout
};
export type Routes = typeof routes;
export const { p, navigate, isActive, preload, resolveMeta, route } = createRouter(routes, { base: '#' });
