import { createBrowserRouter } from "react-router-dom";
import SiteLayout from "./layouts/SiteLayout";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import CommitteesPage from "./pages/CommitteesPage";
import CommitteeDetailPage from "./pages/CommitteeDetailPage";
import DigitalResourcesPage from "./pages/DigitalResourcesPage";
import ClinicalTrialsPage from "./pages/ClinicalTrialsPage";
import TrialDetailsPage from "./pages/TrialDetailsPage";
import EventsPage from "./pages/EventsPage";
import EventDetailPage from "./pages/EventDetailPage";
import ResourceDetailPage from "./pages/ResourceDetailPage";
import AboutExperiencePage from "./pages/AboutExperiencePage";
import RepositoryPage from "./pages/RepositoryPage";
import CareersPage from "./pages/CareersPage";
import BlogPage from "./pages/BlogPage";
import ActionFormPage from "./pages/ActionFormPage";
import JoinPage from "./pages/JoinPage";
import MemberAreaPage from "./pages/MemberAreaPage";
import MemberLoginPage from "./pages/MemberLoginPage";
import BookingExperiencePage from "./pages/BookingExperiencePage";
import DonationFlowPage from "./pages/DonationFlowPage";
import PurposePage from "./pages/PurposePage";
import { allPages } from "./data/routes";

const functionalRoutes = {
  "/committees": <CommitteesPage />,
  "/committees/committee-detail": <CommitteeDetailPage />,
  "/digital-resources": <DigitalResourcesPage />,
  "/digital-resources/clinical-trial-portal": <ClinicalTrialsPage />,
  "/digital-resources/trial-details": <TrialDetailsPage />,
  "/events": <EventsPage />,
  "/events/event-details": <EventDetailPage />,
  "/digital-resources/repository": <RepositoryPage />,
  "/careers": <CareersPage />,
  "/blog": <BlogPage />,
  "/contact": <ActionFormPage />,
  "/join": <JoinPage />,
  "/join/membership-form": <ActionFormPage />,
  "/journal/reviewer-form": <ActionFormPage />,
  "/newsletter/subscribe": <ActionFormPage />,
  "/newsletter/unsubscribe": <ActionFormPage />,
  "/events/booking-form": <ActionFormPage />,
  "/member/login": <MemberLoginPage />,
  "/member/profile": <MemberAreaPage />,
  "/member/notifications": <MemberAreaPage />,
  "/member/groups": <MemberAreaPage />,
  "/member/subscriptions": <MemberAreaPage />,
  "/member/account-settings": <MemberAreaPage />,
  "/member/orders": <MemberAreaPage />,
  "/events/schedule": <BookingExperiencePage />,
  "/events/book-online": <BookingExperiencePage />,
  "/events/booking-calendar": <BookingExperiencePage />,
  "/donate": <DonationFlowPage />,
  "/donate/cart": <DonationFlowPage />,
  "/donate/thank-you": <DonationFlowPage />,
};

const pageRoutes = allPages
  .filter((page) => page.path !== "/")
  .map((page) => ({
    path: page.path,
    element: functionalRoutes[page.path] ?? (page.path.startsWith("/about") ? <AboutExperiencePage /> : <PurposePage />),
  }));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SiteLayout />,
    children: [
      { index: true, element: <HomePage /> },
      ...pageRoutes,
      { path: "digital-resources/resources/:resourceId", element: <ResourceDetailPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
