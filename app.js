const alerts = [
  {
    id: "INC-2401",
    time: "08:14",
    severity: "critical",
    title: "Multiple failed logins followed by success",
    type: "Brute force",
    asset: "WIN-LAB-02",
    user: "a.patel",
    status: "open",
    risk: 94,
    sourceIp: "185.199.109.44",
    mitre: "T1110 - Brute Force",
    action: "Reset the user password, confirm MFA status, and review sign-in locations.",
    evidence: "37 failed logins in 9 minutes, then one successful login from a new country."
  },
  {
    id: "INC-2402",
    time: "08:52",
    severity: "high",
    title: "Suspicious PowerShell command",
    type: "Endpoint",
    asset: "WIN-LAB-05",
    user: "student.lab",
    status: "investigating",
    risk: 82,
    sourceIp: "10.10.4.18",
    mitre: "T1059.001 - PowerShell",
    action: "Collect process tree, isolate the endpoint if command activity continues.",
    evidence: "Encoded PowerShell execution with hidden window flag."
  },
  {
    id: "INC-2403",
    time: "09:20",
    severity: "medium",
    title: "New administrator account created",
    type: "Identity",
    asset: "DC-STUDENT-01",
    user: "svc_backup",
    status: "open",
    risk: 68,
    sourceIp: "10.10.1.5",
    mitre: "T1136 - Create Account",
    action: "Verify change ticket, disable the account if unauthorized.",
    evidence: "Account added to local administrators group outside maintenance window."
  },
  {
    id: "INC-2404",
    time: "10:05",
    severity: "medium",
    title: "Potential phishing link opened",
    type: "Email",
    asset: "MAIL-GW-01",
    user: "r.sharma",
    status: "open",
    risk: 61,
    sourceIp: "203.0.113.19",
    mitre: "T1566 - Phishing",
    action: "Check mailbox rules, revoke sessions, and run URL analysis.",
    evidence: "User clicked a newly registered domain from an external sender."
  },
  {
    id: "INC-2405",
    time: "10:41",
    severity: "low",
    title: "Outdated browser detected",
    type: "Vulnerability",
    asset: "LIB-PC-11",
    user: "guest",
    status: "resolved",
    risk: 28,
    sourceIp: "10.10.7.22",
    mitre: "T1203 - Exploitation for Client Execution",
    action: "Update browser and confirm auto-update policy.",
    evidence: "Browser version is 18 releases behind current stable channel."
  },
  {
    id: "INC-2406",
    time: "11:18",
    severity: "high",
    title: "Large outbound transfer",
    type: "Network",
    asset: "FILE-LAB-01",
    user: "m.khan",
    status: "investigating",
    risk: 79,
    sourceIp: "198.51.100.73",
    mitre: "T1041 - Exfiltration Over C2 Channel",
    action: "Review destination reputation, check file access logs, and block if unapproved.",
    evidence: "2.4 GB sent to an unknown cloud host in 14 minutes."
  },
  {
    id: "INC-2407",
    time: "12:02",
    severity: "medium",
    title: "Repeated blocked port scans",
    type: "Firewall",
    asset: "EDGE-FW-01",
    user: "system",
    status: "resolved",
    risk: 44,
    sourceIp: "45.33.32.156",
    mitre: "T1046 - Network Service Discovery",
    action: "Keep block rule active and watch for new source rotation.",
    evidence: "312 denied connection attempts against SSH, RDP, and SMB."
  }
];

const assetHealth = [
  { name: "WIN-LAB-02", type: "Endpoint", state: "Review", score: 74 },
  { name: "WIN-LAB-05", type: "Endpoint", state: "Watch", score: 69 },
  { name: "DC-STUDENT-01", type: "Identity", state: "Healthy", score: 88 },
  { name: "MAIL-GW-01", type: "Email", state: "Review", score: 71 },
  { name: "FILE-LAB-01", type: "Server", state: "Watch", score: 63 },
  { name: "EDGE-FW-01", type: "Network", state: "Healthy", score: 91 }
];

