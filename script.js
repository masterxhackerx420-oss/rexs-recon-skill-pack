const skills = [
  // OSINT (10)
  { id: "brand-impersonation-watch", category: "osint", summary: "Look for lookalike domains and public pages using your brand so your team can send them to the registrar or the host." },
  { id: "breach-awareness-for-your-domain", category: "osint", summary: "Track public breach notifications that name a domain you operate, and route them to your identity team." },
  { id: "certificate-transparency-subdomains", category: "osint", summary: "Collect hostnames published in certificate transparency logs for a domain you own." },
  { id: "document-metadata-review", category: "osint", summary: "Check metadata in public documents your organization publishes for internal hostnames, accounts, and software versions." },
  { id: "google-dorks-osint", category: "osint", summary: "Use ordinary search queries to find publicly indexed documents and hostnames for an organization you are allowed to assess." },
  { id: "job-posting-tech-stack", category: "osint", summary: "Read your organization's public job posts to list technologies that should be on the patch and asset inventory." },
  { id: "public-code-search", category: "osint", summary: "Search public code for your domains and hostnames, and report file paths that expose them." },
  { id: "public-github-exposure", category: "osint", summary: "List public repositories for your GitHub org and, only if you opt in with a token, file paths that look like committed secrets." },
  { id: "wayback-historical-surface", category: "osint", summary: "List historical URLs the Internet Archive has stored for a site you own." },
  { id: "whois-rdap-lookup", category: "osint", summary: "Read public registration data for a domain you administer and confirm registrar, status, and nameservers." },

  // RECON (11)
  { id: "cookie-flag-review", category: "recon", summary: "Record Secure, HttpOnly, and SameSite on cookies a site you own sets, without storing cookie values." },
  { id: "cors-misconfig-detect", category: "recon", summary: "Send one canary Origin to a site you own and report whether the response reflects it." },
  { id: "dangling-cname-audit", category: "recon", summary: "Report DNS aliases on your zones whose targets no longer resolve, without trying to claim those names." },
  { id: "directory-listing-detect", category: "recon", summary: "Check a few URLs you already know for an open directory index, and report the URL if you find one." },
  { id: "dns-enumeration-passive", category: "recon", summary: "Collect published DNS records for names you already know, using DNS-over-HTTPS and no zone brute force." },
  { id: "http-security-headers", category: "recon", summary: "Record common browser-protection headers on a response from a site you own, and list the ones that are missing." },
  { id: "js-surface-mapping", category: "recon", summary: "Read public HTML and same-host scripts and list the paths and URLs they mention." },
  { id: "redirect-parameter-inventory", category: "recon", summary: "List parameter names in your public front end that look like they carry a redirect, so developers can review them." },
  { id: "robots-sitemap-inventory", category: "recon", summary: "Read robots.txt and sitemap.xml on a site you own and list the paths they advertise." },
  { id: "tech-fingerprint-passive", category: "recon", summary: "Note the server, framework, and library names a site you own already sends to every visitor." },
  { id: "tls-posture-review", category: "recon", summary: "Record certificate expiry, issuer, names, and the negotiated protocol for a host you operate." },

  // INFRA (9)
  { id: "asn-infrastructure-mapping", category: "infra", summary: "Read the public routing picture for an ASN or address your organization announces." },
  { id: "bgp-irr-consistency", category: "infra", summary: "Compare prefixes your ASN announces in public data with the route objects your network team says are registered." },
  { id: "blocklist-self-check", category: "infra", summary: "See whether mail or web addresses you operate are listed on public DNS blocklists." },
  { id: "caa-record-review", category: "infra", summary: "Read DNS CAA records for a domain you own and compare them with the certificate authorities you actually use." },
  { id: "cloud-cname-inventory", category: "infra", summary: "List your CNAMEs that point at major cloud and SaaS hosts so those aliases have an owner." },
  { id: "email-auth-dns", category: "infra", summary: "Record SPF, DKIM, and DMARC for a domain you send mail from, using public DNS only." },
  { id: "kev-watch", category: "infra", summary: "Match products you run against the public CISA Known Exploited Vulnerabilities catalog and open patch tickets." },
  { id: "mail-flow-dns", category: "infra", summary: "Record MX, MTA-STS, and TLS reporting records for a domain you send or receive mail on." },
  { id: "nameserver-delegation-review", category: "infra", summary: "Compare the nameservers your registrar publishes with the ones that actually answer for a domain you own." },

  // META (5)
  { id: "evidence-handling", category: "meta", summary: "Store command output so a review can be repeated, and keep secrets out of git and out of tickets." },
  { id: "recon-playbook", category: "meta", summary: "Run the pack in order on an authorized scope, from permission through evidence and a report." },
  { id: "reporting-pack", category: "meta", summary: "Write findings as observation, evidence, and owner action, without exploit narrative." },
  { id: "scope-and-authorization", category: "meta", summary: "Write down who asked for the review, which names are included, and which activities are out of bounds." },
  { id: "skill-authoring", category: "meta", summary: "Add a skill that passes the catalog validator and stays inside defensive OSINT." },

  // CHAINS (3)
  { id: "domain-footprint-chain", category: "chains", summary: "Walk one in-scope domain from registration data through DNS, certificate names, and mail policy." },
  { id: "exposure-review-chain", category: "chains", summary: "Review one web origin and one GitHub org you own for public exposure, then report." },
  { id: "new-asset-onboarding-chain", category: "chains", summary: "Baseline a domain your organization just acquired before anyone points production traffic at it." }
];

