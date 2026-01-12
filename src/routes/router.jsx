import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import PrivateRoute from './PrivateRoute';

import Home from '../pages/Home';
import AllContests from '../pages/AllContests';
import ContestDetails from '../pages/ContestDetails';
import Payment from '../pages/Payment';
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import Leaderboard from '../pages/Leaderboard';
import About from '../pages/About';
import Contact from '../pages/Contact';
import FAQ from '../pages/FAQ';
import TermsAndConditions from '../pages/TermsAndConditions';
import NotFound from '../pages/NotFound';
import DashboardOverview from '../pages/Dashboard/Overview';

import MyParticipatedContests from '../pages/Dashboard/MyParticipatedContests';
import MyWinningContests from '../pages/Dashboard/MyWinningContests';
import MyProfile from '../pages/Dashboard/MyProfile';

import AddContest from '../pages/Dashboard/AddContest';
import MyCreatedContests from '../pages/Dashboard/MyCreatedContests';
import SubmittedTasks from '../pages/Dashboard/SubmittedTasks';
import EditContest from '../pages/Dashboard/EditContest';

import ManageUsers from '../pages/Dashboard/ManageUsers';
import ManageContests from '../pages/Dashboard/ManageContests';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/all-contests',
        element: <AllContests />
      },
      {
        path: '/contest/:id',
        element: <ContestDetails />
      },
      {
        path: '/payment/:id',
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        )
      },
      {
        path: '/leaderboard',
        element: <Leaderboard />
      },
      {
        path: '/about',
        element: <About />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path: '/faq',
        element: <FAQ />
      },
      {
        path: '/terms-and-conditions',
        element: <TermsAndConditions />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/register',
        element: <Register />
      }
    ]
  },
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardOverview />
      },
      {
        path: 'user/participated',
        element: (
          <PrivateRoute allowedRoles={['user', 'creator', 'admin']}>
            <MyParticipatedContests />
          </PrivateRoute>
        )
      },
      {
        path: 'user/winning',
        element: (
          <PrivateRoute allowedRoles={['user', 'creator', 'admin']}>
            <MyWinningContests />
          </PrivateRoute>
        )
      },
      {
        path: 'user/profile',
        element: (
          <PrivateRoute allowedRoles={['user', 'creator', 'admin']}>
            <MyProfile />
          </PrivateRoute>
        )
      },
      {
        path: 'creator/add-contest',
        element: (
          <PrivateRoute allowedRoles={['creator', 'admin']}>
            <AddContest />
          </PrivateRoute>
        )
      },
      {
        path: 'creator/my-contests',
        element: (
          <PrivateRoute allowedRoles={['creator', 'admin']}>
            <MyCreatedContests />
          </PrivateRoute>
        )
      },
      {
        path: 'creator/submissions',
        element: (
          <PrivateRoute allowedRoles={['creator', 'admin']}>
            <SubmittedTasks />
          </PrivateRoute>
        )
      },
      {
        path: 'creator/submissions/:contestId',
        element: (
          <PrivateRoute allowedRoles={['creator', 'admin']}>
            <SubmittedTasks />
          </PrivateRoute>
        )
      },
      {
        path: 'creator/edit-contest/:id',
        element: (
          <PrivateRoute allowedRoles={['creator', 'admin']}>
            <EditContest />
          </PrivateRoute>
        )
      },
      {
        path: 'admin/users',
        element: (
          <PrivateRoute allowedRoles={['admin']}>
            <ManageUsers />
          </PrivateRoute>
        )
      },
      {
        path: 'admin/contests',
        element: (
          <PrivateRoute allowedRoles={['admin']}>
            <ManageContests />
          </PrivateRoute>
        )
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
]);

export default router;
