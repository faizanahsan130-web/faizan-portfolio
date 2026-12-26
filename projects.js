/* Public GitHub projects shown on the portfolio. No secrets in this file. */
(function () {
  var base = "https://github.com/faizanahsan130-web/";
  var projects = [
    ["chatbot", "AgentShield", "Security layer for AI agents: prompt-injection defense, secret-leak detection, tool-call policy enforcement and audit logging.", "Python", "agentshield"],
    ["chatbot", "AWS Bot Opus 5.6 Configuration", "Configuration package for the AWS Bot Opus 5.6 setup.", "Python \u00b7 AWS", "aws-bot-opus56-configuration"],
    ["chatbot", "AI Council Advisors", "Multi-advisor AI system where specialist advisor agents review a question before a final recommendation.", "AI Agents", "ai-council-advisors"],
    ["chatbot", "No Mistakes Checker", "AI quality-check workflow that reviews work for errors before delivery.", "AI Workflow", "no-mistakes-checker"],
    ["chatbot", "AI Freelance Jobs Test", "Test project for AI-assisted freelance job workflows.", "AI Workflow", "ai-freelance-jobs-test"],
    ["voice", "AI Voice Receptionist Booking", "AI voice receptionist that handles calls and books appointments.", "Voice AI \u00b7 Booking", "ai-voice-receptionist-booking"],
    ["automation", "Auto Transport Brokerage Automation", "Automation for auto-transport brokerage lead handling and follow-up.", "CRM Automation", "auto-transport-brokerage-automation"],
    ["automation", "HubSpot Lead Qualification", "n8n workflow: form submission to AI lead scoring, HubSpot contact/deal creation and Slack alerts.", "n8n \u00b7 HubSpot \u00b7 Slack", "hubspot-lead-qualification"],
    ["automation", "GoHighLevel Lead Generation", "Lead-generation automation built around GoHighLevel CRM.", "GoHighLevel \u00b7 Automation", "ghl-lead-generation"],
    ["automation", "HoneyBook CRM Automation", "CRM automation workflow for HoneyBook client and lead handling.", "HoneyBook \u00b7 Automation", "honeybook-crm-automation"],
    ["automation", "Levante Funnel CRM Automation", "Funnel-to-CRM automation for capturing and routing Levante leads.", "Funnel \u00b7 CRM Automation", "levante-funnel-crm-automation"],
    ["automation", "Desert Roof Concepts Automation", "Lead and follow-up automation for a roofing business.", "CRM Automation", "desert-roof-concepts-automation"],
    ["automation", "Lead Recovery Automation", "Automation that re-engages and recovers unconverted leads.", "Lead Automation", "lead-recovery-automation"],
    ["automation", "Web Data Extraction to Sheets", "Extracts web data and organises it into spreadsheets.", "Data Extraction \u00b7 Sheets", "web-data-extraction-sheets"],
    ["automation", "Research Alert Lead Scoring", "Research alerts combined with automated lead scoring.", "Research \u00b7 Lead Scoring", "research-alert-lead-scoring"],
    ["automation", "ProToolsHub", "Free browser-based toolkit with 17 tools for students, developers and creators; no signup, runs client-side.", "HTML \u00b7 CSS \u00b7 JavaScript", "Protools-hub-"],
    ["automation", "WorkBee", "Freelance marketplace web project.", "JavaScript \u00b7 Firebase", "WorkBee"],
    ["automation", "Faizan Ahsan Portfolio", "This portfolio website: AI automation and AI agent developer profile, projects and CV.", "HTML \u00b7 CSS \u00b7 JavaScript", "faizan-portfolio"]
  ];
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function render() {
    var grid = document.querySelector(".project-grid");
    if (grid) {
      grid.innerHTML = projects.map(function (p) {
        return '<article class="project-card reveal visible" data-category="' + p[0] + '">' +
          '<p class="project-meta">GitHub Project</p><h3>' + esc(p[1]) + '</h3><p>' + esc(p[2]) + '</p>' +
          '<p class="project-meta">' + esc(p[3]) + '</p>' +
          '<a class="btn btn-ghost" href="' + base + p[4] + '" target="_blank" rel="noopener noreferrer">View on GitHub</a></article>';
      }).join("");
    }
    document.querySelectorAll("#projects .section-intro").forEach(function (el) {
      el.textContent = "Public projects from my GitHub: AI agents, CRM and lead automation, voice AI, and web tools. Each card links to its repository.";
    });
    document.querySelectorAll('a[data-link="whatsapp"]').forEach(function (a) { a.remove(); });
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
      a.href = "mailto:ahsanfaizan170@gmail.com";
      if (a.textContent.indexOf("@") > -1) a.textContent = "ahsanfaizan170@gmail.com";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
