
import React from 'react';
import { Page } from '../types';

interface LegalProps {
  type: Page.Privacy | Page.Terms | Page.Cookie | Page.Disclaimer;
}

export const Legal: React.FC<LegalProps> = ({ type }) => {
  const content = {
    [Page.Privacy]: {
      title: "Privacy Policy",
      updated: "12-01-2025",
      sections: [
        { 
          heading: "Introduction", 
          text: "Jorwin Tech respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, disclose, and safeguard your data when you visit our website or use our IT services." 
        },
        {
          heading: "Information We Collect",
          text: "We collect personal information such as name, email, phone number, and billing details, alongside technical information like IP addresses and cookie data."
        },
        {
          heading: "Data Security",
          text: "We implement appropriate technical and organizational security measures to protect your data against unauthorized access, loss, or misuse."
        }
      ]
    },
    [Page.Terms]: {
      title: "Terms & Conditions",
      updated: "12-01-2025",
      sections: [
        { 
          heading: "Acceptance of Terms", 
          text: "By accessing or using the website and services of Jorwin Tech, you agree to comply with and be bound by these Terms & Conditions." 
        },
        {
          heading: "Services",
          text: "All services (IT Solutions, Analytics, Automation) are provided based on agreed scope, timelines, and commercials."
        },
        {
          heading: "Liability",
          text: "Jorwin Tech liability is limited to the amount paid for the specific service provided."
        }
      ]
    },
    [Page.Cookie]: {
      title: "Cookie Policy",
      updated: "12-01-2025",
      sections: [
        {
          heading: "What Are Cookies?",
          text: "Cookies are small text files stored on your device that help improve website performance and user experience."
        }
      ]
    },
    [Page.Disclaimer]: {
      title: "Disclaimer",
      updated: "12-01-2025",
      sections: [
        {
          heading: "General Information",
          text: "The information provided on the Jorwin Tech website is for general informational purposes only. We strive for accuracy but do not guarantee completeness."
        }
      ]
    }
  }[type];

  return (
    <div className="w-full bg-white py-24 min-h-screen">
      <div className="max-width-container mx-auto px-6 lg:px-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">{content.title}</h1>
        <p className="text-sm text-slate-400 mb-12">Last Updated: {content.updated}</p>
        
        <div className="space-y-12">
          {content.sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-xl font-bold text-slate-800 mb-4">{section.heading}</h2>
              <p className="text-slate-600 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
