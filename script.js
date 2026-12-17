"use strict";

const CASES = {
  "Money lost through UPI or bank": {
    s: [
      "Call 1930 immediately and give the transaction details.",
      "Call your bank on the number printed on your card or official app. Ask them to block the account, card or UPI and note the complaint number.",
      "Change your UPI PIN and banking password from a safe device.",
      "File a complaint at cybercrime.gov.in.",
      "Ignore anyone who asks for a fee or OTP to recover your money."
    ],
    e: [
      "Transaction ID / UTR number",
      "Bank SMS and statement entry",
      "Screenshots of chats or messages",
      "Caller's number or receiver's UPI ID"
    ]
  },
  "Social media or email hacked": {
    s: [
      "Use the official 'forgot password' or 'hacked account' option to recover it.",
      "Set a new, unique password and turn on two-step verification.",
      "Sign out of all other sessions and check recovery email and phone.",
      "Warn your contacts not to send money or click links from the account.",
      "Report it at cybercrime.gov.in."
    ],
    e: [
      "Profile link or email address",
      "Login alert emails",
      "Screenshots of posts or messages you did not send",
      "Time you lost access"
    ]
  },
  "Fake profile using my name or photo": {
    s: [
      "Do not argue with or pay the person behind the profile.",
      "Take screenshots, including the profile link, before it disappears.",
      "Report the profile as impersonation inside the app and ask friends to do the same.",
      "Tell family and friends it is fake.",
      "File a complaint at cybercrime.gov.in."
    ],
    e: [
      "Link to the fake profile",
      "Screenshots of profile and messages",
      "Link to your real profile"
    ]
  },
  "Threats, blackmail or harassment": {
    s: [
      "If you are in immediate danger, call 112.",
      "Do not pay or send anything more.",
      "Tell someone you trust so you are not handling this alone.",
      "Save the evidence, then block and report the account.",
      "File a complaint at cybercrime.gov.in or visit the nearest police station."
    ],
    e: [
      "Screenshots with date and time",
      "Phone numbers, usernames and profile links",
      "Payment details, if any"
    ]
  },
  "Phishing link or OTP scam": {
    s: [
      "Do not click any more links or download files from that message.",
      "If you entered your password or OTP, change your password and UPI PIN right away from an official app.",
      "Turn on two-factor authentication (2FA) on your email and bank apps.",
      "Block and report the sender number or email address.",
      "Report the scam at cybercrime.gov.in (or Chakshu on sancharsaathi.gov.in)."
    ],
    e: [
      "Full SMS, email or WhatsApp screenshot",
      "The suspicious link or domain name",
      "Sender phone number or email address"
    ]
  },
  "Malware or suspicious app installed": {
    s: [
      "Turn off Wi-Fi and mobile data immediately to stop remote access.",
      "Do not open banking or UPI apps on the infected device.",
      "Uninstall any unknown or recently installed APK/screen-sharing apps.",
      "Run a full scan with built-in Play Protect / Windows Defender or a trusted antivirus.",
      "Change important passwords from a separate, clean device."
    ],
    e: [
      "Name or screenshot of the suspicious app or APK",
      "Link or chat where the file was sent",
      "Any unauthorized transaction or SMS alerts"
    ]
  }
};

const $ = (id) => document.getElementById(id);

// --- Supabase Authentication ---
let authMode = "login";
let supabaseClient = null;

function isSupabaseConfigured() {
  const cfg = window.SUPABASE_CONFIG || {};
  return Boolean(
    window.supabase &&
      typeof window.supabase.createClient === "function" &&
      cfg.url &&
      cfg.anonKey &&
      !cfg.url.includes("YOUR_SUPABASE_URL") &&
      !cfg.anonKey.includes("YOUR_SUPABASE_ANON_KEY")
  );
}

function setAuthStatus(message, level = "risk-medium") {
  const el = $("auth-status");
  if (!message) {
    el.hidden = true;
    el.textContent = "";
    return;
  }
  el.className = `tool-output ${level}`;
  el.textContent = message;
  el.hidden = false;
}

function setAuthMode(mode) {
  authMode = mode;
  const isSignup = mode === "signup";
  $("auth-tab-login").setAttribute("aria-selected", String(!isSignup));
  $("auth-tab-signup").setAttribute("aria-selected", String(isSignup));
  $("auth-name-wrap").hidden = !isSignup;
  $("auth-heading").textContent = isSignup ? "Create your CyberSathi account" : "Sign in to CyberSathi";
  $("auth-submit").textContent = isSignup ? "Sign Up" : "Log In";
  $("auth-password").setAttribute("autocomplete", isSignup ? "new-password" : "current-password");
  setAuthStatus("");
}

