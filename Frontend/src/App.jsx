import React from "react";
import Navbar from "./components/components_lite/Navbar";
import Login from "./components/authentication/Login";
import Register from "./components/authentication/Register";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/components_lite/Home";
import PrivacyPolicy from "./components/components_lite/PrivacyPolicy.jsx";
import TermsofService from "./components/components_lite/TermsofService.jsx";
import Jobs from "./components/components_lite/Jobs.jsx";
import Browse from "./components/components_lite/Browse.jsx";
import Profile from "./components/components_lite/Profile.jsx";
import Description from "./components/components_lite/Description.jsx";
import Companies from "./components/admincomponent/Companies";
import CompanyCreate from "./components/admincomponent/CompanyCreate";
import CompanySetup from "./components/admincomponent/CompanySetup";
import AdminJobs from "./components/admincomponent/AdminJobs.jsx";
import PostJob from "./components/admincomponent/PostJob";
import Applicants from "./components/admincomponent/Applicants";
import ProtectedRoute from "./components/admincomponent/ProtectedRoute";
import Creator from "./components/creator/Creator.jsx";
import HRDashboard from "./components/admincomponent/HRDashboard";
import MentalHealthReport from "./components/admincomponent/MentalHealthReport";
import OnboardingDashboard from "./components/admincomponent/OnboardingDashboard";
import CreateAnnouncement from "./components/admincomponent/CreateAnnouncement";

const EmployeeStats = React.lazy(() => import('./components/admincomponent/EmployeeStats'));

import StudentDashboard from "./components/student/StudentDashboard";
import StudentProtectedRoute from "./components/student/StudentProtectedRoute";

const appRouter = createBrowserRouter([
  { path: "/", element: <Home /> },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/description/:id",
    element: <Description />,
  },
  {
    path: "/Profile",
    element: <Profile />,
  },
  {
    path: "/student/dashboard",
    element: (
      <StudentProtectedRoute>
        <StudentDashboard />
      </StudentProtectedRoute>
    ),
  },
  {
    path: "/PrivacyPolicy",
    element: <PrivacyPolicy />,
  },
  {
    path: "/TermsofService",
    element: <TermsofService />,
  },
  {
    path: "/Jobs",
    element: <Jobs />,
  },
  {
    path: "/Home",
    element: <Home />,
  },
  {
    path: "/Browse",
    element: <Browse />,
  },
  {
    path: "/Creator",
    element: <Creator />
  },

  // /admin
  {
    path: "/admin/companies",
    element: (
      <ProtectedRoute>
        <Companies />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/companies/create",
    element: (
      <ProtectedRoute>
        <CompanyCreate />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/companies/:id",
    element: (
      <ProtectedRoute>
        <CompanySetup />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/jobs",
    element: (
      <ProtectedRoute>
        {" "}
        <AdminJobs />
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/jobs/create",
    element: (
      <ProtectedRoute>
        {" "}
        <PostJob />{" "}
      </ProtectedRoute>
    ),
  },
  {
    path: "/admin/jobs/:id/applicants",
    element: (
      <ProtectedRoute>
        <Applicants />
      </ProtectedRoute>
    ),
  },
  {
    path: "/hr/dashboard",
    element: (
      <ProtectedRoute>
        <HRDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/hr/mental-health",
    element: (
      <ProtectedRoute>
        <MentalHealthReport />
      </ProtectedRoute>
    ),
  },
  {
    path: "/hr/onboarding",
    element: (
      <ProtectedRoute>
        <OnboardingDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: "/hr/stats",
    element: (
      <ProtectedRoute>
        <React.Suspense fallback={<>Loading...</>}>
          <EmployeeStats />
        </React.Suspense>
      </ProtectedRoute>
    ),
  },
  {
    path: "/hr/create-announcement",
    element: (
      <ProtectedRoute>
        <CreateAnnouncement />
      </ProtectedRoute>
    ),
  },
]);

function App() {
  return (
    <div>
      <RouterProvider router={appRouter}></RouterProvider>
    </div>
  );
}

export default App;
