import "./App.css";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import AppLayout from './components/layout/AppLayout'
import ErrorPage from './components/ErrorPage/ErrorPage';
import Home from './components/Home/HomeType/Home';
// import Folio from './components/Portfolio/Folio';
// import FolioSingle from './components/Portfolio/FolioSingle';
// import BlogGrid from './components/Blog/BlogGrid';
// import BlogSingle from './components/Blog/BlogSingle';
// import Member from './components/Pages/Member';
// import CaseStudy from './components/CaseStudy/CaseStudy';
// import CSSingle from "./components/CaseStudy/CSSingle";
// import Event from './components/Pages/Event/Event';
// import EventSingle from './components/Pages/Event/EventSingle';
// import Careers from "./components/Careers/Careers";
// import About from './components/About/About';
// import Contact from './components/Contact/Contact';
// import Admin from "./components/Admin/Admin";
// import AdminJobDetails from "./components/Admin/AdminJob/AdminJobDetails";
// import AdminPortfolioDetails from "./components/Admin/AdminPortfolio/AdminPortfolioDetails";
// import AdminCSDetails from "./components/Admin/AdminCaseStudy/AdminCSDetails";
// import AdminBlogDetails from "./components/Admin/AdminBlog/AdminBlogDetails";
// import AdminReviewDetails from "./components/Admin/AdminReview/AdminReviewDetails";
// import AdminMemberDetails from "./components/Admin/AdminMember/AdminMemberDetails";
// import AdminContactDetails from "./components/Admin/AdminContactDetails";
// import AdminEventsDetails from "./components/Admin/AdminEvents/AdminEventsDetails";
// import AdminFunFactsDetails from "./components/Admin/AdminFunFacts/AdminFunFactsDetails";
// import AdminRegister from "./components/Admin/AdminAuth/AdminRegister";
// import AdminLogin from "./components/Admin/AdminAuth/AdminLogin";
// import ProtectedRoutes from "./utils/ProtectedRoutes";
// import AdminForgotPassword from "./components/Admin/AdminAuth/AdminForgotPassword";
// import AdminResetPassword from "./components/Admin/AdminAuth/AdminResetPassword";
// import AdminErrorPage from "./components/Admin/AdminErrorPage";
import Loader from "./components/Loader/Loader";
// import Loader2 from "./components/Loader/Loader2";