const simulatedTemplates = [
  {
    severity: "high",
    title: "Impossible travel sign-in",
    type: "Identity",
    asset: "SSO-LAB-01",
    user: "n.rao",
    risk: 84,
    sourceIp: "91.219.236.12",
    mitre: "T1078 - Valid Accounts",
    action: "Force password reset and revoke active sessions.",
    evidence: "Two successful sign-ins from distant locations within 11 minutes."
  },
  {
    severity: "medium",
    title: "Suspicious archive downloaded",
    type: "Web Proxy",
    asset: "WIN-LAB-03",
    user: "v.singh",
    risk: 57,
    sourceIp: "172.67.44.21",
    mitre: "T1204 - User Execution",
    action: "Scan downloaded file and review browser history.",
    evidence: "Password-protected ZIP downloaded from a low-reputation domain."
  },
  {
    severity: "critical",
    title: "Ransomware-like file rename burst",
    type: "Endpoint",
    asset: "FILE-LAB-02",
    user: "unknown",
    risk: 97,
    sourceIp: "10.10.8.9",
    mitre: "T1486 - Data Encrypted for Impact",
    action: "Isolate host, preserve evidence, and start incident response playbook.",
    evidence: "1,204 files renamed in 4 minutes with unknown extension."
  }
];

let selectedAlertId = alerts[0].id;

const severityFilter = document.getElementById("severityFilter");
const statusFilter = document.getElementById("statusFilter");
const searchInput = document.getElementById("searchInput");
const tableBody = document.getElementById("alertTable");

function severityLabel(severity) {
  return `<span class="severity-badge ${severity}">${severity}</span>`;
}

function statusLabel(status) {
  return `<span class="status-badge ${status}">${status}</span>`;
}

function riskClass(value) {
  if (value >= 75) return "risk-high";
  if (value >= 45) return "risk-medium";
  return "risk-low";
}

function filteredAlerts() {
  const severity = severityFilter.value;
  const status = statusFilter.value;
  const query = searchInput.value.trim().toLowerCase();

  return alerts.filter((alert) => {
    const matchesSeverity = severity === "all" || alert.severity === severity;
    const matchesStatus = status === "all" || alert.status === status;
    const searchable = `${alert.id} ${alert.title} ${alert.type} ${alert.asset} ${alert.user} ${alert.sourceIp}`.toLowerCase();
    const matchesSearch = !query || searchable.includes(query);
    return matchesSeverity && matchesStatus && matchesSearch;
  });
}

function renderTable() {
  const rows = filteredAlerts();
  tableBody.innerHTML = rows.map((alert) => `
    <tr data-id="${alert.id}" class="${alert.id === selectedAlertId ? "selected" : ""}">
      <td>${alert.time}</td>
      <td>${severityLabel(alert.severity)}</td>
      <td>
        <div class="alert-title">
          <strong>${alert.title}</strong>
          <span>${alert.id} · ${alert.type}</span>
        </div>
      </td>
      <td>${alert.asset}</td>
      <td>${alert.user}</td>
      <td>${statusLabel(alert.status)}</td>
      <td>
        <div class="risk-meter">
          <strong>${alert.risk}</strong>
          <div class="risk-bar"><span class="${riskClass(alert.risk)}" style="width:${alert.risk}%"></span></div>
        </div>
      </td>
    </tr>
  `).join("");

  tableBody.querySelectorAll("tr").forEach((row) => {
    row.addEventListener("click", () => {
      selectedAlertId = row.dataset.id;
      renderAll();
    });
  });
}

function selectedAlert() {
  return alerts.find((alert) => alert.id === selectedAlertId) || alerts[0];
}

function renderDetail() {
  const alert = selectedAlert();
  const severityBadge = document.getElementById("detailSeverity");
  document.getElementById("detailTitle").textContent = alert.title;
  severityBadge.className = `severity-badge ${alert.severity}`;
  severityBadge.textContent = alert.severity;
  document.getElementById("detailIp").textContent = alert.sourceIp;
  document.getElementById("detailMitre").textContent = alert.mitre;
  document.getElementById("detailAction").textContent = alert.action;
  document.getElementById("detailEvidence").textContent = alert.evidence;
}

function renderMetrics() {
  const openAlerts = alerts.filter((alert) => alert.status !== "resolved").length;
  const highAlerts = alerts.filter((alert) => ["critical", "high"].includes(alert.severity) && alert.status !== "resolved").length;
  const resolvedAlerts = alerts.filter((alert) => alert.status === "resolved").length;
  const meanRisk = Math.round(alerts.reduce((sum, alert) => sum + alert.risk, 0) / alerts.length);

  document.getElementById("openAlerts").textContent = openAlerts;
  document.getElementById("highAlerts").textContent = highAlerts;
  document.getElementById("resolvedAlerts").textContent = resolvedAlerts;
  document.getElementById("meanRisk").textContent = meanRisk;
  document.getElementById("lastUpdated").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function setupCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width: rect.width, height: rect.height };
}

