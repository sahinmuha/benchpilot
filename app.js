const benchmarkData = {
  growth: [
    { name: "BenchPilot", type: "You", score: 78, delta: "+8 vs median", color: "#0f766e" },
    { name: "NorthstarIQ", type: "Competitor", score: 86, delta: "+16 vs median", color: "#2563eb" },
    { name: "RevScope", type: "Competitor", score: 72, delta: "+2 vs median", color: "#2563eb" },
    { name: "SignalForge", type: "Competitor", score: 64, delta: "-6 vs median", color: "#2563eb" },
    { name: "Top quartile", type: "Target", score: 91, delta: "stretch target", color: "#7c3aed" }
  ],
  sales: [
    { name: "BenchPilot", type: "You", score: 74, delta: "+4 vs median", color: "#0f766e" },
    { name: "NorthstarIQ", type: "Competitor", score: 82, delta: "+12 vs median", color: "#2563eb" },
    { name: "RevScope", type: "Competitor", score: 79, delta: "+9 vs median", color: "#2563eb" },
    { name: "SignalForge", type: "Competitor", score: 67, delta: "-3 vs median", color: "#2563eb" },
    { name: "Top quartile", type: "Target", score: 89, delta: "stretch target", color: "#7c3aed" }
  ],
  brand: [
    { name: "BenchPilot", type: "You", score: 69, delta: "-1 vs median", color: "#0f766e" },
    { name: "NorthstarIQ", type: "Competitor", score: 81, delta: "+11 vs median", color: "#2563eb" },
    { name: "RevScope", type: "Competitor", score: 76, delta: "+6 vs median", color: "#2563eb" },
    { name: "SignalForge", type: "Competitor", score: 71, delta: "+1 vs median", color: "#2563eb" },
    { name: "Top quartile", type: "Target", score: 88, delta: "stretch target", color: "#7c3aed" }
  ]
};

const segmentProfiles = {
  "mid-market": {
    score: 78,
    velocity: "+14%",
    winRate: "22%",
    churn: "Medium",
    pricing: "B+",
    summary: "Ahead of peer median, behind top quartile on conversion and review momentum."
  },
  enterprise: {
    score: 71,
    velocity: "+6%",
    winRate: "18%",
    churn: "Low",
    pricing: "A-",
    summary: "Strong enterprise pricing discipline, but slower deal velocity than direct competitors."
  },
  agency: {
    score: 83,
    velocity: "+21%",
    winRate: "29%",
    churn: "Medium",
    pricing: "B",
    summary: "High acquisition momentum with a packaging opportunity for retained advisory services."
  }
};

const recommendationsByFocus = {
  growth: [
    {
      title: "Rebuild the comparison page around switching triggers",
      copy: "Competitors mention migration speed 3x more often. Add proof around time-to-value, implementation lift, and first 30-day outcomes."
    },
    {
      title: "Launch a peer benchmark lead magnet",
      copy: "Your strongest gap is category education. Gate a benchmark calculator and route high-fit accounts into sales-assisted follow-up."
    },
    {
      title: "Move pricing proof above the fold",
      copy: "Win/loss patterns show price anxiety before demo. Lead with buyer outcomes, not feature depth."
    }
  ],
  retention: [
    {
      title: "Create a churn-risk benchmark for customer success",
      copy: "Expansion accounts show declining usage after month four. Trigger executive business reviews when adoption drops below peer median."
    },
    {
      title: "Package quarterly benchmark reports",
      copy: "Customers need board-ready evidence. Turn their private KPI data into a recurring value artifact."
    },
    {
      title: "Add renewal battlecards",
      copy: "Competitor mentions rise 42 days before renewal. Give CSMs objection handling tied to measured customer gains."
    }
  ],
  positioning: [
    {
      title: "Own the 'operator-grade benchmarking' phrase",
      copy: "The category is crowded with intelligence tools. Your wedge is turning benchmarks into workflow, not another passive dashboard."
    },
    {
      title: "Separate investor and operator messaging",
      copy: "Investors care about portfolio monitoring. Operators care about actions this quarter. Split pages and proof points."
    },
    {
      title: "Publish a transparent data confidence model",
      copy: "Benchmark trust is the buying blocker. Label each insight as observed, estimated, uploaded, or modeled."
    }
  ]
};