const counts = {
  all: skills.length,
  osint: skills.filter(s => s.category === "osint").length,
  recon: skills.filter(s => s.category === "recon").length,
  infra: skills.filter(s => s.category === "infra").length,
  meta: skills.filter(s => s.category === "meta").length,
  chains: skills.filter(s => s.category === "chains").length
};

function renderFilters() {
  const container = document.getElementById("filters");
  const cats = [
    { key: "all", label: "All" },
    { key: "osint", label: "OSINT" },
    { key: "recon", label: "Recon" },
    { key: "infra", label: "Infra" },
    { key: "meta", label: "Meta" },
    { key: "chains", label: "Chains" }
  ];
  container.innerHTML = cats.map(c => `
    <button class="filter-chip ${c.key === 'all' ? 'active' : ''}" data-cat="${c.key}">
      ${c.label} (${counts[c.key]})
    </button>
  `).join("");

  container.querySelectorAll(".filter-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".filter-chip").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.dataset.cat;
      renderSkills();
    });
  });
}

let currentCategory = "all";
let currentSearch = "";

function renderSkills() {
  const grid = document.getElementById("skill-grid");
  const filtered = skills.filter(s => {
    const catMatch = currentCategory === "all" || s.category === currentCategory;
    const searchMatch = !currentSearch || 
      s.id.toLowerCase().includes(currentSearch) || 
      s.summary.toLowerCase().includes(currentSearch);
    return catMatch && searchMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:2rem;">No skills match your filters.</p>';
    return;
  }

  grid.innerHTML = filtered.map(s => {
    const url = `https://github.com/masterxhackerx420-oss/rex-recon-skill-pack/blob/main/${s.category}/${s.id}/SKILL.md`;
    return `
      <a href="${url}" class="skill-card" target="_blank" rel="noopener">
        <div class="skill-id">${s.id}</div>
        <span class="badge badge-${s.category}">${s.category}</span>
        <div class="skill-summary">${s.summary}</div>
      </a>
    `;
  }).join("");
}

function setupTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panes = document.querySelectorAll(".tab-pane");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      panes.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

function setupCopy() {
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.target;
      const code = document.getElementById(targetId).textContent;
      try {
        await navigator.clipboard.writeText(code);
        const original = btn.textContent;
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove("copied");
        }, 2000);
      } catch (e) {
        btn.textContent = "Failed";
        setTimeout(() => btn.textContent = "Copy", 2000);
      }
    });
  });
}

document.getElementById("search").addEventListener("input", (e) => {
  currentSearch = e.target.value.toLowerCase().trim();
  renderSkills();
});

renderFilters();
renderSkills();
setupTabs();
setupCopy();