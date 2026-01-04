# Lifestyle Matcher - Real Estate App

A Next.js 14+ wizard application that helps Dutch buyers find their perfect region match in the Pyrénées-Orientales, France.

## Features

- 🎯 4-step lifestyle questionnaire in Dutch
- 🧮 Intelligent scoring algorithm matching users to regions
- 🎨 Modern, clean UI with Tailwind CSS
- 📊 Progress tracking with visual progress bar
- 🏆 Result page with detailed region information

## Tech Stack

- **Next.js 14+** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (Icons)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   └── RegionWizard.tsx    # Main wizard component
└── package.json
```

## Regions

The wizard matches users to 4 regions:

1. **Côte Vermeille** (Collioure/Banyuls) - Expensive, Sea views, Less wind
2. **Vallespir** (Céret/Amélie) - Green, Sheltered, High Dutch expat presence
3. **La Plaine/Littoral** (Canet/Perpignan) - Flat, Hot, Windy, Cheaper
4. **Conflent/Fenouillèdes** (Prades) - Wild nature, Mountains, Authentic

## Questions

1. **Klimaat & Wind** - Preferences about climate and wind
2. **Omgeving** - Preferred environment (sea, mountains, city)
3. **Budget** - Price range preferences
4. **Sfeer** - Atmosphere preferences (community, authenticity, tourism)

