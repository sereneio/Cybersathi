# Cyber Help Desk — Basic Cybersecurity Project

A beginner-friendly, **100% client-side** cybersecurity awareness and incident-response web project built with plain HTML, CSS, and JavaScript.

> **Disclaimer:** This is a **basic student cybersecurity project** for awareness and educational demonstration. It is **not** an official government portal. Nothing typed into the browser is saved, logged, or sent to any server.

## Features

1. **Incident Help Desk (Step-by-Step Response)**
   - Guides users through 6 common cyber incidents:
     - Money lost through UPI or bank
     - Social media or email hacked
     - Fake profile using my name or photo
     - Threats, blackmail or harassment
     - Phishing link or OTP scam
     - Malware or suspicious app installed
   - Interactive **evidence checklist** with a live saved-items counter.
   - **Complaint draft generator** formatted for reporting at [cybercrime.gov.in](https://cybercrime.gov.in), with **Copy**, **Download (.txt)**, and **Print / Save PDF** options.
   - Quick emergency call links for India's Cyber Crime Helpline (**1930**) and Emergency (**112**).

2. **Basic Security Checks (Client-Side)**
   - **Suspicious Link & Scam Message Checker:** Scans URLs and text locally for common phishing indicators (unencrypted `http://`, raw IP addresses, `@` URL masking, URL shorteners, high-risk TLDs, urgency/OTP/KYC keywords, and homograph characters).
   - **Password Strength Checker:** Evaluates password length, character mix, and common weak patterns without storing or transmitting any input.

3. **Cyber Safety Basics**
   - Concise beginner guide covering OTP/PIN safety, phishing detection, 2FA + strong passphrases, and evidence preservation.

## Project Structure

```text
cyber-help-desk/
├── index.html   # Page structure, tabs, incident helper, and security tools
├── styles.css   # Responsive light/dark theme and print-ready draft styles
├── script.js    # Incident workflows, draft export, URL scanner, password checker
└── README.md    # Project overview and usage instructions
```

## How to Run

No installation, database, or build tools required:

1. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox).
2. Or serve it locally using VS Code Live Server / Python:
   ```powershell
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