const timelineItems = [
  {
    time: "Today",
    title: "NorthstarIQ added AI-search visibility reporting",
    copy: "High-intent positioning shift. Update sales battlecard and discovery questions.",
    level: "high"
  },
  {
    time: "Yesterday",
    title: "RevScope changed entry pricing from $299 to $199",
    copy: "Likely testing lower-friction team adoption. Watch conversion claims and SMB campaigns.",
    level: "medium"
  },
  {
    time: "Mon",
    title: "Peer median demo conversion rose 3.8 points",
    copy: "The market is improving qualification speed. Your form-to-demo lag is the biggest drag.",
    level: "medium"
  },
  {
    time: "Fri",
    title: "Review sentiment improved around onboarding",
    copy: "Your onboarding proof is competitive. Use it more directly in late-stage deals.",
    level: "low"
  }
];

const mapPoints = [
  { label: "BenchPilot", x: 58, y: 49, kind: "own" },
  { label: "NorthstarIQ", x: 74, y: 70, kind: "competitor" },
  { label: "RevScope", x: 64, y: 60, kind: "competitor" },
  { label: "SignalForge", x: 42, y: 54, kind: "competitor" },
  { label: "Target", x: 82, y: 78, kind: "target" }
];

const benchmarkTable = document.querySelector("#benchmarkTable");
const positionMap = document.querySelector("#positionMap");
const recommendations = document.querySelector("#recommendations");
const timeline = document.querySelector("#timeline");
const toast = document.querySelector("#toast");
const segmentSelect = document.querySelector("#segmentSelect");
const focusSelect = document.querySelector("#focusSelect");

let toastTimer;

function renderBenchmark(metric = "growth") {
  benchmarkTable.innerHTML = benchmarkData[metric]
    .map((item) => {
      return `
        <article class="benchmark-row">
          <div class="company-name">
            <strong>${item.name}</strong>
            <span>${item.type}</span>
          </div>
          <div class="bar-track" aria-label="${item.name} score ${item.score}">
            <div class="bar-fill" style="--value: ${item.score}%; --bar-color: ${item.color}"></div>
          </div>
          <span class="score-pill">${item.score}</span>
          <span class="delta">${item.delta}</span>
        </article>
      `;
    })
    .join("");
}

function renderMap() {
  positionMap.innerHTML = `
    <span class="axis-label axis-y">Differentiation</span>
    <span class="axis-label axis-x">GTM strength</span>
  `;

  mapPoints.forEach((point) => {
    const dot = document.createElement("div");
    dot.className = `map-dot ${point.kind}`;
    dot.style.left = `${point.x}%`;
    dot.style.top = `${100 - point.y}%`;
    dot.innerHTML = `<span>${point.label}</span>`;
    positionMap.appendChild(dot);
  });
}

function renderRecommendations(focus = "growth") {
  recommendations.innerHTML = recommendationsByFocus[focus]
    .map((item, index) => {
      return `
        <article class="recommendation">
          <span class="rank">${index + 1}</span>
          <div>
            <h3>${item.title}</h3>
            <p>${item.copy}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTimeline() {
  timeline.innerHTML = timelineItems
    .map((item) => {
      return `
        <article class="timeline-item">
          <span class="time-chip">${item.time}</span>
          <div>
            <h3>${item.title}</h3>
            <p>${item.copy}</p>
          </div>
          <span class="signal-badge ${item.level}">${item.level}</span>
        </article>
      `;
    })
    .join("");
}

function updateProfile(segment) {
  const profile = segmentProfiles[segment];
  document.querySelector("#benchmarkScore").textContent = profile.score;
  document.querySelector("#velocityMetric").textContent = profile.velocity;
  document.querySelector("#winRateMetric").textContent = profile.winRate;
  document.querySelector("#churnMetric").textContent = profile.churn;
  document.querySelector("#pricingMetric").textContent = profile.pricing;
  document.querySelector("#scoreSummary").textContent = profile.summary;
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2600);
}

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segment").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderBenchmark(button.dataset.metric);
  });
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    showToast(`${button.textContent.trim()} workspace selected`);
  });
});

segmentSelect.addEventListener("change", (event) => {
  updateProfile(event.target.value);
  showToast("Benchmark peer group updated");
});

focusSelect.addEventListener("change", (event) => {
  renderRecommendations(event.target.value);
  showToast("AI recommendations recalculated");
});

document.querySelector("#regionSelect").addEventListener("change", () => {
  showToast("Regional benchmark filter applied");
});

document.querySelector("#refreshButton").addEventListener("click", () => {
  showToast("Benchmarks refreshed from connected market signals");
});

document.querySelector("#exportButton").addEventListener("click", () => {
  showToast("Board-ready benchmark report queued for export");
});

document.querySelector("#uploadButton").addEventListener("click", () => {
  showToast("KPI upload flow: CSV, CRM, and product analytics connectors");
});

renderBenchmark();
renderMap();
renderRecommendations();
renderTimeline();