function showDashboardForUser(user) {
  $("auth-section").hidden = true;
  $("app-shell").hidden = false;
  $("guest-bar").hidden = true;
  $("auth-user-bar").hidden = false;

  const displayName = user.user_metadata?.full_name?.trim() || user.email || "Authenticated User";
  $("user-badge").textContent = displayName;

  if (user.user_metadata?.full_name && !$("name").value.trim()) {
    $("name").value = user.user_metadata.full_name.trim();
  }
}

function showGuestDashboard() {
  $("auth-section").hidden = true;
  $("app-shell").hidden = false;
  $("auth-user-bar").hidden = true;
  $("guest-bar").hidden = false;
}

function showAuthGate() {
  $("app-shell").hidden = true;
  $("auth-user-bar").hidden = true;
  $("guest-bar").hidden = true;
  $("auth-section").hidden = false;
}

async function initAuth() {
  if (!isSupabaseConfigured()) {
    $("supabase-setup-note").hidden = false;
    showAuthGate();
    return;
  }

  $("supabase-setup-note").hidden = true;
  const { url, anonKey } = window.SUPABASE_CONFIG;
  supabaseClient = window.supabase.createClient(url, anonKey);

  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (!error && data?.session?.user) {
      showDashboardForUser(data.session.user);
    } else {
      showAuthGate();
    }
  } catch {
    showAuthGate();
  }

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    if (session?.user) {
      showDashboardForUser(session.user);
    } else if ($("guest-bar").hidden) {
      showAuthGate();
    }
  });
}

$("auth-tab-login").addEventListener("click", () => setAuthMode("login"));
$("auth-tab-signup").addEventListener("click", () => setAuthMode("signup"));

$("auth-pw-toggle").addEventListener("click", () => {
  const pwInput = $("auth-password");
  const isHidden = pwInput.type === "password";
  pwInput.type = isHidden ? "text" : "password";
  $("auth-pw-toggle").textContent = isHidden ? "Hide" : "Show";
  $("auth-pw-toggle").setAttribute("aria-pressed", String(isHidden));
});

$("guest-btn").addEventListener("click", () => {
  setAuthStatus("");
  showGuestDashboard();
});

$("open-auth-btn").addEventListener("click", () => {
  setAuthMode("login");
  showAuthGate();
});

$("logout-btn").addEventListener("click", async () => {
  if (supabaseClient) {
    await supabaseClient.auth.signOut();
  }
  $("auth-password").value = "";
  showAuthGate();
  setAuthStatus("You have signed out safely.", "risk-low");
});

$("auth-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  setAuthStatus("");

  if (!supabaseClient) {
    setAuthStatus(
      "Supabase is not configured yet. Add your Project URL and Anon Key in supabase-config.js, or use Guest Mode below.",
      "risk-high"
    );
    return;
  }

  const email = $("auth-email").value.trim();
  const password = $("auth-password").value;
  const fullName = $("auth-name").value.trim();

  if (!email || !email.includes("@")) {
    setAuthStatus("Please enter a valid email address.", "risk-medium");
    return;
  }
  if (password.length < 6) {
    setAuthStatus("Password must be at least 6 characters long.", "risk-medium");
    return;
  }

  const submitBtn = $("auth-submit");
  const originalLabel = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = authMode === "signup" ? "Creating account..." : "Signing in...";

  try {
    if (authMode === "signup") {
      const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin + window.location.pathname,
          data: { full_name: fullName || undefined }
        }
      });

      if (error) {
        setAuthStatus(error.message, "risk-high");
      } else if (data?.session?.user) {
        setAuthStatus("Account created! Signing you in...", "risk-low");
        showDashboardForUser(data.session.user);
      } else {
        setAuthStatus(
          "Account created! Check your email inbox for a verification link, then log in.",
          "risk-low"
        );
        setAuthMode("login");
      }
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        setAuthStatus(error.message, "risk-high");
      } else if (data?.session?.user) {
        showDashboardForUser(data.session.user);
      }
    }
  } catch {
    setAuthStatus("Network error connecting to Supabase. Please check your connection and try again.", "risk-high");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = originalLabel;
  }
});

initAuth();

// --- Tab navigation ---
const tabButtons = document.querySelectorAll("#app-shell .tabs .tab-btn");
const tabPanels = document.querySelectorAll('[role="tabpanel"]');

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.tab;
    tabButtons.forEach((b) => {
      b.setAttribute("aria-selected", String(b === btn));
    });
    tabPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  });
});

