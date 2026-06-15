const page = (path, title, description, ctaLabel = "Explore this area", ctaTo = "/contact") => ({
  path,
  title,
  description,
  ctaLabel,
  ctaTo,
});

export const routeGroups = [
  {
    label: "About",
    path: "/about",
    description: "Learn who we are and how the Alliance is governed.",
    children: [
      page("/about", "About ID Alliance", "Discover our mission, values, and collaborative approach to infectious disease action.", "Meet the Alliance", "/about/team"),
      page("/about/governance", "Governance", "Explore the structures that guide transparent, accountable, and inclusive decision-making."),
      page("/about/advisors", "Our Advisors", "Meet the experts who provide strategic guidance across science, policy, and public health."),
      page("/about/team", "Our Team", "Meet the people coordinating the Alliance and supporting our global community."),
      page("/about/members", "Our Members", "Discover the organizations and individuals working together through ID Alliance.", "Join the Alliance", "/join"),
      page("/about/annual-report-strategy", "Annual Report & Strategy", "Review ID Alliance priorities, progress, and the roadmap guiding our work.", "Discuss our strategy", "/contact"),
      page("/about/supporters", "Supporters / Funders", "Recognizing the partners whose support helps turn collaboration into impact.", "Support our work", "/donate"),
    ],
  },
  {
    label: "Committees",
    path: "/committees",
    description: "Connect with expert communities advancing focused areas of action.",
    children: [
      page("/committees", "All Committees", "Explore the expert-led committees that shape ID Alliance priorities and programs.", "Find a committee", "/committees/specialized"),
      page("/committees/specialized", "Specialized Committees", "Focused groups advancing work across specific infectious diseases and disciplines."),
      page("/committees/cross-cutting", "Cross-Cutting Committees", "Collaborative groups addressing themes that span diseases, regions, and sectors."),
      page("/committees/committee-detail", "Committee Detail", "Learn about a committee's leadership, priorities, activities, and ways to participate.", "Express interest", "/join/membership-form"),
    ],
  },
  {
    label: "Events",
    path: "/events",
    description: "Join convenings that turn shared knowledge into coordinated action.",
    children: [
      page("/events", "Events", "Find upcoming ID Alliance meetings, webinars, consultations, and global health convenings.", "View the schedule", "/events/schedule"),
      page("/events/event-details", "Event Details & Registration", "Review event information, speakers, accessibility details, and registration options.", "Register now", "/events/booking-form"),
      page("/events/schedule", "Schedule", "Browse upcoming sessions and build a schedule around the topics that matter to you."),
      page("/events/book-online", "Book Online", "Choose an available ID Alliance session or consultation and begin your booking.", "Choose a date", "/events/booking-calendar"),
      page("/events/booking-calendar", "Booking Calendar", "Find an available date and time for your selected event or meeting.", "Continue booking", "/events/booking-form"),
      page("/events/booking-form", "Booking Form", "Share your details to complete an event or meeting reservation.", "Contact events team", "/contact"),
      page("/events/wha-78-side-events", "WHA 78 Side Events", "Explore ID Alliance programming and partnerships around the 78th World Health Assembly."),
      page("/events/wha-79-side-events", "WHA 79 Side Events", "Discover planned dialogues and collaborative sessions around the 79th World Health Assembly."),
      page("/events/wha-79-display", "WHA 79 Display", "View the public-facing ID Alliance program and featured work for WHA 79."),
    ],
  },
  {
    label: "Digital Resources",
    path: "/digital-resources",
    description: "Access practical tools, evidence, and shared knowledge.",
    children: [
      page("/digital-resources", "Digital Resources Hub", "Access trusted tools, platforms, and knowledge developed across the Alliance.", "Browse resources", "/digital-resources/resources"),
      page("/digital-resources/clinical-trial-portal", "Clinical Trial Portal", "Search accessible information about infectious disease clinical trials.", "View a trial", "/digital-resources/trial-details"),
      page("/digital-resources/trial-details", "Trial Details", "Review key trial information, locations, eligibility, and study contacts."),
      page("/digital-resources/repository", "Repository", "Search publications, technical documents, toolkits, and shared Alliance materials."),
      page("/digital-resources/resources", "Resources", "Browse practical resources for research, policy, advocacy, and implementation."),
      page("/digital-resources/projects", "Projects", "Explore collaborative initiatives led or supported by ID Alliance."),
    ],
  },
  {
    label: "Journal",
    path: "/journal",
    description: "Engage with the Infectious Diseases and Public Health Journal.",
    children: [
      page("/journal", "IDPJ Home", "Explore research, commentary, and perspectives from the Infectious Diseases and Public Health Journal.", "View the call for papers", "/journal/call-for-papers"),
      page("/journal/call-for-papers", "IDPJ Call for Papers", "Review current themes, submission guidance, and important dates for authors.", "Contact the editorial team", "/contact"),
      page("/journal/reviewer-form", "IDPJ Reviewer Form", "Share your expertise and interests to be considered as an IDPJ peer reviewer.", "Begin reviewer form", "/journal/thank-you"),
      page("/journal/thank-you", "IDPJ Thank You", "Thank you for engaging with IDPJ. Your submission has been received.", "Return to the journal", "/journal"),
    ],
  },
  {
    label: "Join",
    path: "/join",
    description: "Become part of a connected global infectious disease community.",
    children: [
      page("/join", "Join the Alliance", "Connect, contribute, and collaborate with a diverse global community working for health equity.", "Apply for membership", "/join/membership-form"),
      page("/join/membership-form", "Membership Form", "Tell us about your work, interests, and how you would like to participate.", "Review membership terms", "/legal/terms-of-membership"),
      page("/join/thank-you", "Thank You, Members", "Your membership submission has been received. We will be in touch with next steps.", "Explore committees", "/committees"),
      page("/member/login", "Member Login", "Sign in to access your ID Alliance profile, groups, subscriptions, and orders.", "Create an account", "/join/membership-form"),
      page("/member/profile", "Profile", "Review and update your member profile and areas of expertise."),
      page("/member/notifications", "Notifications", "Manage updates from the Alliance, committees, events, and member activity."),
      page("/member/groups", "My Groups", "Access your committees, working groups, and collaborative spaces."),
      page("/member/subscriptions", "My Subscriptions", "Manage newsletter, journal, and program communications."),
      page("/member/account-settings", "Account Settings", "Update your account credentials, privacy choices, and accessibility preferences."),
      page("/member/orders", "My Orders", "Review donation receipts, event bookings, and other transactions."),
    ],
  },
];

