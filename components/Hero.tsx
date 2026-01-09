import React from 'react';
import { Download, ChevronRight, Github, Linkedin, Database, Mail, GraduationCap } from 'lucide-react';
import { jsPDF } from 'jspdf';

const Hero: React.FC = () => {
  const handleDownloadResume = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    const maxLineWidth = pageWidth - margin * 2;
    
    // Formatting Helpers
    const addLine = (y: number) => {
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.2);
      doc.line(margin, y, pageWidth - margin, y);
    };

    const checkPageBreak = (currentY: number, increment: number): number => {
      if (currentY + increment > pageHeight - margin) {
        doc.addPage();
        return margin; // Reset cursor to top margin
      }
      return currentY;
    };

    // Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(50, 50, 150); // Professional blue shade
    doc.text("Adebayo Adewuyi", margin, 25);
    
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    doc.text("Phone Number: +2348067497486", margin, 32);
    doc.text("Email: adewuyiadebayo01@yahoo.com", margin, 37);
    doc.text("LinkedIn: https://www.linkedin.com/in/adebayoadewuyi/", margin, 42);
    
    let cursorY = 50;

    const fullCvContent = [
      {
        title: "Professional Summary",
        content: "I am a results-driven professional with over 9 years of extensive experience in data analysis and management, focusing on both qualitative and quantitative data. I excel in monitoring and evaluation (M&E), business analytics with visualization, and project management, particularly in the context of GIS applications. I have a track record of enhancing program performance and delivering actionable insights to achieve sustainable development goals."
      },
      {
        title: "Work Experience",
        subsections: [
          {
            header: "Statistician I",
            meta: "Bureau of Statistics, Government of Abia State, Umuahia | Feb 2022 – Till Date",
            bullets: [
              "Coordinate field teams and oversee the data collection of monthly price statistics on essential commodities across the state, providing critical insights for economic analysis and decision-making.",
              "Assisted in the state budget cycle, specifically preparing budget drafts including the collection of implementation and performance data across MDAs to generate reports, and contributed to the development of the Medium-Term Sector Strategy (MTSS) documents for various state MDAs.",
              "Designed and implemented mobile data collection tools (e.g., KoboCollect, SurveyMonkey), followed by applying advanced statistical techniques to clean, analyze data trends, identify patterns, and generate actionable insights.",
              "Active participation of the bottom-top (state to national) data collection for the National Bureau of Statistics (NBS) across 17 LGAs, and collection of National Agricultural Sample Census (NASC) and National Agricultural Sample Survey (NASS) in Nigeria.",
              "Regular conducting economic and statistical research for academic and to support the policies of the government."
            ]
          },
          {
            header: "Monitoring and Evaluation Officer",
            meta: "Saving One Million Lives Initiative Program-for-Results (PforR), Umuahia, Nigeria | March 2017 – Dec 2021",
            bullets: [
              "Carried out regular M&E supportive supervision to track key performance indicators (KPIs) and report to stakeholders, enhancing data-driven decision-making.",
              "Designed and implemented mobile data collection tools like Open Data Kits (ODK) that ensure timely, GPS tracking, and accurate data compared to paper-based methods.",
              "Led regular capacity-building workshops for over 100 health workers and adhoc staff on data collection and reporting using digital tools.",
              "Secured a competitive $5.6 million World Bank grant in funding for the state and program as part of a collaborative team effort.",
              "Spearheaded community outreach initiatives across 17 LGAs, conducting household sensitization to empower women of childbearing age.",
              "Created Geographic Information System (GIS) technology for facility geo-tagging and mapping to strengthen referral linkages."
            ]
          },
          {
            header: "Research/Executive Assistant to Honourable Commissioner for Health",
            meta: "Ministry of Health, Umuahia, Nigeria | May 2011 – May 2015",
            bullets: [
              "Spearheaded research initiatives on cardiovascular risk factors, national heart disease registries, and pulmonary hypertension.",
              "Led research initiatives in public health, including immunization services, vitamin A supplementation, maternal and child health, and HIV/AIDS.",
              "Contributed to the development of proposal that got Abia State Ministry of Health to partner with the MTN Foundation on free eye care screening (Sight for All) program in 2013.",
              "Created presentations, detailed reports, and well-structured meeting agendas to align with commissioner’s priorities and objectives."
            ]
          }
        ]
      },
      {
        title: "Education",
        subsections: [
          {
            header: "Master of Science (MSc) in Financial Engineering",
            meta: "Worldquant University | July 2025 – In-view",
            content: "Developed a strong foundation in Financial Markets, Financial Data, Financial Econometrics, and Stochastic Modeling, complemented by advanced skills in Derivative Pricing, Portfolio Management, and Risk Management, and practical application of modern techniques including Machine Learning in Finance and Deep Learning for Finance."
          },
          {
            header: "Bachelor of Science (BSc) in Statistics",
            meta: "Michael Okpara University of Agriculture, Umudike, Nigeria | Jan 2013 – Oct 2017"
          }
        ]
      },
      {
        title: "Certifications",
        bullets: [
          "Capacity Building Training on Joint Data Monitoring System for the Management of Used Off-Grid Renewable Energy Equipment – UNIDO (2025)",
          "SAS® Programming 1: Essentials – SAS Learn (2025)",
          "Qualitative Data Management and Analysis for Monitoring and Evaluation (M&E) – Kaya Humanitarian Leadership Academy (2024)",
          "Impact Evaluation Fundamentals – Kaya Humanitarian Leadership Academy (2024)",
          "Project Management Essentials – DisasterReady.org (2023)",
          "Project Management in Global Health – University of Washington Global E-Learning (2020)",
          "Introduction to Epidemiology – University of Washington Global E-Learning (2019)"
        ]
      },
      {
        title: "Skills",
        content: "Technical Tools: Python, R, SAS, SQL, SPSS, Power BI, Open Data Kits (ODK), KoboToolbox, QGIS, Microsoft Suite (Excel, PowerPoint, Word), Canva, Adobe Express, Zoho."
      },
      {
        title: "Training",
        bullets: [
          "Capacity Building Training for Policy Actors on Data Analysis, Cloud Computing and Digital Transformation by NITDA (2025)",
          "2026-2028 Medium Term Expenditure Framework Workshop by Abia State Ministry of Budget and Planning (2025)",
          "Technical workshop on the State Gross Domestic Product (SGDP) Compilation and Analysis by National Bureau of State (2025)",
          "State Domestic Product Training Data Collection and Data Analysis by National Bureau of Statistics (2025)",
          "National Capacity Building Training on Federal Joint Data Monitoring System for Management of Used Off-Grid Renewable Energy Equipment by UNIDO (2025)"
        ]
      },
      {
        title: "Leadership and Volunteer Work",
        subsections: [
          {
            header: "Project & Clients Manager – Statistics without Borders",
            bullets: [
              "Successfully led internal project meetings, fostering effective communication and clear timelines among team members.",
              "Collaborated with clients and statistical consultants to design the statement of work alongside other PCM team members.",
              "Involved in recruiting and conducting interview for volunteers to perform the project, organized and assigned responsibilities effectively."
            ]
          }
        ]
      }
    ];

    fullCvContent.forEach(section => {
      cursorY = checkPageBreak(cursorY, 20);
      
      // Section Title
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(50, 50, 150);
      doc.text(section.title, margin, cursorY);
      cursorY += 2;
      addLine(cursorY);
      cursorY += 8;

      doc.setTextColor(0, 0, 0);

      // Simple text content
      if (section.content) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        const splitContent = doc.splitTextToSize(section.content, maxLineWidth);
        cursorY = checkPageBreak(cursorY, splitContent.length * 5);
        doc.text(splitContent, margin, cursorY);
        cursorY += (splitContent.length * 5) + 5;
      }

      // Subsection headers & metadata
      if (section.subsections) {
        section.subsections.forEach(sub => {
          cursorY = checkPageBreak(cursorY, 15);
          doc.setFont("helvetica", "bold");
          doc.setFontSize(11);
          doc.text(sub.header, margin, cursorY);
          cursorY += 5;
          
          if (sub.meta) {
            doc.setFont("helvetica", "italic");
            doc.setFontSize(9);
            doc.text(sub.meta, margin, cursorY);
            cursorY += 6;
          }

          if (sub.content) {
            doc.setFont("helvetica", "normal");
            doc.setFontSize(10);
            const splitSubContent = doc.splitTextToSize(sub.content, maxLineWidth);
            cursorY = checkPageBreak(cursorY, splitSubContent.length * 5);
            doc.text(splitSubContent, margin, cursorY);
            cursorY += (splitSubContent.length * 5) + 4;
          }

          if (sub.bullets) {
            sub.bullets.forEach(bullet => {
              doc.setFont("helvetica", "normal");
              doc.setFontSize(10);
              const splitBullet = doc.splitTextToSize("• " + bullet, maxLineWidth - 5);
              cursorY = checkPageBreak(cursorY, splitBullet.length * 5);
              doc.text(splitBullet, margin + 5, cursorY);
              cursorY += (splitBullet.length * 5) + 2;
            });
            cursorY += 2;
          }
        });
      }

      // Root level bullets
      if (section.bullets) {
        section.bullets.forEach(bullet => {
          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          const splitBullet = doc.splitTextToSize("• " + bullet, maxLineWidth - 5);
          cursorY = checkPageBreak(cursorY, splitBullet.length * 5);
          doc.text(splitBullet, margin + 5, cursorY);
          cursorY += (splitBullet.length * 5) + 2;
        });
        cursorY += 4;
      }

      cursorY += 4; // Space between sections
    });

    doc.save("Adebayo_Adewuyi_Resume.pdf");
  };

  const githubUrl = "https://github.com/adebayo24353?tab=repositories";
  const email = "adewuyiadebayo01@yahoo.com";
  const linkedInUrl = "https://www.linkedin.com/in/adebayoadewuyi/";

  return (
    <section id="home" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Available for New Projects
            </div>
            
            <div className="inline-flex flex-wrap items-center gap-6 px-6 py-3 bg-green-50 rounded-2xl border border-green-100 shadow-sm">
              <span className="text-zinc-900 font-bold text-sm tracking-tight border-r border-green-200 pr-6 mr-1">Adebayo Adewuyi</span>
              <div className="flex flex-wrap items-center gap-4 text-green-800/70 text-sm">
                <a href={`mailto:${email}`} className="flex items-center gap-1.5 hover:text-green-600 transition-colors">
                  <Mail className="w-4 h-4" />
                  {email}
                </a>
                <span className="hidden sm:inline w-1 h-1 rounded-full bg-green-200"></span>
                <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-green-600 transition-colors">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <span className="hidden sm:inline w-1 h-1 rounded-full bg-green-200"></span>
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-green-600 transition-colors">
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
            Turning <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600">Complex Data</span> into Actionable Insights.
          </h1>
          
          <p className="text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Hi, I’m a Data Analyst and Monitoring & Evaluation Officer, specializing in Python automation, SQL architecting, and high-impact Power BI storytelling including the use of SPSS and R-Studio. I bridge the gap between complex datasets and actionable business strategy, and I am currently evolving my expertise as an aspiring Financial Engineer to bring quantitative rigor to fiscal modeling.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button 
              onClick={handleDownloadResume}
              className="group flex items-center gap-2 px-8 py-4 bg-green-900 text-white font-bold rounded-2xl hover:bg-green-800 transition-all hover:scale-105 electric-glow"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              Download Resume
            </button>
            <a 
              href="#projects"
              className="group flex items-center gap-2 px-8 py-4 bg-white border border-zinc-200 text-zinc-900 font-bold rounded-2xl hover:bg-zinc-50 transition-all"
            >
              View My Work
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        <div className="relative group hidden md:block">
          <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-3xl rotate-3 scale-105 group-hover:rotate-6 transition-transform duration-500"></div>
          <div className="relative bg-white p-8 rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden flex items-center">
            <div className="grid grid-cols-2 gap-4 w-full">
              <div className="space-y-4">
                <div className="h-44 bg-zinc-900 rounded-2xl p-5 text-white flex flex-col justify-center">
                  <span className="text-3xl font-black">9+</span>
                  <span className="text-zinc-400 text-[9px] font-black uppercase tracking-[0.15em] mt-1.5 leading-tight block">Years Professional Expertise</span>
                  <p className="text-zinc-500 text-[9px] mt-2.5 leading-snug font-medium italic">Leading large-scale data monitoring and statistical evaluations across complex public health initiatives.</p>
                </div>
                {/* EDUCATION CARD */}
                <div className="h-56 bg-white border border-green-100 rounded-2xl p-5 shadow-sm flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="w-4 h-4 text-green-600" />
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.15em]">EDUCATION</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-zinc-900">MSc Financial Engineering</span>
                        <span className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-[8px] font-black uppercase rounded border border-emerald-100">
                          <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                          In-view
                        </span>
                      </div>
                      <p className="text-[10px] text-zinc-500">Worldquant University</p>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-zinc-900 block">BSc Statistics</span>
                      <p className="text-[10px] text-zinc-500 leading-tight">Michael Okpara University of Agriculture, Umudike, Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-10">
                <div className="h-36 bg-green-600 rounded-2xl p-5 text-white flex flex-col justify-between hover:bg-green-700 transition-colors duration-300 shadow-lg">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold block uppercase tracking-wider">SQL & GIS</span>
                    <span className="text-[10px] text-white/60">Geo-tagging & Schema Design.</span>
                  </div>
                </div>
                <div className="h-36 bg-zinc-50 rounded-2xl p-5 border border-zinc-100 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.15em]">M&E DATA STREAM</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div className="h-full w-[92%] bg-emerald-500 rounded-full"></div>
                    </div>
                    <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden">
                      <div className="h-full w-[85%] bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;