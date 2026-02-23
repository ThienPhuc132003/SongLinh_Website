import { createBrowserRouter } from "react-router";
import { lazy, Suspense } from "react";
import Layout from "./components/layout/Layout";
import LoadingSpinner from "./components/ui/loading-spinner";

// Lazy-load all page components for code splitting
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Solutions = lazy(() => import("./pages/Solutions"));
const SolutionDetail = lazy(() => import("./pages/SolutionDetail"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingSpinner />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <SuspenseWrapper>
            <Home />
          </SuspenseWrapper>
        ),
      },
      {
        path: "gioi-thieu",
        element: (
          <SuspenseWrapper>
            <About />
          </SuspenseWrapper>
        ),
      },
      {
        path: "giai-phap",
        element: (
          <SuspenseWrapper>
            <Solutions />
          </SuspenseWrapper>
        ),
      },
      {
        path: "giai-phap/:slug",
        element: (
          <SuspenseWrapper>
            <SolutionDetail />
          </SuspenseWrapper>
        ),
      },
      {
        path: "san-pham",
        element: (
          <SuspenseWrapper>
            <Products />
          </SuspenseWrapper>
        ),
      },
      {
        path: "san-pham/:slug",
        element: (
          <SuspenseWrapper>
            <ProductDetail />
          </SuspenseWrapper>
        ),
      },
      {
        path: "du-an",
        element: (
          <SuspenseWrapper>
            <Projects />
          </SuspenseWrapper>
        ),
      },
      {
        path: "du-an/:slug",
        element: (
          <SuspenseWrapper>
            <ProjectDetail />
          </SuspenseWrapper>
        ),
      },
      {
        path: "tin-tuc",
        element: (
          <SuspenseWrapper>
            <Blog />
          </SuspenseWrapper>
        ),
      },
      {
        path: "tin-tuc/:slug",
        element: (
          <SuspenseWrapper>
            <BlogPost />
          </SuspenseWrapper>
        ),
      },
      {
        path: "thu-vien",
        element: (
          <SuspenseWrapper>
            <Gallery />
          </SuspenseWrapper>
        ),
      },
      {
        path: "lien-he",
        element: (
          <SuspenseWrapper>
            <Contact />
          </SuspenseWrapper>
        ),
      },
      {
        path: "*",
        element: (
          <SuspenseWrapper>
            <NotFound />
          </SuspenseWrapper>
        ),
      },
    ],
  },
]);
