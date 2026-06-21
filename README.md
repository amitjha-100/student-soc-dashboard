# Student SOC Dashboard

A clean, browser-based **Security Operations Center (SOC) dashboard** for cybersecurity students. The project simulates real blue-team alert monitoring workflows without using live attack data, external APIs, or unsafe network activity.

It is built with only **HTML, CSS, and JavaScript**, so it runs directly in the browser and is easy to upload to GitHub Pages.

## Project Preview

The dashboard includes SOC-style metrics, alert triage, severity charts, incident details, MITRE ATT&CK mapping, and simulated alerts for practice.

## Features

- SOC overview cards for open alerts, high-severity alerts, mean risk, and resolved cases
- Security alert queue with severity, status, asset, user, and risk score
- Search and filter controls for alert investigation
- Incident detail panel with source IP, evidence, MITRE ATT&CK technique, and recommended response
- Interactive **Investigate** and **Resolve** actions
- Simulated alert generator for training scenarios
- JSON export of alert data
- Canvas-based severity and trend charts
- Responsive layout for desktop and mobile screens
- No backend, database, API key, or package installation required

## Tech Stack

- HTML5
- CSS3
- JavaScript
- Canvas API

## How to Run

Download or clone the project, then open:

```text
index.html
```

No setup is required.

## GitHub Pages Deployment

After uploading the project to GitHub:

1. Open the repository settings.
2. Go to **Pages**.
3. Choose **Deploy from a branch**.
4. Select branch: `main`.
5. Select folder: `/root`.
6. Save.

Your live site will look like:

```text
https://YOUR_USERNAME.github.io/student-soc-dashboard/
```

## Example Use Cases

- Cybersecurity student portfolio project
- Blue-team/SOC lab demonstration
- Incident response workflow practice
- College mini project or final-year project module
- Beginner-friendly frontend cybersecurity project

## Simulated Alert Types

The sample dashboard includes alerts such as:

- Brute force login attempts
- Suspicious PowerShell execution
- New administrator account creation
- Potential phishing link activity
- Outdated browser detection
- Large outbound transfer
- Repeated blocked port scans
- Ransomware-like file rename bursts

## Skills Demonstrated

- SOC alert triage
- Incident prioritization
- MITRE ATT&CK awareness
- Risk scoring concepts
- Security dashboard UI design
- Frontend development
- JSON data handling
- Responsive web layout

## Repository Structure

```text
student-soc-dashboard/
├── index.html
├── styles.css
├── app.js
├── README.md
├── LICENSE
├── SECURITY.md
├── CONTRIBUTING.md
├── CHANGELOG.md
├── GITHUB_UPLOAD_STEPS.md
└── .gitignore
```

## Safety Note

This project uses simulated security events only. It does not scan real systems, collect real logs, attack networks, or connect to external services.

## Future Improvements

- Add localStorage so alert status remains saved after refresh
- Add CSV export
- Add separate playbooks for phishing, brute force, malware, and data exfiltration
- Add login and analyst roles
- Add dark/light theme toggle
- Connect to a lab SIEM such as Wazuh or Splunk
- Add a Flask or FastAPI backend

## License

This project is licensed under the MIT License.
