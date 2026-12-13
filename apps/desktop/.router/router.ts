import { createRouter } from 'sv-router';
import authHooks from '../src/renderer/src/routes/auth/hooks';
import AuthLoginIndex from '../src/renderer/src/routes/auth/login/index.svelte';
import AuthRegisterIndex from '../src/renderer/src/routes/auth/register/index.svelte';
import DashboardComponentsDataTable from '../src/renderer/src/routes/dashboard/_components/DataTable.svelte';
import DashboardComponentsFormLayout from '../src/renderer/src/routes/dashboard/_components/FormLayout.svelte';
import DashboardComponentsPageLayout from '../src/renderer/src/routes/dashboard/_components/PageLayout.svelte';
import DashboardBookingsIndex from '../src/renderer/src/routes/dashboard/bookings/index.svelte';
import DashboardCoursesIndex from '../src/renderer/src/routes/dashboard/courses/index.svelte';
import dashboardHooks from '../src/renderer/src/routes/dashboard/hooks';
import DashboardIndex from '../src/renderer/src/routes/dashboard/index.svelte';
import DashboardLayout from '../src/renderer/src/routes/dashboard/layout.svelte';
import DashboardReportsIndex from '../src/renderer/src/routes/dashboard/reports/index.svelte';
import DashboardStudentsComponentsCreateStudentForm from '../src/renderer/src/routes/dashboard/students/_components/CreateStudentForm.svelte';
import DashboardStudentsComponentsEditStudentForm from '../src/renderer/src/routes/dashboard/students/_components/EditStudentForm.svelte';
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
    '/DataTable': {
      '/': DashboardComponentsDataTable
    },
    '/FormLayout': {
      '/': DashboardComponentsFormLayout
    },
    '/PageLayout': {
      '/': DashboardComponentsPageLayout
    },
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
      '/CreateStudentForm': {
        '/': DashboardStudentsComponentsCreateStudentForm
      },
      '/EditStudentForm': {
        '/': DashboardStudentsComponentsEditStudentForm
      },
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