export const standalonePages = [
  page("/", "Stronger together against infectious diseases", "ID Alliance connects experts, communities, and organizations to accelerate equitable action for infectious disease prevention, research, and care.", "Explore our work", "/about"),
  page("/careers", "Careers", "Join a collaborative team working to strengthen global infectious disease action.", "Contact our team", "/contact"),
  page("/blog", "Blog", "Read ideas, field perspectives, Alliance updates, and stories from our global community.", "Explore resources", "/digital-resources"),
  page("/contact", "Contact", "Connect with the ID Alliance team about membership, partnerships, events, media, or general questions.", "Email our team", "mailto:info@id-alliance.org"),
  page("/donate", "Donate", "Help sustain independent collaboration, shared resources, and inclusive global health action.", "Add a donation", "/donate/cart"),
  page("/donate/cart", "Donation Cart", "Review your contribution and continue to the secure donation process.", "Complete donation", "/donate/thank-you"),
  page("/donate/thank-you", "Thank You for Your Support", "Your generosity helps ID Alliance connect people and advance equitable infectious disease action.", "See our impact", "/digital-resources/projects"),
  page("/newsletter", "Newsletter", "Read the latest news, opportunities, events, and resources from across ID Alliance.", "Subscribe", "/newsletter/subscribe"),
  page("/newsletter/subscribe", "Subscribe to Newsletter", "Choose the ID Alliance updates you would like to receive.", "Manage subscriptions", "/member/subscriptions"),
  page("/newsletter/unsubscribe", "Unsubscribe Newsletter", "Update your email preferences or unsubscribe from ID Alliance communications.", "Update preferences", "/member/subscriptions"),
  page("/legal/accessibility", "Accessibility Statement", "Learn about our commitment to an accessible and inclusive digital experience."),
  page("/legal/disclaimer", "Legal Disclaimer", "Review important information about the content and resources provided by ID Alliance."),
  page("/legal/terms", "Terms & Conditions", "Review the terms governing use of the ID Alliance website and services."),
  page("/legal/terms-of-membership", "Terms of Membership", "Understand the responsibilities, rights, and shared commitments of ID Alliance membership.", "Apply for membership", "/join/membership-form"),
];

export const allPages = [
  ...standalonePages,
  ...routeGroups.flatMap((group) => group.children),
];

export const mainLinks = [
  { label: "Home", path: "/" },
  ...routeGroups.slice(0, 5).map(({ label, path, children }) => ({ label, path, children })),
  { label: "Careers", path: "/careers" },
  { label: "Blog", path: "/blog" },
];

export const utilityLinks = [
  { label: "Join", path: "/join" },
  { label: "Contact", path: "/contact" },
  { label: "Donate", path: "/donate" },
];

export const findPage = (path) => allPages.find((item) => item.path === path);

export const breadcrumbFor = (path) => {
  if (path === "/") return [];
  const current = findPage(path);
  const group = routeGroups.find((item) => item.children.some((child) => child.path === path));
  const crumbs = [{ label: "Home", path: "/" }];
  if (group && group.path !== path) crumbs.push({ label: group.label, path: group.path });
  crumbs.push({ label: current?.title ?? "Page", path });
  return crumbs;
};
