// status: "live" = finished, "idea" = placeholder
const cards = [
  {
    number: 1,
    artifact: "Your Portfolio",
    title: "This portfolio",
    description: "A terminal-flavored portfolio built with a web chat AI, plain HTML/CSS/JS, and GitHub Pages.",
    link: "https://github.com/SZBro/Portfolio",
    reflection: "During the creation of this portfolio, I learned how to plan and walk through a project with AI from beginning to end. I was surprised by the visuals Claude can create right in the chat, and I liked picking a color palette there before writing any code. I’m starting to develop a workflow with AI coding tools: first a long conversation about requirements, MVP, tools, and tech to lay everything out, which is where the human time goes, and then building section by section, which flowed easily. Not everything went smoothly: deploying took debugging (a GitHub auth error and a 404), and I had to catch that the AI’s first card design was missing a reflection field.",
    status: "live"
  },
  {
    number: 2,
    artifact: "Something You Will Use",
    title: "Mathle",
    description: "A Wordle that doesn't suck with dyslexia.",
    link: "https://szbro.github.io/Mathle/",
    repo: "https://github.com/SZBro/Mathle",
    reflection: "I started this project by brainstorming with Claude. For the first hour I wrote no code at all and focused on defining the game: how order of operations would work, which functions to include, how scoring should behave, and which features belonged in the first version. With those rules settled, I built the project in stages: the core math engine first, then the play screen and visuals, and finally the reveal page and scoring logic. Breaking it up this way made each step easier to test and kept the agent from guessing at decisions I hadn’t made yet. My main takeaway is to start earlier. With more time, I could have spread the work across several sessions and planned out more content, like a larger puzzle set. Even so, I finished a working MVP that I’ll keep playing, and I plan to add features, such as a practice mode, to make it more enjoyable for myself and others.",
    status: "live"
  },
  {
    number: 3,
    artifact: "AI Inside It",
    title: "TraceRoot",
    description: "A local CLI that coding agents run when a Python program crashes. It returns a short, ranked root cause (file:line, cause, fix) in about 60 tokens, with the same accuracy as giving Claude every file.",
    link: "https://szbro.github.io/traceroot/",
    repo: "https://github.com/SZBro/traceroot",
    log: "https://github.com/SZBro/traceroot/blob/main/LOG.md",
    reflection: "I think this week of the project shows that the idea and brainstorming stage is becoming more and more important when developing projects. I loved the idea for this project, but building a tool that’s actually useful in terms of accuracy is difficult. This project showed me many things happening that I wasn’t thinking about, and it made me really think: was there a better way to approach the original brainstorming process to avoid many of these issues? From now on, right before I finish brainstorming and writing the CLAUDE.md that starts the Claude Code process, I want to do another brainstorming session on issues or problems that might pop up, and account for them now rather than later. Overall, using Claude is making development more of an SRS game than a coding game: having everything laid out, organized, and thought through matters more when developing projects that aren’t part of very specific work.",
    status: "live"
  },
  {
    number: 4,
    artifact: "For Someone Else",
    title: "Fat Bear or Weak",
    description: "A Fat Bear Week game made with my partner Chris: play it in your browser, nothing to install. You're a bear on a salmon river trying to be the heaviest by nightfall, fighting over the best fishing spots with swipes, charges, blocks and parries. One player hosts a lobby and shares a 4-letter code or invite link; up to 6 join directly over WebRTC, with no paid server, and NPC bears fill empty spots. Rounds run 5, 15 or 24 minutes. A host and a guest have connected through the live site and started a round, tested so far in two browser tabs on one computer.",
    link: "https://szbro.github.io/Project_For_Someone_Else/",
    repo: "https://github.com/SZBro/Project_For_Someone_Else",
    log: "https://github.com/SZBro/Project_For_Someone_Else/blob/main/LOG.md",
    reflection: "I really like this project because Chris, our girlfriends, and I are all fans of Fat Bear Week, and we wanted to make a game that plays off of it. It has been really fun to develop and come up with ideas for. I grew up playing Flash browser games and later .io games like agar.io, and those were a big motivation for this one. Right now the game is a single-player version that runs locally in the browser, with NPC bears to fight over the river. We planned it in a shared Google Doc where each of us brainstormed in our own section, then moved the ideas we both agreed on into a “Finalized” section before writing any code. The plan is to expand it into multiplayer modes and refine the combat so it becomes something people can actually play together. Next week will focus on the multiplayer part.",
    status: "live"
  },
  {
    number: 5,
    artifact: "The Moonshot",
    title: "Rotten Tomatoes market predictor",
    description: "A two-person project with my teammate Chris: predict a film's final Rotten Tomatoes score and test whether those odds beat Kalshi prediction-market prices. Simulation only: Kalshi is a read-only public data source, with no account and no real trades.",
    weeks: [
      {
        heading: "week 5 · dec 7–13 · backtest, safety gate, and the one test run",
        paragraphs: [
          "The final week turned the forecast into a full simulated trading system and gave it one honest test. The backtest replays history through the exact same code the live job runs, so every number below is what the live system would have done, with no look-ahead."
        ],
        items: [
          "Final result, on 17 test films held back all project and scored exactly once with a setup frozen beforehand: our Brier score 0.264 vs. Kalshi's 0.028 (lower is better; 90% interval of the gap +0.19 to +0.28). We did not beat the market.",
          "Trading on it anyway would have lost money: without our safety gate, the simulated trader made 703 trades and lost $523.75, a third of what it spent, close to the −35.5% we saw on dev.",
          "The safety gate (\"no proven edge, no trade\") opens a horizon for trading only if the model beat the market there on dev data, with a confidence interval entirely below zero. Our model never did, so the gate blocked all 852 test decisions: $0 lost on films it had never seen.",
          "Lesson in honest evaluation: in-sample calibration looked like it cut dev losses by three quarters. Scored forward in time, the only way a real trader could use it, it cut them by a quarter, mostly by betting smaller. Every number we report is out-of-sample.",
          "Chris trained a LightGBM prior on Kaggle Rotten Tomatoes data; it scored worse than our simple prior on dev, so it wasn't adopted. Our leading suspect, not yet confirmed, is a train/serve mismatch: the training films' features and the 2026 films' features come from different sources with different labels.",
          "Also shipped: calibration (isotonic and Platt), a Streamlit dashboard, a live prediction job for the server, written deploy steps, and a test-set tool that refuses to run twice."
        ],
        after: [
          "Full write-up: docs/results.md in the repo. Next, if we keep going: train the film-level prior on Kalshi-era films, feed live critic reviews through our classifier into the updater, and run the live job on the server against real order-book depth."
        ]
      },
      {
        heading: "week 4 · nov 30–dec 6 · first forecast vs. the market",
        paragraphs: [
          "Last week's feedback asked for a first comparison of our forecasts against Kalshi prices. This week we made one: a prior-only forecast, run through our Beta-Binomial live updater and scored against Kalshi's own price on the same markets at the same moments, on the 20 held-out dev films. With no reviews yet, every film gets the same starting guess (p = 0.676, strength 3.1), fit only on 57 earlier train films."
        ],
        items: [
          "Result, Brier score (lower is better), ours vs. Kalshi: 0.236 vs. 0.131 at 7 days before settlement (229 markets), 0.256 vs. 0.028 at 3 days, 0.267 vs. 0.013 at 24 hours. On contested markets (priced 5–95%) at 7 days: 0.296 vs. 0.204. The market wins at every horizon, and film-level bootstrap 90% intervals exclude zero (7-day gap +0.105 [+0.057, +0.151]).",
          "What it means: a forecast that knows nothing about the specific film can't beat traders who do. It's the honest baseline our real models must beat. The market's lead also grows fast in the last 3 days, so any edge for us is most likely about a week out.",
          "Beta-Binomial live updater (merged): turns a prior plus the reviews so far into the chance the final score clears each Kalshi threshold, using Monte Carlo. Review caught an overconfidence bug: the number of remaining reviews is now conditioned on more reviews still coming.",
          "In review: a simulated trader (buys at the ask, sells at the bid, Kalshi's fee formula, never fills more than the order book showed, 1/4 Kelly sizing inside caps, stale-data check, no duplicate trades after a restart; simulation only, no Kalshi account), and CI that runs ruff and pytest on every PR.",
          "Data ethics: we dropped Rotten Tomatoes scraping. robots.txt allows it, but RT's Terms of Use ban scrapers and data mining, so the terms win. Of 17 critic RSS feeds, only 2 (/Film and NPR) allow automated use, so the RSS collector (in review) uses just those. A Bluesky critic collector (public posts, allowed by Bluesky's terms) is planned as the main live review source."
        ],
        after: [
          "Next (Week 5, final): LightGBM prior and review classifier, a backtest runner with the simulated trader, calibration, the final test-set evaluation, and the final report and presentation. The rest of the project is planned as issues, with a model freeze on Dec 14 and a single final test-set run on Dec 15."
        ]
      },
      {
        heading: "week 3 · nov 23–29 · evaluation and the market's bar",
        paragraphs: [
          "Last week's feedback asked for a first comparison of forecasts against Kalshi prices. This week I built the tools to make that comparison fair, and used them to measure how good Kalshi's own odds are: the bar our forecasts have to beat."
        ],
        items: [
          "Splits by film and by time: 1,655 markets grouped by film (one film's threshold markets are nearly the same bet), split into train (58), dev (20), test (17) and live (11) films by settlement date, with fixed cutoffs. Nothing trains on the future, and test stays untouched until the end.",
          "Evaluation toolkit: Brier score and log loss (proper scoring rules), calibration plots, bootstrap confidence intervals that resample whole films, and walk-forward rounds to check results across seasons. Every model is scored with the same code.",
          "First result, market Brier score on dev films (lower is better; always guessing 50% scores 0.250): 0.131 at 7 days before settlement (95% CI 0.100–0.168), 0.028 at 3 days, 0.013 at 24 hours. On contested markets (priced 5–95%): 0.204, 0.137, 0.111.",
          "What it means: Kalshi is very accurate by the final day. A week out, and on close-call thresholds, it's much less certain, so any edge we find is most likely early, around when review embargoes lift.",
          "No look-ahead: each price is the latest one known at that time, never one from after trading closed, and the test set is refused until the final evaluation."
        ],
        after: [
          "Next (Week 4): score our own forecasts side by side with the market on the same dev films: a base-rate forecast first, then the Beta-Binomial live updater. Our models also need review data from my teammate's tasks (Kaggle import and the RT scraper).",
          "Stack added this week: numpy, matplotlib."
        ]
      },
      {
        heading: "week 2 · nov 16–22 · data infrastructure",
        paragraphs: [
          "Week 2 built the data infrastructure in Python and SQLite: a database where time-series data is only ever added, never overwritten; a rate-limited Kalshi client that saves every raw response; a collector on a hardened Linux server that snapshots about 150 markets and their order books every 15 minutes, with nightly backups; and a backfill of settlement results and hourly prices for all 1,647 markets across 107 films back to Dec 2025. Next: matching titles to review data, baseline models, and tests proving the backtests never see the future."
        ]
      },
      {
        heading: "week 1 · nov 9–15 · planning",
        paragraphs: [
          "Planning only, no code yet. We designed an AI pipeline: a pre-release model (LightGBM on director, genre and release data from Wikidata), an LLM that labels new critic reviews Fresh or Rotten before Rotten Tomatoes counts them, and a Bayesian updater that turns the reviews so far into odds for each score threshold. Results would be checked with leak-free backtests against the market's own odds, then simulated trading. By the end of the week the design docs (pipeline, tech stack, database schema) were written."
        ]
      }
    ],
    link: "https://github.com/SZBro/rt-forecast/blob/main/docs/results.md",
    repo: "https://github.com/SZBro/rt-forecast",
    log: "https://github.com/SZBro/rt-forecast/blob/main/LOG.md",
    reflection: "This week we finally got into the models and tried to make model training work. The hard part with models is that an error usually shows up hours later, after the model has trained. Testing is easy and fairly fast, but training is the slow, difficult part: any mistake in the data or the process can send hours of work down the drain. That's what happened to us as new data scientists. Overall, I don't think we have a model powerful enough to “beat” the prediction market. The project depends on AI, and being new to this part may have been our limit: Claude can only help so much when we don't know what we don't know. As mentioned in class, developers can use AI to build projects fast, while many people just use it for quick answers. The same goes for data science, to some extent.",
    status: "live"
  },
  {
    number: 6,
    artifact: "Extra Artifact",
    title: "RoomFit",
    description: "A 2D apartment layout planner I made because I'm moving. Draw rooms to scale (rectangles or wall by wall, typing exact lengths), add doors and windows, then place furniture with real measurements. It flags anything that overlaps, sticks through a wall, or blocks a door's swing. Feet/inches or metric, multiple layouts to compare, and everything saves locally in the browser with JSON export. Plain HTML/CSS/JS, no install.",
    link: "https://szbro.github.io/RoomFit/",
    repo: "https://github.com/SZBro/RoomFit",
    log: "https://github.com/SZBro/RoomFit/blob/main/LOG.md",
    reflection: "My girlfriend and I are moving in together, and we're trying to lay out the apartment and buy things that actually fit it. We needed something like RoomFit to try different layouts and see whether everything fits inside a 2D plan of our apartment. I find it much easier to adjust and change things on screen than to cut pieces out of paper. I built it in one evening with Claude, starting with questions about the stack, units and features before writing any code. Not everything went smoothly: the first preview showed an empty page because the script never ran, and room labels were drawn on top of the furniture. Next I want to add tracing over the listing's floor plan, and use it to plan where everything goes.",

    status: "live"
  }
];