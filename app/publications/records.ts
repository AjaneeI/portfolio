import { article, articlePath } from "../insights/articles";

export type RecordEntry = {
  name: string;
  date: string | null;
  role: string;
  source: string;
  kind: string;
  href: string;
  related?: [string, string];
  anchor?: string;
};

export const groups: {section: string; id: string; items: RecordEntry[]}[] = [
  {
    "section": "Publications",
    "id": "publications",
    "items": [
      {
        "name": article.title,
        "date": article.datePublished,
        "role": "Author",
        "source": "Research & Insights",
        "kind": "Commentary",
        "href": articlePath,
        "related": [
          "Agentic Analytics Lab",
          "/work/agentic-analytics-lab"
        ]
      },
      {
        "name": "The 3rd Annual AI Symposium: Event Report",
        "date": "2026-11",
        "role": "Co-author",
        "source": "UMass Boston ScholarWorks",
        "kind": "Research report",
        "href": "https://scholarworks.umb.edu/ai_pubs/54/"
      },
      {
        "name": "Summer 2026 AI Workshop Series Report",
        "date": "2026-09",
        "role": "Co-author",
        "source": "UMass Boston ScholarWorks",
        "kind": "Research report",
        "href": "https://scholarworks.umb.edu/ai_pubs/53/",
        "related": [
          "Workshop talk",
          "#personal-branding"
        ]
      },
      {
        "name": "AI-Powered Personal Branding: A Coaching Toolkit for Career Advisors",
        "date": "2026-08",
        "role": "Author",
        "source": "UMass Boston ScholarWorks",
        "kind": "Presentation",
        "href": "https://scholarworks.umb.edu/ai_pubs/47/"
      },
      {
        "name": "Spring AI 2026 Workshop and Speaker Series Report",
        "date": "2026-08",
        "role": "Co-author",
        "source": "UMass Boston ScholarWorks",
        "kind": "Article",
        "href": "https://scholarworks.umb.edu/ai_pubs/43/"
      },
      {
        "name": "SYMP25S: AI As An Equalizer: Empowering Underrepresented Students for High-Demand Careers",
        "date": "2025",
        "role": "Author",
        "source": "UMass Boston ScholarWorks",
        "kind": "Article",
        "href": "https://scholarworks.umb.edu/ai_pubs/16/"
      },
      {
        "name": "HACK24F: The Empathy Architects",
        "date": "2024",
        "role": "Co-author",
        "source": "UMass Boston ScholarWorks",
        "kind": "Presentation",
        "href": "https://scholarworks.umb.edu/ai_pubs/12/"
      }
    ]
  },
  {
    "section": "Speaking",
    "id": "speaking",
    "items": [
      {
        "name": "AI-Powered Personal Branding",
        "date": "2026-08-13",
        "role": "Workshop speaker",
        "source": "Summer AI Workshop Series, UMass Boston",
        "kind": "Institute recap",
        "href": "https://www.linkedin.com/posts/paul-english-applied-artificial-intelligence-institute_sac-student-growth-activity-7497646457211084800-tVLo",
        "related": [
          "Coaching toolkit",
          "https://scholarworks.umb.edu/ai_pubs/47/"
        ],
        "anchor": "personal-branding"
      },
      {
        "name": "AI in Education: The Skills Gap Students Are Already Solving Themselves",
        "date": "2026-05",
        "role": "Presenter",
        "source": "UCTLT 2026, UMass Boston",
        "kind": "Talk recording",
        "href": "https://www.youtube.com/watch?v=Bu7thi-qPPw&t=5204s",
        "related": [
          "Speaker reflection",
          "https://www.linkedin.com/posts/ajaneeigharo_appliedai-ailiteracy-futureofwork-activity-7506752587057242112-qr-D"
        ]
      },
      {
        "name": "K-12: What is the Value of a Science-Driven Approach?",
        "date": "2022-05-06",
        "role": "Panelist",
        "source": "BARI Conference 2022, Northeastern University",
        "kind": "Conference program",
        "href": "https://cssh.northeastern.edu/bari/past-conferences/call-for-proposals/"
      }
    ]
  },
  {
    "section": "Press & profiles",
    "id": "press",
    "items": [
      {
        "name": "MBA Student-Led AI Workshop and Speaker Series Coming to UMass Boston",
        "date": "2026-11-23",
        "role": "Featured founder",
        "source": "UMass Boston News",
        "kind": "University feature",
        "href": "https://www.umb.edu/news/recent-news/mba-student-led-ai-workshop-and-speaker-series-coming-to-umass-boston/",
        "related": [
          "Applied AI in Practice",
          "/events"
        ]
      },
      {
        "name": "STRIVE Scholar Spotlight",
        "date": null,
        "role": "Featured scholar",
        "source": "Steppingstone",
        "kind": "Mentorship profile",
        "href": "https://news.steppingstone.org/strive"
      },
      {
        "name": "UMass Boston Campus Lead",
        "date": null,
        "role": "Campus Lead",
        "source": "Massachusetts AI Coalition",
        "kind": "Campus directory",
        "href": "https://massaicoalition.com/umass-boston",
        "related": [
          "Student directory",
          "https://massaicoalition.com/students/"
        ]
      }
    ]
  }
];
