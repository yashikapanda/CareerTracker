import 'dotenv/config';
import { connectDB, disconnectDB } from '../config/db.js';
import Application from '../models/Application.js';

/**
 * Optional CLI seed script for quick local exploration.
 * Run manually via: npm run seed
 * Note: This script is NOT executed automatically by the server.
 */
const sampleApplications = [
  {
    companyName: 'Stripe',
    jobTitle: 'Software Engineer Intern',
    jobType: 'Internship',
    location: 'Bengaluru, India (Hybrid)',
    applicationDate: '2026-12-20',
    status: 'Interview',
    jobDescription:
      'Build reliable payment APIs, dashboard experiences, and internal developer tooling with Node.js and React.',
    jobPostingUrl: 'https://stripe.com/jobs',
    hrContact: 'Priya Sharma (priya.sharma@example.com)',
    notes: 'Completed technical screen; system design round scheduled next week.',
  },
  {
    companyName: 'Atlassian',
    jobTitle: 'Junior Full-Stack Developer',
    jobType: 'Full-time',
    location: 'Remote, India',
    applicationDate: '2026-12-18',
    status: 'Shortlisted',
    jobDescription:
      'Work on collaborative productivity web apps using React, TypeScript/JavaScript, and REST APIs.',
    jobPostingUrl: 'https://www.atlassian.com/company/careers',
    hrContact: 'Rohan Mehta (rohan.mehta@example.com)',
    notes: 'Resume shortlisted. Awaiting recruiter call to confirm coding round.',
  },
  {
    companyName: 'Razorpay',
    jobTitle: 'Backend Engineer (Node.js)',
    jobType: 'Full-time',
    location: 'Bengaluru, India',
    applicationDate: '2026-12-15',
    status: 'Offered',
    jobDescription:
      'Design scalable Express microservices, MongoDB schemas, and secure webhook pipelines.',
    jobPostingUrl: 'https://razorpay.com/jobs',
    hrContact: 'Ananya Verma (ananya.verma@example.com)',
    notes: 'Received verbal and written offer. Review compensation breakdown by Friday.',
  },
  {
    companyName: 'Postman',
    jobTitle: 'Frontend Developer Intern',
    jobType: 'Internship',
    location: 'Hybrid - Bengaluru',
    applicationDate: '2026-12-12',
    status: 'Applied',
    jobDescription:
      'Contribute to accessible UI component libraries and API workspace workflows in React.',
    jobPostingUrl: 'https://www.postman.com/company/careers',
    hrContact: '',
    notes: 'Submitted portfolio link along with GitHub MERN project.',
  },
  {
    companyName: 'Freshworks',
    jobTitle: 'Associate Software Engineer',
    jobType: 'Full-time',
    location: 'Chennai, India',
    applicationDate: '2026-12-08',
    status: 'Rejected',
    jobDescription:
      'Support SaaS CRM product enhancements, bug fixes, and automated test suites.',
    jobPostingUrl: 'https://www.freshworks.com/company/careers',
    hrContact: 'Karthik Nair (karthik.nair@example.com)',
    notes: 'Reached final round; feedback was to deepen database indexing examples.',
  },
  {
    companyName: 'Zerodha',
    jobTitle: 'Part-time Web Engineering Fellow',
    jobType: 'Part-time',
    location: 'Remote',
    applicationDate: '2026-12-05',
    status: 'Applied',
    jobDescription:
      'Maintain lightweight financial education tools and performance dashboards.',
    jobPostingUrl: 'https://zerodha.com/careers',
    hrContact: '',
    notes: 'Followed up via LinkedIn with open-source contributions.',
  },
  {
    companyName: 'Notion',
    jobTitle: 'Product Engineering Intern',
    jobType: 'Internship',
    location: 'Remote (APAC)',
    applicationDate: '2026-12-01',
    status: 'Interview',
    jobDescription:
      'Collaborate with designers and backend engineers to build responsive workspace features.',
    jobPostingUrl: 'https://www.notion.so/careers',
    hrContact: 'David Kim (david.kim@example.com)',
    notes: 'Preparing React rendering and state management examples.',
  },
  {
    companyName: 'Swiggy',
    jobTitle: 'MERN Stack Developer',
    jobType: 'Full-time',
    location: 'Hyderabad, India',
    applicationDate: '2026-11-28',
    status: 'Shortlisted',
    jobDescription:
      'Develop partner analytics dashboards with MongoDB aggregations and React visualizations.',
    jobPostingUrl: 'https://careers.swiggy.com',
    hrContact: 'Sneha Reddy (sneha.reddy@example.com)',
    notes: 'Highlight CareerTrack aggregation pipeline during interview.',
  },
];

async function seed() {
  try {
    await connectDB();
    await Application.deleteMany({});
    const created = await Application.insertMany(sampleApplications);
    console.log(`Seeded ${created.length} sample applications into MongoDB.`);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exitCode = 1;
  } finally {
    await disconnectDB();
  }
}

seed();
