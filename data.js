const PROJECTS = {
  punjab: {
    kicker: "01 // POWER BI · POWER QUERY · PYTHON",
    title: "Punjab Air Quality (2017–2023)",
    summary:
      "8-station CPCB analysis testing whether Oct–Nov stubble-burning measures are enough, or if Punjab needs winter and year-round industrial controls.",
    stats: [
      { value: "15,708", label: "STATION-DAY ROWS" },
      { value: "51.92", label: "AVG PM2.5 (µG/M³)" },
      { value: "38.67%", label: "WINTER DAYS > 60" },
    ],
    sections: [
      {
        heading: "DATA & PIPELINE",
        body:
          "Merged 8 hourly CPCB station CSVs (PB001–PB008, Mar 2017–Mar 2023) in Power Query and aggregated them into daily station averages. Preserved 606 missing PM2.5 readings as nulls instead of zeros to prevent downward bias. Modeled as a Star Schema (Fact_AirQuality, Dim Stations, Dim Calendar) with DAX measures.",
      },
      {
        heading: "KEY FINDINGS",
        body:
          "Oct–Nov burning season averages 75.29 µg/m³ vs. 47.24 µg/m³ the rest of the year (+59.40%). Splitting the year into 3 periods reveals Winter (Dec–Feb) actually records the most days above the 60 µg/m³ limit (1,764 days / 38.67%), ahead of Oct–Nov (1,482 / 32.49%) and Mar–Sep (1,316 / 28.85%). Industrial cities average 62.67 µg/m³ (41.72% > 60); Mandi Gobindgarh (PB002) exceeds 60 even outside burning season, while NO₂ stays well below its 80 µg/m³ limit all year.",
      },
      {
        heading: "VERIFICATION & CROSS-CHECK",
        body:
          "Cross-checked AI-assisted statistical outputs directly against Power BI visuals. Core averages matched (e.g., 51.9 vs. 51.92; 75.3 vs. 75.29; 2020 avg 47.7 vs. 47.66), with only a 1-day rounding variance on total days > 60 µg/m³ (4,561 vs. 4,562).",
      },
      {
        heading: "LIMITATIONS & RECOMMENDATION",
        body:
          "No weather, traffic, or fire-count data is included, so causal attribution isn't possible. 2017 covers 3 stations (8 from 2018) and 2023 ends in March. Recommendation: extend seasonal controls across Oct–Feb and establish year-round industrial limits prioritized on Mandi Gobindgarh (PB002) and Ludhiana (PB003).",
      },
    ],
    links: [
      { label: "READ FULL REPORT (PDF) ↗", href: "assets/punjab-air-quality-analysis.pdf" },
      { label: "VIEW DASHBOARD IMAGE ↗", href: "assets/punjab-air-quality.jpeg" },
    ],
  },

  calculator: {
    kicker: "02 // HTML · CSS · JAVASCRIPT",
    title: "Retirement Savings Calculator",
    summary:
      "Client-side savings planner built to translate target goals and time horizons into an immediate monthly euro contribution.",
    stats: [
      { value: "3", label: "CORE INPUTS" },
      { value: "€", label: "INSTANT OUTPUT" },
      { value: "4.6", label: "BOOTSTRAP UI" },
    ],
    sections: [
      {
        heading: "HOW IT WORKS",
        body:
          "Accepts current savings, a retirement target, and a years-to-retirement selection. Clicking Calculate outputs the required monthly savings figure in euros, while Clear resets the form cleanly for quick comparisons.",
      },
      {
        heading: "WHAT I FOCUSED ON",
        body:
          "Clean vertical hierarchy, clear labels, fast browser-side math without page reloads, and keeping the interface uncluttered and usable across desktop and smaller screens.",
      },
    ],
    links: [
      { label: "VIEW SCREENSHOT ↗", href: "assets/retirement-calc.png" },
    ],
  },

  "ai-study": {
    kicker: "03 // ΔΕΤ 701 · TEAM RESEARCH",
    title: "AI Tools & Academic Performance",
    summary:
      "Collaborative 5-person study examining university students' use of AI tools and how usage relates to academic performance (Nov–Dec 2026).",
    stats: [
      { value: "101", label: "RESPONDENTS" },
      { value: "5", label: "TEAM MEMBERS" },
    ],
    sections: [
      {
        heading: "SCOPE & STATUS",
        body:
          "Survey-based group research project completed for course ΔΕΤ 701 at ΕΛΜΕΠΑ. Next update: add my specific role, headline statistical finding, and link to the final report/slides.",
      },
    ],
    links: [],
  },

  archive: {
    kicker: "04 // ARCHIVE & EXPERIENCE",
    title: "Field Studies, Web Builds & Operations",
    summary:
      "Supporting coursework and practical experience covering qualitative research, time-series basics, early web projects, and seasonal hospitality operations.",
    stats: [
      { value: "2023–26", label: "EXPERIENCE SPAN" },
      { value: "8.93", label: "GPA / 10" },
    ],
    sections: [
      {
        heading: "RETAIL WORKPLACE SKILL STUDY (DEC 2026)",
        body:
          "Qualitative field study conducted in Agios Nikolaos using participatory observation and staff interviews to examine real workplace skills rather than relying on theory alone.",
      },
      {
        heading: "TIME-SERIES COURSEWORK (DEC 2026)",
        body:
          "Introductory time-series exercises implemented in Excel and gretl as part of quantitative coursework.",
      },
      {
        heading: "EARLIER WEB BUILDS",
        body:
          "Pharmacy website and Web CV v1 built with HTML, CSS, JavaScript, and Bootstrap 4.6 — showing the step from framework-based layouts to custom CSS Grid architecture.",
      },
      {
        heading: "SYLVIA APARTMENTS (SEASONAL, 2023–2026)",
        body:
          "Operations support and customer service in a fast-paced hospitality environment, building multitasking, teamwork, and calm communication under pressure.",
      },
    ],
    links: [],
  },
};