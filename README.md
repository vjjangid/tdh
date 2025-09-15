# PostHog Clone - Analytics Dashboard

A modern analytics dashboard built with Astro, React, and Tailwind CSS, inspired by PostHog's design.

## ✨ Features

- **Modern UI**: Clean, professional interface inspired by PostHog
- **Interactive Dashboard**: Metrics cards, charts, and real-time data visualization  
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile
- **Dark/Light Theme**: Toggle between themes with persistent preferences
- **Collapsible Sidebar**: Space-efficient navigation
- **Chart Visualizations**: Line and bar charts powered by Chart.js
- **TypeScript Support**: Full type safety throughout the application

## 🚀 Tech Stack

- **Framework**: Astro 5.x
- **UI Library**: React 19.x
- **Styling**: Tailwind CSS 4.x  
- **Charts**: Chart.js + React-ChartJS-2
- **Icons**: Lucide React
- **Language**: TypeScript

## 📁 Project Structure

```text
posthog-clone/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── BarChart.tsx
│   │   │   ├── LineChart.tsx
│   │   │   └── MetricCard.tsx
│   │   ├── Sidebar.tsx
│   │   └── ThemeToggle.tsx
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
├── public/
└── package.json
```

## 🧞 Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`     |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |

## 🎨 Components

### Dashboard Features
- **Metrics Cards**: Display key analytics with trend indicators
- **Interactive Charts**: Line and bar charts with sample data
- **Recent Events**: Real-time activity feed
- **Top Pages**: Most visited pages ranking
- **Responsive Layout**: Grid system that adapts to screen size

### Navigation
- **Collapsible Sidebar**: Expandable navigation with icons
- **Theme Toggle**: Persistent light/dark mode switching
- **Multiple Sections**: Dashboard, Events, Users, Funnels, and more

## 🌐 Getting Started

1. **Clone the repository**
2. **Install dependencies**: `npm install`
3. **Start development server**: `npm run dev`
4. **Open** `http://localhost:4321` in your browser

The application will start with sample data and a fully functional dashboard interface.

## 🎯 Next Steps

To extend this dashboard:
- Connect to real data sources
- Add authentication
- Implement additional chart types
- Create more detailed pages for each navigation item
- Add data filtering and date range selection
- Implement real-time data updates
