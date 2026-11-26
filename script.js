const projects = [
  {
    id:"iocs", number:"01", category:"SOC INVESTIGATION", title:"Network & Host-Based IOCs Analysis",
    summary:"A multi-stage investigation combining packet captures, endpoint events and SIEM data to trace suspicious activity, identify compromised hosts and assess the likely impact.",
    tools:["Wireshark","Kibana","Zeek","MySQL"],
    why:"I wanted to understand how a SOC analyst investigates a security incident by correlating network evidence with host and log activity.",
    objective:"Detect indicators of compromise from packet captures and data logs, trace activity to affected hosts, and determine the likely method and impact of compromise.",
    actions:["Used Kibana aggregations to examine host communication patterns, source and destination IPs, and destination ports.","Correlated resolved addresses and IPv4 conversations in Wireshark to connect network indicators with hostnames and traffic volumes.","Reviewed Zeek and NIDS data, identifying suspicious SQL injection activity and Cobalt Strike-related alerts for investigation.","Examined RDP traffic and Windows event records to investigate brute-force attempts, affected accounts and compromised systems.","Pivoted through command-line activity, SMB traffic, file requests and Windows service events to investigate lateral movement and persistence.","Cross-validated IP addresses, timestamps, event IDs and user associations across the available evidence."],
    skills:["PCAP analysis","SIEM log exploration","IOC identification","Threat hunting","Event correlation","Incident documentation"],
    outcome:"Produced a structured investigation report with evidence, analysis, a final verdict and recommendations. The analysis indicated an initial web-server compromise, lateral movement using SMB and administrative credentials, suspicious account activity, data transfer and ransomware deployment as the likely final objective.",
    relevance:"This exercise reflects core SOC investigation work: triaging alerts, validating indicators across data sources, building an incident timeline, identifying affected assets and communicating findings with supporting evidence.",
    evidence:["Kibana host communication and NIDS alert views","Wireshark resolved addresses and conversation analysis","RDP / Windows event and SMB file-request evidence","Investigation report and final analysis"],
    writeup:"PLACEHOLDER — add a public investigation write-up URL",
    repo:"PLACEHOLDER — add GitHub repository URL"
  },
  {
    id:"network", number:"02", category:"NETWORK ANALYSIS", title:"Network Traffic Analysis",
    summary:"A packet-capture investigation focused on suspicious connection patterns, targeted hosts, access attempts and evidence of data being transferred.",
    tools:["Wireshark","PCAP"],
    why:"I wanted to understand how network security teams examine suspicious activity inside a network and use packet-level evidence to reconstruct what happened.",
    objective:"Analyze captured traffic, identify suspicious activity or a successful attack, and document the targeted systems and resources accessed.",
    actions:["Inspected PCAP data in Wireshark and identified repeated SYN traffic from 192.168.2.111 toward internal hosts.","Reviewed TCP responses, including RST and ACK flags, to understand the connection behaviour and targeted systems.","Identified 192.168.2.107 and 192.168.2.108 as targeted computers from the captured traffic.","Reviewed FTP login attempts and identified evidence of successful access.","Documented files observed in the transfer activity: file.doc, Payment.txt and Test.txt."],
    skills:["Packet inspection","TCP analysis","Traffic pattern recognition","Protocol analysis","Evidence documentation"],
    outcome:"Identified suspicious traffic patterns, targeted internal addresses, successful access attempts and files transferred in the captured activity.",
    relevance:"Packet analysis helps analysts validate network alerts, identify scanning or denial-of-service patterns, investigate unusual connections and establish what systems or resources may have been affected.",
    evidence:["Wireshark packet list showing repeated SYN traffic","TCP conversation and RST / ACK response evidence","FTP login attempts and successful session evidence","Captured file-transfer activity"],
    writeup:"PLACEHOLDER — add a network analysis write-up URL",
    repo:"PLACEHOLDER — add PCAP or analysis repository URL"
  },
  {
    id:"pivoting", number:"03", category:"OFFENSIVE SECURITY LAB", title:"Social Engineering, Payloads & Network Pivoting",
    summary:"A controlled lab exercise exploring how an initial foothold can lead to internal network discovery, lateral movement and access to sensitive files.",
    tools:["Kali Linux","Nmap","Metasploit","smbclient"],
    why:"I wanted to understand an attacker's perspective and see how weaknesses in network exposure, file sharing and user awareness can combine into a broader compromise.",
    objective:"Simulate social-engineering and exploitation techniques in a lab, assess the security posture and identify weaknesses that could enable internal access.",
    actions:["Performed host discovery and Nmap scans to identify exposed ports and services on the lab target.","Enumerated SMB shares and identified a readable share in the exercise environment.","Used a lab payload and Metasploit handler to demonstrate initial access to the target machine.","Established a session and configured a route to explore the connected internal network.","Identified additional systems and examined how discovered credentials could enable access to a file server share.","Located and retrieved a sample customer-data file in the lab to demonstrate the potential impact of excessive access."],
    skills:["Network reconnaissance","Service enumeration","SMB assessment","Metasploit lab workflow","Pivoting concepts","Access-control awareness"],
    outcome:"The lab demonstrated initial access through a file-sharing weakness, a pivot into the internal network and access to a second system's administrative share and sample data.",
    relevance:"Understanding attack paths helps defenders prioritize exposed services, restrict file-share permissions, protect credentials, monitor lateral movement and reinforce security awareness. The exercise was performed in a controlled learning lab.",
    evidence:["Nmap surface-level and service scan screenshots","SMB share enumeration evidence","Lab session and pivoting configuration screenshots","Sample data access evidence and project report"],
    writeup:"PLACEHOLDER — add a lab report / write-up URL",
    repo:"PLACEHOLDER — add GitHub repository URL"
  },
  {
    id:"sql", number:"04", category:"SECURITY DATA INVESTIGATION", title:"Security Log Analysis with SQL",
    summary:"Used SQL filters to investigate login activity and retrieve employee records relevant to a simulated after-hours security review.",
    tools:["MariaDB","SQL"],
    why:"I completed this exercise to practise using structured queries to answer practical security and IT investigation questions.",
    objective:"Examine login attempts after business hours, review activity around a specified event date, identify logins from outside a specified country and retrieve employee groups for follow-up.",
    actions:["Queried the log_in_attempts table for failed attempts after 18:00; the exercise returned 19 records.","Used date filters to retrieve login attempts from 2022-05-08 and 2022-05-09; the exercise returned 75 records.","Used NOT and LIKE conditions to identify 144 login attempts from countries other than Mexico.","Queried employee records by department and office location, including Marketing employees in the East building and Finance or Sales employees.","Used AND, OR, NOT and LIKE operators to refine results from the employees table."],
    skills:["SQL querying","Filtering and pattern matching","Security log review","Data investigation","Attention to detail"],
    outcome:"Retrieved targeted login and employee records from two tables and documented how SQL conditions can narrow a dataset to answer security-related questions.",
    relevance:"Analysts use query skills to investigate authentication patterns, filter large datasets, identify unusual activity and support operational decisions with evidence.",
    evidence:["MariaDB query output for after-hours failed logins","Date-range and country-filter query results","Employee department and location query results","PLACEHOLDER — add screenshots or query notes"],
    writeup:"PLACEHOLDER — add a SQL investigation write-up URL",
    repo:"PLACEHOLDER — add GitHub repository URL"
  },
  {
    id:"linux", number:"05", category:"LINUX SECURITY", title:"Linux File Permissions & Access Control",
    summary:"Reviewed and modified Linux file and directory permissions to align access with a set of least-privilege requirements.",
    tools:["Linux","Bash","chmod","ls"],
    why:"I wanted practical experience reviewing filesystem permissions and applying access restrictions to protect organizational files.",
    objective:"Inspect the permissions of files and directories and update them to prevent unauthorized write or read access where required.",
    actions:["Used ls -la to inspect directory contents, hidden files and current permission settings.","Removed write permission for other users from a project file.","Adjusted group permissions on a restricted file so access was limited as requested.","Updated permissions on a hidden file to remove write access while preserving required read access.","Changed directory permissions so access to the drafts directory was restricted to the designated user."],
    skills:["Linux command line","Permission analysis","chmod","Least privilege","Access control"],
    outcome:"Updated file and directory permissions to match the exercise's access requirements and verified the changes using Linux listing commands.",
    relevance:"Correct filesystem permissions reduce unauthorized access, limit accidental modification and support least-privilege controls on Linux systems.",
    evidence:["ls -la directory inspection screenshot","chmod permission-change screenshots","Post-change permission verification","PLACEHOLDER — add a short technical note"],
    writeup:"PLACEHOLDER — add a Linux permissions write-up URL",
    repo:"PLACEHOLDER — add GitHub repository URL"
  }
];

