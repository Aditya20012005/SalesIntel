# SalesIntel Assistant

**Enterprise Sales Intelligence Dashboard powered by Google Gemini 2.5 & 3.0**

SalesIntel Assistant is a high-performance React application designed for Sales Directors to analyze deal health, coach Account Executives, and generate turn-by-turn negotiation strategies using advanced AI.

## 🚀 Features

### 1. Team Heatmap Dashboard
A visual overview of the sales pipeline scored across 7 critical dimensions:
- **D:** Discovery Depth
- **V:** Value Articulation
- **Δ:** Differentiation Strength
- **M:** Multi-Stakeholder Strategy
- **NS:** Next Step Clarity
- **U:** Urgency Creation
- **F:** Follow-up Effectiveness

*Visual indicators (Green/Yellow/Red) allow leaders to spot risks immediately.*

### 2. Deep Dive Scorecards
Clicking any opportunity reveals a detailed "Assistant" view:
- **Closure Probability:** AI-calculated win likelihood.
- **Detailed Reasoning:** Evidence-based analysis of why a score was given.
- **Risk Assessment:** High/Medium/Low risk classification with mandatory deadlines.
- **Actionable Recommendations:** Specific tactical advice to advance the deal.

### 3. AI Strategic Planning (Gemini 3 Pro)
Uses **Gemini 3 Pro "Thinking Mode"** to act as a master strategist.
- **Thinking Budget:** Allocates token budget for deep reasoning before generating output.
- **Turn-by-Turn Scripts:** Generates exact phrasing for "Opening Hooks," "Challenger Questions," and "Closing the Gap."
- **Psychological Profiling:** Analyzes client persona fears and political motivations.

### 4. Market Reconnaissance (Google Search Grounding)
Uses **Gemini 2.5 Flash + Google Search Tool** to fetch real-time data.
- **Live Intel:** Scrapes the latest news, earnings reports, and strategic shifts for the client account.
- **Sales Triggers:** Summarizes news into conversational hooks.

### 5. Magic Entry (Multimodal)
- **Voice-to-Scorecard:** Records audio directly in the browser, transcribes it, and extracts structured JSON data.
- **Text Analysis:** Paste raw notes or transcripts to automatically generate a full opportunity scorecard.
- **Demo Mode:** built-in sample data loader for quick demonstrations.

### 6. Virtual Sales Coach
- An interactive chat interface powered by Gemini 3 Pro to roleplay negotiations or ask specific questions about deal strategy.

---

## 🎬 How to Demo

**See [DEMO_SCRIPT.md](DEMO_SCRIPT.md) for a step-by-step walkthrough guide.**

1. Start at the **Landing Page**.
2. Log in to see the **Dashboard Heatmap**.
3. Drill down into **Elekta AB** to show the **Strategic Plan** (Gemini 3.0).
4. Use **Magic Entry** -> **Load Demo Data** to simulate a real-time ingestion pipeline.

---

## 🛠 Tech Stack

- **Frontend:** React 18 (Functional Components, Hooks)
- **AI SDK:** `@google/genai` (Google Gemini API)
- **Styling:** Tailwind CSS (via CDN) + Custom Enterprise CSS
- **Markdown Rendering:** `react-markdown`
- **Build/Runtime:** ES Modules (Browser-native imports via `esm.sh`)

---

## 🔑 AI Configuration

This project relies on the **Google GenAI SDK**.

### Models Used
| Feature | Model | Reasoning |
| :--- | :--- | :--- |
| **Strategic Plan** | `gemini-3-pro-preview` | Requires complex reasoning and "Thinking Mode" for high-stakes advice. |
| **Sales Coach** | `gemini-3-pro-preview` | Needs nuance and persona adoption. |
| **Market Recon** | `gemini-2.5-flash` | Fast, cost-effective, supports Google Search Grounding. |
| **Transcription** | `gemini-2.5-flash` | Efficient audio processing. |
| **Data Extraction** | `gemini-2.5-flash` | High reliability for JSON schema extraction. |

---

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/salesintel-assistant.git
   cd salesintel-assistant
   ```

2. **API Key Setup**
   This application requires a Google Gemini API Key.
   
   *Note: In this specific browser-based prototype environment, the API key is expected to be injected via `process.env.API_KEY`. If running locally, you may need to configure a `.env` file or hardcode the key for testing purposes (not recommended for production).*

3. **Running the App**
   Open `index.html` in a modern browser via a local server (e.g., Live Server, Vite, or Python SimpleHTTPServer).
   
   *Since this project uses ES Modules over CDN, no `npm install` is strictly required for the runtime, though a local development environment is recommended for editing.*

---

## 📂 Project Structure

```
/
├── index.html              # Entry point, CSS inclusions, Import Maps
├── index.tsx               # React Root mount
├── App.tsx                 # Main routing and layout logic
├── types.ts                # TypeScript interfaces (Opportunity, Scores, etc.)
├── constants.ts            # Mock data for the dashboard view
├── metadata.json           # App metadata and permissions
├── DEMO_SCRIPT.md          # Guide for presenting the app
│
├── components/
│   ├── Dashboard.tsx       # Main Heatmap Table
│   ├── DetailView.tsx      # Tabbed view (Scorecard, Strategy, Recon)
│   ├── MagicEntry.tsx      # Audio/Text input component
│   ├── SalesCoach.tsx      # Chat interface
│   └── MarkdownRenderer.tsx# Helper for rendering AI markdown
│
└── services/
    └── geminiService.ts    # Centralized API calls to Google Gemini
```

## 🎨 UX/UI Design Principles

- **Enterprise Clean:** Uses a "Inter" font family, subtle shadows, and a cool color palette (Deep Blue `#003f5c`, Teal `#2f8e8e`, Grey `#f4f6f8`).
- **Information Density:** The Dashboard is designed to show maximum data at a glance without clutter.
- **Focus Modes:** The Detail View isolates specific tasks (Strategizing vs. Researching).
- **Sticky Headers:** Long-form AI content (Strategy/Recon) keeps headers visible while scrolling for context.

---

## 🛡 License

This project is open-source and available under the MIT License.
