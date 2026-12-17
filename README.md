# CyberSathi — Cyber Help Desk

A cybersecurity awareness, authentication, and incident-response web project built with HTML, CSS, JavaScript, and **Supabase Auth**.

**Live Website:** [https://sereneio.github.io/Cybersathi/](https://sereneio.github.io/Cybersathi/)

> **Disclaimer:** This is a **basic student cybersecurity project** for awareness and educational demonstration. It is **not** an official government portal. Authentication is powered by Supabase Auth; incident checklists, link scans, password checks, and complaint drafts run locally in your browser.

## Features

1. **User Authentication (Supabase Auth Backend)**
   - **Sign Up & Log In** with email, password, and full name (`user_metadata`).
   - Persistent user session handling, password visibility toggle, sign-out flow, and an emergency **Guest Mode** bypass.
2. **Incident Help Desk (Step-by-Step Response)**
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
3. **Basic Security Checks (Client-Side)**
   - **Suspicious Link & Scam Message Checker:** Scans URLs and text locally for common phishing indicators (unencrypted `http://`, raw IP addresses, `@` URL masking, URL shorteners, high-risk TLDs, urgency/OTP/KYC keywords, and homograph characters).
   - **Password Strength Checker:** Evaluates password length, character mix, and common weak patterns without storing or transmitting any input.
4. **Cyber Safety Basics**
   - Concise beginner guide covering OTP/PIN safety, phishing detection, 2FA + strong passphrases, and evidence preservation.

## Project Structure

```text
cyber-help-desk/
├── index.html          # Auth screen, dashboard tabs, incident helper, and security tools
├── styles.css          # Cyber Dark Neon theme and print-ready draft styles
├── supabase-config.js  # Supabase Project URL and Publishable/Anon Key configuration
├── script.js           # Supabase Auth, incident workflows, URL scanner, password checker
└── README.md           # Project overview and setup instructions
```

## Connecting Your Supabase Backend

1. Create a free project at [supabase.com](https://supabase.com).
2. In your Supabase Dashboard, open **Project Settings → API** (or **Data API / API Keys**) and copy your **Project URL** and **Publishable / Anon Key** (never use the `service_role` secret key in frontend code).
3. Paste them into `supabase-config.js`:
   ```js
   window.SUPABASE_CONFIG = {
     url: "https://YOUR_PROJECT_REF.supabase.co",
     anonKey: "YOUR_SUPABASE_ANON_KEY"
   };
   ```
4. Under **Authentication → URL Configuration** in Supabase, add `https://sereneio.github.io/Cybersathi/` to **Site URL** / **Redirect URLs**. *(Optional for demos: under **Authentication → Providers → Email**, disable "Confirm email" if you want instant sign-up without email verification.)*