const projectGrid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const modalClose = document.getElementById("modalClose");
let lastFocused = null;

function renderCards(){
  projectGrid.innerHTML = projects.map(project => `
    <article class="project-card" tabindex="0" role="button" aria-label="Open ${project.title} project details" data-project="${project.id}">
      <div class="project-card-top"><span class="project-index">CASE / ${project.number}</span><span class="project-category">${project.category}</span></div>
      <h3>${project.title}</h3>
      <p>${project.summary}</p>
      <div class="project-card-bottom"><div class="tool-chips">${project.tools.slice(0,3).map(tool=>`<span>${tool}</span>`).join("")}</div><span class="card-open" aria-hidden="true">↗</span></div>
    </article>`).join("");
}

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}

function openProject(id, trigger){
  const project = projects.find(item => item.id === id);
  if(!project) return;
  lastFocused = trigger || document.activeElement;
  const actions = project.actions.map(item=>`<li>${escapeHtml(item)}</li>`).join("");
  const skills = project.skills.map(item=>`<span>${escapeHtml(item)}</span>`).join("");
  const evidence = project.evidence.map((item,index)=>`
    <div class="evidence-placeholder">
      <b>EVIDENCE ${String(index+1).padStart(2,"0")}</b>
      <span>${escapeHtml(item)}</span>
      <code>SCREENSHOT / FILE PLACEHOLDER</code>
    </div>`).join("");
  modalContent.innerHTML = `
    <div class="modal-eyebrow">CASE STUDY / ${project.number} &nbsp;·&nbsp; ${escapeHtml(project.category)}</div>
    <h2 class="modal-title" id="modalTitle">${escapeHtml(project.title)}</h2>
    <p class="modal-summary">${escapeHtml(project.summary)}</p>
    <div class="modal-meta">${project.tools.map(tool=>`<span>${escapeHtml(tool)}</span>`).join("")}</div>
    <div class="detail-grid">
      <section class="detail-block"><h3>01 / Why I did this</h3><p>${escapeHtml(project.why)}</p></section>
      <section class="detail-block"><h3>02 / Objective</h3><p>${escapeHtml(project.objective)}</p></section>
      <section class="detail-block full"><h3>03 / What I did</h3><ul>${actions}</ul></section>
      <section class="detail-block"><h3>04 / Skills developed</h3><div class="tool-chips">${skills}</div></section>
      <section class="detail-block"><h3>05 / Outcome</h3><p>${escapeHtml(project.outcome)}</p></section>
      <section class="detail-block full"><h3>06 / Real-world relevance</h3><p>${escapeHtml(project.relevance)}</p></section>
      <section class="detail-block full"><h3>07 / Evidence &amp; documentation</h3><p>Evidence areas are provided below. Replace each placeholder with a screenshot, report or documentation file before publishing.</p><div class="evidence-grid">${evidence}</div></section>
    </div>
    <div class="modal-actions">
      <span class="placeholder-link">${escapeHtml(project.repo)}</span>
      <span class="placeholder-link">${escapeHtml(project.writeup)}</span>
      <span class="placeholder-link">PLACEHOLDER — add technical documentation URL</span>
    </div>
    <p class="modal-disclaimer">Only publish evidence you are authorized to share. Redact usernames, credentials, public IPs or other sensitive details where appropriate. Lab exercises should be clearly identified as lab work.</p>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeProject(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.classList.remove("modal-open");
  if(lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

projectGrid.addEventListener("click", event => {
  const card = event.target.closest("[data-project]");
  if(card) openProject(card.dataset.project, card);
});
projectGrid.addEventListener("keydown", event => {
  if((event.key === "Enter" || event.key === " ") && event.target.matches("[data-project]")){
    event.preventDefault();
    openProject(event.target.dataset.project, event.target);
  }
});
modalClose.addEventListener("click", closeProject);
modal.addEventListener("click", event => { if(event.target === modal) closeProject(); });
document.addEventListener("keydown", event => {
  if(event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded","false");
  menuToggle.setAttribute("aria-label","Open navigation");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderCards();
