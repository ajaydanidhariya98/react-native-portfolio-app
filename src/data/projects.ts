import { colors } from '../theme/colors';

export type ProjectId = 'fitness' | 'booking' | 'ecommerce';

export type ProjectScreenshot = {
  title: string;
  caption: string;
  metric: string;
  bars: number[];
};

export type Project = {
  id: ProjectId;
  title: string;
  category: string;
  timeline: string;
  accent: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  features: string[];
  techStack: string[];
  demoUrl: string;
  screenshots: ProjectScreenshot[];
};

export const projects: Project[] = [
  {
    id: 'fitness',
    title: 'Fitness App',
    category: 'Health and activity tracking',
    timeline: '8 week build',
    accent: colors.green,
    shortDescription:
      'Step tracking, Google Fit sync, daily goals, and progress insights for active users.',
    description:
      'A performance-focused fitness companion with Google Fit integration, goal streaks, health summaries, and clean activity dashboards designed for quick daily check-ins.',
    highlights: ['Google Fit', 'Step goals', 'Progress insights'],
    features: [
      'Google Fit step sync with daily activity snapshots',
      'Goal streaks, calorie estimates, and distance summaries',
      'Weekly progress charts with clear trend states',
      'Smart reminders for low-activity days',
      'Dark activity dashboard optimized for quick scanning',
    ],
    techStack: ['React Native', 'Google Fit API', 'Async storage', 'Charts'],
    demoUrl:
      'https://www.youtube.com/results?search_query=react+native+fitness+app+demo',
    screenshots: [
      {
        title: 'Daily Activity',
        caption: 'Live steps, calories, distance',
        metric: '12,482',
        bars: [86, 62, 78, 44, 92],
      },
      {
        title: 'Goal Streak',
        caption: 'Weekly habit momentum',
        metric: '14 days',
        bars: [54, 72, 90, 66, 84],
      },
      {
        title: 'Health Sync',
        caption: 'Google Fit status overview',
        metric: 'Synced',
        bars: [68, 80, 58, 88, 76],
      },
    ],
  },
  {
    id: 'booking',
    title: 'Booking Scheduler App',
    category: 'Productivity and scheduling',
    timeline: '6 week build',
    accent: colors.amber,
    shortDescription:
      'Timeline-first booking flow with availability, status states, and fast rescheduling.',
    description:
      'A scheduler built around a polished timeline UI, service selection, calendar availability, booking status, and a low-friction flow for confirming or moving appointments.',
    highlights: ['Timeline UI', 'Availability', 'Rescheduling'],
    features: [
      'Timeline UI for appointments, wait times, and service windows',
      'Availability slots grouped by day and service type',
      'Booking confirmation states with cancellation handling',
      'Reschedule flow with minimal taps',
      'Provider notes and customer contact shortcuts',
    ],
    techStack: ['React Native', 'Calendar logic', 'REST API', 'Push-ready UI'],
    demoUrl:
      'https://www.youtube.com/results?search_query=mobile+booking+scheduler+app+demo',
    screenshots: [
      {
        title: 'Today Timeline',
        caption: 'Appointments by hour',
        metric: '9 slots',
        bars: [50, 70, 48, 90, 64],
      },
      {
        title: 'Availability',
        caption: 'Open windows by service',
        metric: '24 open',
        bars: [82, 58, 76, 46, 88],
      },
      {
        title: 'Booking Detail',
        caption: 'Status and customer notes',
        metric: 'Ready',
        bars: [66, 44, 86, 72, 60],
      },
    ],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce App',
    category: 'Retail and checkout',
    timeline: '10 week build',
    accent: colors.rose,
    shortDescription:
      'Premium storefront, cart management, payment flow, and order-ready checkout states.',
    description:
      'A conversion-focused shopping app with product discovery, cart logic, payment handoff, promo states, and order summaries presented through a polished dark storefront.',
    highlights: ['Cart', 'Payments', 'Orders'],
    features: [
      'Product catalog with categories, search, and quick filters',
      'Cart management with quantity updates and promo states',
      'Payment-ready checkout flow with clear totals',
      'Order summary, delivery status, and receipt view',
      'Reusable product cards and responsive empty states',
    ],
    techStack: ['React Native', 'Payment SDK flow', 'State management', 'API'],
    demoUrl:
      'https://www.youtube.com/results?search_query=react+native+ecommerce+app+demo',
    screenshots: [
      {
        title: 'Storefront',
        caption: 'Featured products and filters',
        metric: '42 items',
        bars: [74, 52, 82, 68, 90],
      },
      {
        title: 'Cart',
        caption: 'Quantity and promo control',
        metric: '$248',
        bars: [58, 88, 62, 76, 44],
      },
      {
        title: 'Checkout',
        caption: 'Payment and order summary',
        metric: 'Secure',
        bars: [80, 66, 92, 54, 70],
      },
    ],
  },
];

export function getProjectById(projectId: ProjectId) {
  return projects.find(project => project.id === projectId);
}