function renderSeverityChart() {
  const canvas = document.getElementById("severityChart");
  const { ctx, width, height } = setupCanvas(canvas);
  const counts = ["critical", "high", "medium", "low"].map((severity) => ({
    severity,
    count: alerts.filter((alert) => alert.severity === severity).length
  }));
  const colors = { critical: "#7f1d1d", high: "#b91c1c", medium: "#b45309", low: "#15803d" };
  const max = Math.max(...counts.map((item) => item.count), 1);
  const barWidth = Math.max(34, (width - 80) / counts.length - 24);

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#334155";
  ctx.font = "12px Segoe UI, sans-serif";

  counts.forEach((item, index) => {
    const x = 34 + index * (barWidth + 24);
    const barHeight = (height - 78) * (item.count / max);
    const y = height - 42 - barHeight;

    ctx.fillStyle = colors[item.severity];
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.fillStyle = "#18212f";
    ctx.textAlign = "center";
    ctx.fillText(String(item.count), x + barWidth / 2, y - 8);
    ctx.fillStyle = "#637085";
    ctx.fillText(item.severity, x + barWidth / 2, height - 18);
  });
}

function renderTrendChart() {
  const canvas = document.getElementById("trendChart");
  const { ctx, width, height } = setupCanvas(canvas);
  const values = [2, 3, 2, 4, 5, 3, 6, 5, 7, 4, 6, alerts.length];
  const max = Math.max(...values);
  const left = 28;
  const bottom = height - 34;
  const usableWidth = width - 56;
  const usableHeight = height - 64;

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i += 1) {
    const y = 22 + i * (usableHeight / 3);
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();
  }

  ctx.beginPath();
  values.forEach((value, index) => {
    const x = left + index * (usableWidth / (values.length - 1));
    const y = bottom - (value / max) * usableHeight;
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.stroke();

  values.forEach((value, index) => {
    const x = left + index * (usableWidth / (values.length - 1));
    const y = bottom - (value / max) * usableHeight;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function renderTimeline() {
  const timeline = alerts
    .slice()
    .sort((left, right) => right.risk - left.risk)
    .slice(0, 5)
    .map((alert) => `
      <li>
        <strong>${alert.time} · ${alert.title}</strong>
        <span>${alert.asset} · ${alert.status} · Risk ${alert.risk}</span>
      </li>
    `)
    .join("");
  document.getElementById("timelineList").innerHTML = timeline;
}

function renderAssets() {
  document.getElementById("assetGrid").innerHTML = assetHealth.map((asset) => `
    <article class="asset">
      <strong>${asset.name}</strong>
      <span>${asset.type} · ${asset.state}</span>
      <div class="risk-meter">
        <strong>${asset.score}</strong>
        <div class="risk-bar"><span class="${riskClass(100 - asset.score)}" style="width:${asset.score}%"></span></div>
      </div>
    </article>
  `).join("");
}

function renderAll() {
  renderMetrics();
  renderTable();
  renderDetail();
  renderSeverityChart();
  renderTrendChart();
  renderTimeline();
  renderAssets();
}

function updateSelectedStatus(status) {
  const alert = selectedAlert();
  alert.status = status;
  renderAll();
}

document.getElementById("investigateBtn").addEventListener("click", () => updateSelectedStatus("investigating"));
document.getElementById("resolveBtn").addEventListener("click", () => updateSelectedStatus("resolved"));

document.getElementById("simulateBtn").addEventListener("click", () => {
  const template = simulatedTemplates[Math.floor(Math.random() * simulatedTemplates.length)];
  const now = new Date();
  const nextAlert = {
    ...template,
    id: `INC-${2400 + alerts.length + 1}`,
    time: now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    status: "open"
  };
  alerts.unshift(nextAlert);
  selectedAlertId = nextAlert.id;
  renderAll();
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(alerts, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "student-soc-alerts.json";
  link.click();
  URL.revokeObjectURL(url);
});

[severityFilter, statusFilter, searchInput].forEach((control) => {
  control.addEventListener("input", renderTable);
});

window.addEventListener("resize", () => {
  renderSeverityChart();
  renderTrendChart();
});

renderAll();