function App() {

  // Lazy-loaded pages
  // function delayFor(ms) {
  //   return new Promise(resolve => setTimeout(resolve, ms));
  // }

  // function lazyWithDelay(factory, ms) {
  //   return React.lazy(() =>
  //     delayFor(ms).then(() => factory())
  //   );
  // }

  // const ErrorPage = lazyWithDelay(() => import('./components/ErrorPage/ErrorPage'), 100);
  // const Home = lazyWithDelay(() => import('./components/Home/HomeType/Home'), 100);
  // const Folio = lazyWithDelay(() => import('./components/Portfolio/Folio'), 100);
  // const FolioSingle = lazyWithDelay(() => import('./components/Portfolio/FolioSingle'), 100);
  // const BlogGrid = lazyWithDelay(() => import('./components/Blog/BlogGrid'), 100);
  // const BlogSingle = lazyWithDelay(() => import('./components/Blog/BlogSingle'), 100);
  // const Member = lazyWithDelay(() => import('./components/Pages/Member'), 100);
  // const CaseStudy = lazyWithDelay(() => import('./components/CaseStudy/CaseStudy'), 100);
  // const CSSingle = lazyWithDelay(() => import('./components/CaseStudy/CSSingle'), 100);
  // const Event = lazyWithDelay(() => import('./components/Pages/Event/Event'), 100);
  // const EventSingle = lazyWithDelay(() => import('./components/Pages/Event/EventSingle'), 100);
  // const About = lazyWithDelay(() => import('./components/About/About'), 100);
  // const Careers = lazyWithDelay(() => import('./components/Careers/Careers'), 100);
  // const Contact = lazyWithDelay(() => import('./components/Contact/Contact'), 100);
  // const Admin = lazyWithDelay(() => import('./components/Admin/Admin'), 100);

  // const Home = lazy(() => import("./components/Home/HomeType/Home"));
  const Folio = lazy(() => import("./components/Portfolio/Folio"));
  const FolioSingle = lazy(() => import("./components/Portfolio/FolioSingle"));
  const BlogGrid = lazy(() => import("./components/Blog/BlogGrid"));
  const BlogSingle = lazy(() => import("./components/Blog/BlogSingle"));
  const Member = lazy(() => import("./components/Pages/Member"));
  const CaseStudy = lazy(() => import("./components/CaseStudy/CaseStudy"));
  const CSSingle = lazy(() => import("./components/CaseStudy/CSSingle"));
  const Event = lazy(() => import("./components/Pages/Event/Event"));
  const EventSingle = lazy(() => import("./components/Pages/Event/EventSingle"));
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
    // window.scrollTo({ top: 0, behavior: "smooth" });
    // window.scrollTo(0, 0);
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Suspense fallback={<Loader/>}><AppLayout/></Suspense>,
      // element: <AppLayout/>,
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
              element: <Folio/>,
            },
            {
              path: ":id",
              element: <FolioSingle/>,
            },
          ]
        },
        {
          path: "blogs",
          children:[
            {
              index: true,
              element: <BlogGrid/>,
            },
            {
              path: ":id",
              element: <BlogSingle/>,
            }
          ]
        },
        {
          path: "team",
          element: <Member/>,
        },
        {
          path: "case-studies",
          children:[
            {
              index: true,
              element: <CaseStudy/>,
            },
            {
              path: ":id",
              element: <CSSingle/>,
            },
          ]
        },
        {
          path: "events",
          children:[
            {
              index: true,
              element: <Event/>,
            },
            {
              path: ":id",
              element: <EventSingle/>,
            },
          ]
        },
        {
          path: "careers",
          element: <Careers/>,
        },
        {
          path: "about",
          element: <About/>,
        },
        {
          path: "contact",
          element: <Contact/>,
        },
      ]
    },
    {
      path: "/admin/register",
      element: <Suspense><AdminRegister/></Suspense>,
      // element: <AdminRegister/>,
    },
    {
      path: "/admin/login",
      element: <Suspense><AdminLogin/></Suspense>,
      // element: <AdminLogin/>,
    },
    {
      path: "/admin/forgot-password",
      element: <Suspense><AdminForgotPassword/></Suspense>,
      // element: <AdminForgotPassword/>,
    },
    {
      path: "/admin/reset-password/:token",
      element: <Suspense><AdminResetPassword/></Suspense>,
      // element: <AdminResetPassword/>,
    },
    {
      path: "/admin",
      element: <Suspense fallback={<Loader/>}><ProtectedRoutes/></Suspense>,
      // element: <ProtectedRoutes/>,
      errorElement: <ErrorPage/>,
      children:[
        {
          path: "",
          // element: <Suspense fallback={<Loader2/>}><Admin/></Suspense>,
          element: <Admin/>,
          errorElement: <AdminErrorPage/>,
          children:[
            {
              index: true,
              element: <AdminMemberDetails/>,
            },
            {
              path: "events",
              element: <AdminEventsDetails/>,
            },
            {
              path: "funFacts",
              element: <AdminFunFactsDetails/>,
            },
            {
              path: "portfolio",
              element: <AdminPortfolioDetails/>,
            },
            {
              path: "case-studies",
              element: <AdminCSDetails/>,
            },
            {
              path: "blog",
              element: <AdminBlogDetails/>,
            },
            {
              path: "testimonials",
              element: <AdminReviewDetails/>,
            },
            {
              path: "careers",
              element: <AdminJobDetails/>,
            },
            {
              path: "messages",
              element: <AdminContactDetails/>,
            },
          ]
        },
      ]
    },
  ]);

  return (
    // <Suspense fallback={<Loader2/>}>
      <RouterProvider router={router}/>
    // </Suspense>
  )
}

export default App