// --- Incident Help Desk ---
let selectedType = "";

Object.keys(CASES).forEach((caseTitle) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = caseTitle;
  button.setAttribute("aria-pressed", "false");

  button.addEventListener("click", () => {
    selectedType = caseTitle;
    [...$("types").children].forEach((b) => {
      b.setAttribute("aria-pressed", String(b === button));
    });

    const stepsList = $("steps");
    stepsList.innerHTML = "";
    CASES[caseTitle].s.forEach((stepText) => {
      const li = document.createElement("li");
      li.textContent = stepText;
      stepsList.appendChild(li);
    });

    const evidenceBox = $("evidence");
    evidenceBox.innerHTML = "";
    CASES[caseTitle].e.forEach((itemText) => {
      const label = document.createElement("label");
      label.className = "check";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";

      const span = document.createElement("span");
      span.textContent = itemText;

      label.appendChild(checkbox);
      label.appendChild(span);
      evidenceBox.appendChild(label);
    });

    $("result").hidden = false;
    $("draft-wrap").hidden = true;
    tallyEvidence();
  });

  $("types").appendChild(button);
});

function tallyEvidence() {
  const boxes = $("evidence").querySelectorAll('input[type="checkbox"]');
  const checkedCount = [...boxes].filter((cb) => cb.checked).length;
  $("count").textContent = `${checkedCount} of ${boxes.length} items saved`;
}

$("evidence").addEventListener("change", tallyEvidence);

$("make").addEventListener("click", () => {
  if (!selectedType) return;

  const val = (id) => $(id).value.trim() || "[fill in]";
  const amountRaw = $("amount").value.trim();
  const savedEvidence = [...$("evidence").querySelectorAll("label.check")]
    .filter((label) => label.querySelector("input").checked)
    .map((label) => `- ${label.textContent.trim()}`);

  $("draft").value = `To: The Officer-in-Charge, Cyber Crime Cell

Subject: Complaint regarding ${selectedType.toLowerCase()}

Respected Sir/Madam,

My name is ${val("name")}. I wish to report an incident that took place on ${val("when")}.

Details: ${val("story")}
Amount lost: ${amountRaw ? "₹" + amountRaw : "Not applicable"}
Reference (transaction ID / link / number): ${val("ref")}

Evidence available:
${savedEvidence.join("\n") || "[list your evidence]"}

I request you to register my complaint and take necessary action.

Yours faithfully,
${val("name")}`;

  $("draft-wrap").hidden = false;
  $("copy").textContent = "Copy draft";
});

$("clear-form").addEventListener("click", () => {
  ["name", "when", "amount", "ref", "story"].forEach((id) => {
    $(id).value = "";
  });
  $("draft").value = "";
  $("draft-wrap").hidden = true;
});

$("copy").addEventListener("click", async () => {
  const text = $("draft").value;
  try {
    await navigator.clipboard.writeText(text);
    $("copy").textContent = "Copied!";
  } catch {
    $("draft").select();
    $("copy").textContent = document.execCommand("copy")
      ? "Copied!"
      : "Press Ctrl+C to copy";
  }
});

