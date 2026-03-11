
import React from 'react';
import { 
  Monitor, 
  BarChart3, 
  Settings2, 
  Layout, 
  Briefcase, 
  Users, 
  ShieldCheck, 
  Globe2 
} from 'lucide-react';

export const COMPANY_NAME = "Jorwin Tech Solution Pvt. Ltd.";
export const CONTACT_PHONE = "6359 660 609";
export const CONTACT_EMAIL = "laxmansingh@jorwin.co.in";
export const ADMIN_EMAIL = "info@jorwin.co.in";
export const ADDRESS = "811–812, 8th Floor, Maple Trade Center, Memnagar, Ahmedabad, Gujarat 380052, India";

export const SERVICES = [
  {
    title: "Enterprise IT & Software Solutions",
    icon: <Monitor className="w-8 h-8 text-blue-600" />,
    desc: "Robust, scalable software architectures tailored for enterprise governance and complex business workflows.",
    benefits: ["Custom-fit functionality", "Enhanced scalability", "High security standards"],
    how: "Enables large organizations to unify disparate systems into a cohesive digital ecosystem."
  },
  {
    title: "Data Analytics, MIS & Business Intelligence",
    icon: <BarChart3 className="w-8 h-8 text-blue-600" />,
    desc: "Transforming raw data into actionable insights through advanced MIS reporting and real-time dashboards.",
    benefits: ["Data-driven decisions", "Predictive modeling", "Operational visibility"],
    how: "Helps enterprises identify growth opportunities and optimize resource allocation."
  },
  {
    title: "Process Automation & System Integration",
    icon: <Settings2 className="w-8 h-8 text-blue-600" />,
    desc: "Seamless integration of legacy systems with modern cloud infrastructure and automated workflows.",
    benefits: ["Reduced manual errors", "Increased efficiency", "Seamless data flow"],
    how: "Streamlines repetitive tasks, allowing your workforce to focus on strategic initiatives."
  },
  {
    title: "Scalable Web & Application Development",
    icon: <Layout className="w-8 h-8 text-blue-600" />,
    desc: "High-performance web platforms and mobile applications designed for global user bases.",
    benefits: ["Omnichannel presence", "High performance", "User-centric design"],
    how: "Empowers MSMEs to reach global markets with minimal infrastructure overhead."
  },
  {
    title: "IT Consulting & Digital Transformation",
    icon: <Briefcase className="w-8 h-8 text-blue-600" />,
    desc: "Strategic guidance to navigate the evolving technology landscape and future-proof your business.",
    benefits: ["Strategic clarity", "Tech-debt reduction", "Innovation roadmap"],
    how: "Provides the vision and technical leadership needed for successful long-term transformation."
  }
];

export const JOB_OPENINGS = [
  {
    id: 'bde',
    title: 'Business Development Executive (BDE)',
    department: 'Sales & Strategy',
    description: [
      'Identify and develop new business opportunities in global markets.',
      'Maintain relationship with enterprise clients in USA, UK, and Russia.',
      'Collaborate with technical teams to propose custom IT solutions.'
    ]
  },
  {
    id: 'software-dev',
    title: 'IT Software Developer',
    department: 'Engineering',
    description: [
      'Design and implement scalable enterprise software modules.',
      'Work with modern tech stacks and microservices architecture.',
      'Ensure code quality and high security standards.'
    ]
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    department: 'Analytics',
    description: [
      'Develop MIS reports and BI dashboards for corporate clients.',
      'Analyze complex data sets to provide business insights.',
      'Implement data visualization solutions using D3.js/PowerBI.'
    ]
  },
  {
    id: 'php-dev',
    title: 'Core PHP Developer',
    department: 'Web Development',
    description: [
      'Expertise in Core PHP and modern frameworks like Laravel.',
      'Develop robust back-end systems and APIs.',
      'Optimize database queries and performance tuning.'
    ]
  }
];

export const FINAL_CLIENT_ATTRACTIVE_LINE = "At Jorwin Tech Solution Pvt. Ltd., we don’t just deliver IT solutions — we build future-ready digital foundations that empower businesses to grow, scale, and lead with confidence.";
