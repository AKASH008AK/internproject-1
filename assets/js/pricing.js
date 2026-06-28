/**
 * LEE Tech Leap Solutions - pricing.js
 * Central configuration file for all service pricing plans.
 * Dynamic pricing is loaded into tables throughout the website.
 */

const PRICING_CONFIG = {
    seo: [
        {
            name: "Starter SEO",
            price: "₹7,999",
            period: "/month",
            features: [
                "Keyword Research",
                "Basic On-page SEO",
                "Monthly Report",
                "Google Search Console Integration",
                "Title & Meta Tag Tuning"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional SEO",
            price: "₹14,999",
            period: "/month",
            features: [
                "Everything in Starter",
                "Advanced SEO Strategy",
                "Competitor Analysis",
                "Local SEO & GMB Optimization",
                "Weekly Bimonthly Audits",
                "Core Web Vitals Assessment"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise SEO",
            price: "₹29,999",
            period: "/month",
            features: [
                "Everything in Professional",
                "Technical SEO Deep Dive",
                "Content Strategy Plan",
                "Dedicated Accounts Manager",
                "Premium Backlink Outreach",
                "Custom API Reporting Integration"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    smm: [
        {
            name: "Starter",
            price: "₹9,999",
            period: "/month",
            features: [
                "8 Posts Per Month",
                "Basic Layout Designs",
                "Hashtag Selection",
                "Single Platform (Instagram/FB)",
                "Monthly Analytics summary"
            ],
            cta: "Get Starter Plan",
            popular: false
        },
        {
            name: "Growth",
            price: "₹19,999",
            period: "/month",
            features: [
                "16 Posts Per Month",
                "High Quality Custom Reels",
                "Target Engagement Strategy",
                "Multi-Platform (FB, Insta, LinkedIn)",
                "Monthly Review Calls",
                "Comment & Inbox Monitoring"
            ],
            cta: "Choose Growth",
            popular: true
        },
        {
            name: "Business",
            price: "₹34,999",
            period: "/month",
            features: [
                "Full Social Media Management",
                "Custom Advertising Setup Support",
                "Dedicated Accounts Manager",
                "Brand Consistency Auditing",
                "Influencer Pitching Frameworks",
                "Weekly Analytics Reporting"
            ],
            cta: "Get Business Plan",
            popular: false
        }
    ],
    googleAds: [
        {
            name: "Starter",
            price: "₹12,999",
            period: "/month",
            features: [
                "Campaign Setup",
                "Basic Bidding Monitoring",
                "Keyword Matching Selection",
                "Single Campaign Route",
                "Monthly Performance Summary"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional",
            price: "₹24,999",
            period: "/month",
            features: [
                "Advanced Campaign Management",
                "Conversion Tracking Setup",
                "A/B Ad Copies testing",
                "Negative Keyword Filtering",
                "Biweekly Bidding Tuning",
                "ROI Target Alignments"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise",
            price: "₹49,999",
            period: "/month",
            features: [
                "Full PPC Management",
                "Advanced Remarketing Campaigns",
                "Competitor Ad Hijacking Strategy",
                "Landing Page Conversions Optimization",
                "Dedicated PPC Specialist",
                "Custom Live Dashboard"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    webDev: [
        {
            name: "Basic Website",
            price: "₹15,000",
            period: " one-time",
            features: [
                "5 Responsive Pages",
                "Mobile Friendly Layout",
                "Contact Form Integration",
                "SEO Friendly Code Structure",
                "1 Month Technical Support"
            ],
            cta: "Choose Basic",
            popular: false
        },
        {
            name: "Business Website",
            price: "₹35,000",
            period: " one-time",
            features: [
                "10+ Responsive Pages",
                "Custom Tailored UI Design",
                "SEO Content Setup & Integrations",
                "Blog Layout Module",
                "WhatsApp API Integration",
                "3 Months Support & Maintenance"
            ],
            cta: "Choose Business",
            popular: true
        },
        {
            name: "Enterprise Website",
            price: "₹75,000+",
            period: " one-time",
            features: [
                "Custom Dynamic Features",
                "Advanced API & CRM Integrations",
                "Interactive Web Portals",
                "Database Setup/CMS Development",
                "E-Commerce Payment Outlets",
                "6 Months Dedicated Tech Support"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    leadGen: [
        {
            name: "Starter",
            price: "₹10,000",
            period: "/month",
            features: [
                "Basic Lead Funnel Setup",
                "High Converting Opt-in Layout",
                "Autoresponder Email Sync",
                "Single Target Audience",
                "Weekly Leads Delivery report"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Growth",
            price: "₹25,000",
            period: "/month",
            features: [
                "Full Multi-Funnel Integration",
                "Lead Verification & Filtration",
                "Sales Pipeline CRM Sync",
                "Multi-Platform Campaigns Bidding",
                "Detailed Performance Metrics",
                "Weekly Optimization Reviews"
            ],
            cta: "Choose Growth",
            popular: true
        },
        {
            name: "Enterprise",
            price: "Custom Pricing",
            period: "",
            features: [
                "Custom lead pipeline configuration",
                "Full funnel strategy consulting",
                "Volume scale account management",
                "Dedicated marketing specialists",
                "Continuous A/B testing cycles"
            ],
            cta: "Request Consultation",
            popular: false
        }
    ],
    contentMarketing: [
        {
            name: "Starter Content",
            price: "₹8,999",
            period: "/month",
            features: [
                "4 High Quality Blog Articles",
                "Basic Search Intent Matching",
                "Social Share Formatting",
                "Single Focus Topic Cluster",
                "Monthly Performance Summary"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional Content",
            price: "₹16,999",
            period: "/month",
            features: [
                "8 Premium Blog Articles",
                "Authoritative SEO Copywriting",
                "Newsletter Copy Preparation",
                "Competitor Content Audits",
                "Graphics/Social Assets Mapping",
                "Monthly Performance Dashboard"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise Content",
            price: "₹32,999",
            period: "/month",
            features: [
                "Comprehensive Content Strategy",
                "15+ Authority Articles",
                "Video Scripts & Presentation Drafts",
                "Reputation PR Copy Blocks",
                "Dedicated Lead Content Writer",
                "Direct Lead Banners Integration"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    sem: [
        {
            name: "Starter SEM",
            price: "₹11,999",
            period: "/month",
            features: [
                "Campaign Setup & Structuring",
                "3 Target Ad Groups",
                "Standard Ad Copy Creation",
                "Keyword Bidding Auditing",
                "Monthly performance reporting"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional SEM",
            price: "₹22,999",
            period: "/month",
            features: [
                "Conversion Target Fine Tuning",
                "6 Target Ad Groups",
                "A/B Split Test Ad Copies",
                "Competitor Bids Tracking",
                "Conversion Pixels Integration",
                "Biweekly Strategy Reviews"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise SEM",
            price: "₹45,999",
            period: "/month",
            features: [
                "Multi-Network Campaign Scales",
                "Uncapped Ad Groups Bidding",
                "Dynamic Search Ads Tuning",
                "Attribution Model Adjustments",
                "Dedicated Accounts Manager",
                "Custom Dashboard Integration"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    branding: [
        {
            name: "Starter Brand",
            price: "₹12,000",
            period: " one-time",
            features: [
                "Custom Logotype Design",
                "Brand Color Scheme Matrix",
                "Typography Selection Guidelines",
                "Social Cover Images",
                "Vector Source Files Deliverables"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional Brand",
            price: "₹28,000",
            period: " one-time",
            features: [
                "Full Branding Guidelines Book",
                "Stationery designs (Letterhead, Cards)",
                "Full Social Layout Templates Kit",
                "Icons & Sub-branding Marks",
                "Brand Tone & Messaging Framework",
                "1 Revision Session Period"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise Brand",
            price: "₹60,000+",
            period: " one-time",
            features: [
                "Full Enterprise Rebranding Audit",
                "Brand Architecture Blueprint",
                "Product Packaging Styles (if applicable)",
                "Interactive brand style guide webpage",
                "Dedicated Creative Director",
                "Corporate Reputation Launch Kit"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    emailMarketing: [
        {
            name: "Starter Email",
            price: "₹6,999",
            period: "/month",
            features: [
                "2 Custom Newsletters Per Month",
                "Standard Responsive Templates",
                "Basic List Segmentation",
                "Spam Trigger Checking",
                "Campaign Performance metrics"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional Email",
            price: "₹13,999",
            period: "/month",
            features: [
                "5 Campaigns Per Month",
                "Welcome & Capturing Automations",
                "A/B Subject Line Tests",
                "Advanced List Segmentation",
                "Lead Scoring Triggers Setup",
                "Monthly Campaign Consultations"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise Email",
            price: "₹27,999",
            period: "/month",
            features: [
                "Full Email Flow Architecture",
                "Customer Retention Sequences",
                "Dynamic Content Blocks Outlets",
                "Dedicated Copywriter & Designer",
                "Deliverability Domain Audits",
                "Custom Live Integration Dashboard"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ],
    analytics: [
        {
            name: "Starter Dashboard",
            price: "₹4,999",
            period: "/month",
            features: [
                "Google Analytics Setup & Check",
                "1 Custom Looker Studio Report",
                "Standard KPI Alignment",
                "Monthly automated report sync"
            ],
            cta: "Get Started",
            popular: false
        },
        {
            name: "Professional Analytics",
            price: "₹9,999",
            period: "/month",
            features: [
                "Google Tag Manager Event Tuning",
                "User Heatmap Recordings Setup",
                "Funnel Drop-off Auditing",
                "Attribution Channel Tracking",
                "Monthly analytical feedback calls"
            ],
            cta: "Choose Professional",
            popular: true
        },
        {
            name: "Enterprise Analytics",
            price: "₹19,999",
            period: "/month",
            features: [
                "Custom BI dashboard integration",
                "Sales CRM Data pipelines connection",
                "Client Lifetime Value attribution model",
                "Dedicated Analytics Consultant",
                "Conversion Rate Optimization audit"
            ],
            cta: "Contact Enterprise",
            popular: false
        }
    ]
};

// Export config if we are in a modular environment (optional fallback)
if (typeof module !== "undefined" && module.exports) {
    module.exports = PRICING_CONFIG;
}