$("download").addEventListener("click", () => {
  const content = $("draft").value;
  if (!content) return;

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "cyber-complaint-draft.txt";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

$("print-draft").addEventListener("click", () => {
  window.print();
});

// --- Tool 1: Basic Suspicious Link & Scam Message Checker ---
const SHORTENER_DOMAINS = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "is.gd",
  "cutt.ly",
  "rb.gy"
];

const SCAM_PHRASES = [
  "account blocked",
  "account suspended",
  "kyc update",
  "verify your kyc",
  "share otp",
  "send otp",
  "urgent",
  "within 24 hours",
  "lottery",
  "won prize",
  "electricity bill",
  "click here to claim",
  "refund",
  "apk"
];

function analyzeTextOrUrl(rawInput) {
  const flags = [];
  const lower = rawInput.toLowerCase();

  if (/\bhttp:\/\//i.test(rawInput)) {
    flags.push("Uses unencrypted http:// instead of https://.");
  }
  if (/https?:\/\/\d{1,3}(?:\.\d{1,3}){3}/i.test(rawInput)) {
    flags.push("Link uses a raw IP address instead of a real domain name.");
  }
  if (/https?:\/\/[^\s]*@/i.test(rawInput)) {
    flags.push("Link contains '@' which can hide the true destination website.");
  }
  if (SHORTENER_DOMAINS.some((domain) => lower.includes(domain))) {
    flags.push("Contains a shortened URL that hides the final destination.");
  }
  if (/\.(xyz|top|click|loan|gq|tk|ml)\b/i.test(lower)) {
    flags.push("Uses a high-risk or commonly abused top-level domain.");
  }

  const matchedPhrases = SCAM_PHRASES.filter((phrase) => lower.includes(phrase));
  if (matchedPhrases.length > 0) {
    flags.push(
      `Contains common scam/urgency wording: ${matchedPhrases
        .map((p) => `"${p}"`)
        .join(", ")}.`
    );
  }

  if (/[\u0400-\u04FF]/.test(rawInput)) {
    flags.push("Contains non-Latin lookalike characters (possible homograph trick).");
  }

  return flags;
}

$("scan-sample").addEventListener("click", () => {
  $("scan-input").value =
    "URGENT: Your bank account blocked today! Complete KYC update within 24 hours at http://198.51.100.24/verify or bit.ly/kyc-fix";
  $("scan-btn").click();
});

$("scan-btn").addEventListener("click", () => {
  const input = $("scan-input").value.trim();
  const output = $("scan-output");
  output.innerHTML = "";

  if (!input) {
    output.className = "tool-output risk-medium";
    output.textContent = "Please paste a link or message first.";
    output.hidden = false;
    return;
  }

  const flags = analyzeTextOrUrl(input);
  const heading = document.createElement("strong");

  if (flags.length >= 2) {
    output.className = "tool-output risk-high";
    heading.textContent = `High Risk (${flags.length} red flags found)`;
  } else if (flags.length === 1) {
    output.className = "tool-output risk-medium";
    heading.textContent = "Caution (1 red flag found)";
  } else {
    output.className = "tool-output risk-low";
    heading.textContent = "No obvious basic red flags detected";
  }

  output.appendChild(heading);

  if (flags.length > 0) {
    const list = document.createElement("ul");
    list.className = "tips-list";
    flags.forEach((flag) => {
      const li = document.createElement("li");
      li.textContent = flag;
      list.appendChild(li);
    });
    output.appendChild(list);
  } else {
    const note = document.createElement("p");
    note.textContent =
      "Note: A basic rule check cannot guarantee safety. Always verify official websites and sender identity directly.";
    output.appendChild(note);
  }

  output.hidden = false;
});

// --- Tool 2: Basic Password Strength Checker ---
const COMMON_WEAK = ["password", "123456", "12345678", "qwerty", "admin", "letmein", "india123"];

$("pw-toggle").addEventListener("click", () => {
  const pwInput = $("pw-input");
  const isHidden = pwInput.type === "password";
  pwInput.type = isHidden ? "text" : "password";
  $("pw-toggle").textContent = isHidden ? "Hide" : "Show";
  $("pw-toggle").setAttribute("aria-pressed", String(isHidden));
});

$("pw-input").addEventListener("input", () => {
  const pw = $("pw-input").value;
  const meter = $("pw-meter");
  const label = $("pw-label");
  const tipsList = $("pw-tips");
  tipsList.innerHTML = "";

  if (!pw) {
    meter.style.width = "0%";
    label.textContent = "Strength: Waiting for input";
    return;
  }

  let score = 0;
  const tips = [];

  if (pw.length >= 8) score += 1;
  else tips.push("Use at least 8 characters (12+ is much safer).");

  if (pw.length >= 12) score += 1;

  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score += 1;
  else tips.push("Mix uppercase and lowercase letters.");

  if (/\d/.test(pw)) score += 1;
  else tips.push("Include at least one number.");

  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  else tips.push("Add a special symbol (e.g. ! @ # $).");

  const lowerPw = pw.toLowerCase();
  if (COMMON_WEAK.some((weak) => lowerPw.includes(weak))) {
    score = Math.min(score, 1);
    tips.unshift("Avoid common words or sequences like 'password' or '123456'.");
  }

  const levels = [
    { min: 0, text: "Very Weak", pct: "20%", color: "#f43f5e" },
    { min: 2, text: "Weak", pct: "40%", color: "#fb7185" },
    { min: 3, text: "Fair", pct: "60%", color: "#f59e0b" },
    { min: 4, text: "Good", pct: "80%", color: "#22d3ee" },
    { min: 5, text: "Strong", pct: "100%", color: "#10b981" }
  ];

  let current = levels[0];
  levels.forEach((lvl) => {
    if (score >= lvl.min) current = lvl;
  });

  meter.style.width = current.pct;
  meter.style.backgroundColor = current.color;
  label.textContent = `Strength: ${current.text}`;

  tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
});
