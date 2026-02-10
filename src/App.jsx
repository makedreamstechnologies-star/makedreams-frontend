import "./App.css";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import AppLayout from './components/layout/AppLayout'
import ErrorPage from './components/ErrorPage/ErrorPage';
import Home from './components/Home/HomeType/Home';
import Loader from "./components/Loader/Loader";
import Loader2 from "./components/Loader/Loader2";
import BreadcrumLoader from "./components/Loader/BreadcrumLoader";

function App() {

  // Lazy-loaded pages
  const Folio = lazy(() => import("./components/Portfolio/Folio"));
  const FolioSingle = lazy(() => import("./components/Portfolio/FolioSingle"));
  const BlogGrid = lazy(() => import("./components/Blog/BlogGrid"));
  const BlogSingle = lazy(() => import("./components/Blog/BlogSingle"));
  const Member = lazy(() => import("./components/About/Member"));
  const CaseStudy = lazy(() => import("./components/CaseStudy/CaseStudy"));
  const CSSingle = lazy(() => import("./components/CaseStudy/CSSingle"));
  const Event = lazy(() => import("./components/About/Event/Event"));
  const EventSingle = lazy(() => import("./components/About/Event/EventSingle"));
  const Careers = lazy(() => import("./components/Careers/Careers"));
  const About = lazy(() => import("./components/About/About"));
  const Contact = lazy(() => import("./components/Contact/Contact"));

  const Admin = lazy(() => import("./components/Admin/Admin"));
  const AdminJobDetails = lazy(() => import("./components/Admin/AdminJob/AdminJobDetails"));
  const AdminPortfolioDetails = lazy(() => import("./components/Admin/AdminPortfolio/AdminPortfolioDetails"));
  const AdminCSDetails = lazy(() => import("./components/Admin/AdminCaseStudy/AdminCSDetails"));
  const AdminBlogDetails = lazy(() => import("./components/Admin/AdminBlog/AdminBlogDetails"));
  const AdminReviewDetails = lazy(() => import("./components/Admin/AdminReview/AdminReviewDetails"));
  const AdminMemberDetails = lazy(() => import("./components/Admin/AdminMember/AdminMemberDetails"));
  const AdminContactDetails = lazy(() => import("./components/Admin/AdminContactDetails"));
  const AdminEventsDetails = lazy(() => import("./components/Admin/AdminEvents/AdminEventsDetails"));
  const AdminFunFactsDetails = lazy(() => import("./components/Admin/AdminFunFacts/AdminFunFactsDetails"));
  const AdminRegister = lazy(() => import("./components/Admin/AdminAuth/AdminRegister"));
  const AdminLogin = lazy(() => import("./components/Admin/AdminAuth/AdminLogin"));
  const ProtectedRoutes = lazy(() => import("./utils/ProtectedRoutes"));
  const AdminForgotPassword = lazy(() => import("./components/Admin/AdminAuth/AdminForgotPassword"));
  const AdminResetPassword = lazy(() => import("./components/Admin/AdminAuth/AdminResetPassword"));
  const AdminErrorPage = lazy(() => import("./components/Admin/AdminErrorPage"));

  // For Scrolling to the top
  useEffect(() => {
    window.history.scrollRestoration = 'manual';
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout/>,
      errorElement: <ErrorPage/>,
      children:[
        {
          index: true,
          element: <Home/>,
        },
        {
          path: "portfolio",
          children:[
            {
              index: true,
              element: <Suspense fallback={<BreadcrumLoader/>}><Folio/></Suspense>,
            },
            {
              path: ":id",
              element: <Suspense fallback={<BreadcrumLoader/>}><FolioSingle/></Suspense>,
            },
          ]
        },
        {
          path: "blogs",
          children:[
            {
              index: true,
              element: <Suspense fallback={<BreadcrumLoader/>}><BlogGrid/></Suspense>,
            },
            {
              path: ":id",
              element: <Suspense fallback={<BreadcrumLoader/>}><BlogSingle/></Suspense>,
            }
          ]
        },
        {
          path: "team",
          element: <Suspense fallback={<BreadcrumLoader/>}><Member/></Suspense>,
        },
        {
          path: "case-studies",
          children:[
            {
              index: true,
              element: <Suspense fallback={<BreadcrumLoader/>}><CaseStudy/></Suspense>,
            },
            {
              path: ":id",
              element: <Suspense fallback={<BreadcrumLoader/>}><CSSingle/></Suspense>,
            },
          ]
        },
        {
          path: "events",
          children:[
            {
              index: true,
              element: <Suspense fallback={<BreadcrumLoader/>}><Event/></Suspense>,
            },
            {
              path: ":id",
              element: <Suspense fallback={<BreadcrumLoader/>}><EventSingle/></Suspense>,
            },
          ]
        },
        {
          path: "careers",
          element: <Suspense fallback={<BreadcrumLoader/>}><Careers/></Suspense>,
        },
        {
          path: "about",
          element: <Suspense fallback={<BreadcrumLoader/>}><About/></Suspense>,
        },
        {
          path: "contact",
          element: <Suspense fallback={<BreadcrumLoader/>}><Contact/></Suspense>,
        },
      ]
    },
    {
      path: "/admin/register",
      element: <Suspense><AdminRegister/></Suspense>,
    },
    {
      path: "/admin/login",
      element: <Suspense><AdminLogin/></Suspense>,
    },
    {
      path: "/admin/forgot-password",
      element: <Suspense><AdminForgotPassword/></Suspense>,
    },
    {
      path: "/admin/reset-password/:token",
      element: <Suspense><AdminResetPassword/></Suspense>,
    },
    {
      path: "/admin",
      element: <Suspense fallback={<Loader/>}><ProtectedRoutes/></Suspense>,
      errorElement: <ErrorPage/>,
      children:[
        {
          path: "",
          element: <Suspense fallback={<Loader/>}><Admin/></Suspense>,
          errorElement: <AdminErrorPage/>,
          children:[
            {
              index: true,
              element: <Suspense fallback={<Loader2/>}><AdminMemberDetails/></Suspense>,
            },
            {
              path: "events",
              element: <Suspense fallback={<Loader2/>}><AdminEventsDetails/></Suspense>,
            },
            {
              path: "funFacts",
              element: <Suspense fallback={<Loader2/>}><AdminFunFactsDetails/></Suspense>,
            },
            {
              path: "portfolio",
              element: <Suspense fallback={<Loader2/>}><AdminPortfolioDetails/></Suspense>,
            },
            {
              path: "case-studies",
              element: <Suspense fallback={<Loader2/>}><AdminCSDetails/></Suspense>,
            },
            {
              path: "blogs",
              element: <Suspense fallback={<Loader2/>}><AdminBlogDetails/></Suspense>,
            },
            {
              path: "testimonials",
              element: <Suspense fallback={<Loader2/>}><AdminReviewDetails/></Suspense>,
            },
            {
              path: "careers",
              element: <Suspense fallback={<Loader2/>}><AdminJobDetails/></Suspense>,
            },
            {
              path: "messages",
              element: <Suspense fallback={<Loader2/>}><AdminContactDetails/></Suspense>,
            },
          ]
        },
      ]
    },
  ]);

  return (
    <RouterProvider router={router}/>
  )
}

export default App