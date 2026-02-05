# Architecture & Technology Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     WEB BROWSER                                  │
│                  http://localhost:5173                           │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    REACT FRONTEND (Vite)                         │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Dashboard Component                                     │   │
│  │  ├── FilterPanel.jsx          (Left sidebar)            │   │
│  │  ├── Charts.jsx              (Recharts visualizations)  │   │
│  │  ├── DataTable.jsx           (Paginated data)           │   │
│  │  └── API Client              (Axios requests)           │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
                  HTTP (CORS Enabled)
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                  EXPRESS.JS BACKEND                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Server (http://localhost:5000)                          │   │
│  │  ├── /api/data                (Get data with filters)    │   │
│  │  ├── /api/data/analytics      (Aggregated analytics)     │   │
│  │  └── /api/filters/*           (Filter options)           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              ↓                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Mongoose ORM                                            │   │
│  │  └── DataModel.js             (Schema definition)        │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────────┐
│                    MONGODB DATABASE                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Collections                                             │   │
│  │  └── data (with indexes on filters: year, topic, etc)    │   │
│  │                                                          │   │
│  │  Sample Document:                                        │   │
│  │  {                                                       │   │
│  │    end_year: 2024,                                       │   │
│  │    intensity: 85,                                        │   │
│  │    sector: "Technology",                                 │   │
│  │    topic: "AI",                                          │   │
│  │    region: "Asia",                                       │   │
│  │    country: "India",                                     │   │
│  │    city: "Bangalore",                                    │   │
│  │    relevance: 75,                                        │   │
│  │    likelihood: 80,                                       │   │
│  │    pestle: "Technology",                                 │   │
│  │    swot: "Opportunity",                                  │   │
│  │    source: "Reuters"                                     │   │
│  │  }                                                       │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                   (Local or MongoDB Atlas)
```

## 📦 Data Flow

### 1. **Data Import**
```
jsondata.json → npm run seed → Mongoose → MongoDB
```

### 2. **Filter Selection**
```
User selects filters → FilterPanel.jsx → Dashboard state → API call
```

### 3. **Data Fetching**
```
Dashboard.jsx → axios (api/client.js) → Express Routes → Mongoose → MongoDB
```

### 4. **Data Processing**
```
MongoDB → Express (aggregation) → Pagination & Filtering → Response
```

### 5. **Display & Visualization**
```
API Response → Dashboard.jsx → Recharts → Browser rendering
```

## 🎯 Component Hierarchy

```
App.jsx
└── Dashboard.jsx (Main Container)
    ├── FilterPanel.jsx
    │   ├── Filter Groups
    │   ├── Clear All Button
    │   └── Applied Filters Display
    ├── Charts.jsx
    │   ├── Summary Cards (4)
    │   └── Chart Grid
    │       ├── LineChart (Trends)
    │       ├── BarChart (Intensity)
    │       ├── ScatterChart (Relations)
    │       └── PieChart (Distribution)
    └── DataTable.jsx
        ├── Table Header
        ├── Table Body (Paginated)
        └── Pagination Controls
```

## 🔄 State Management Flow

```
Dashboard.jsx (Main State)
│
├── filters: {} 
│   └── Used for: API queries, Analytics updates
│
├── data: []
│   └── From: /api/data endpoint
│
├── analytics: {}
│   └── From: /api/data/analytics/summary
│
├── yearlyData: []
│   └── From: /api/data/analytics/by-year
│
├── filterOptions: {}
│   └── From: /api/filters/* endpoints
│
└── pagination: {}
    └── For: Data table pagination
```

## 🌐 API Request Flow

```
Frontend Request:
1. User selects filters in FilterPanel
2. handleFilterChange() updates state
3. useEffect triggers API calls
4. axios (api/client.js) sends HTTP requests
5. Express receives request at /api/data
6. Express applies filters & aggregations
7. Mongoose queries MongoDB
8. Results returned to Frontend
9. Components re-render with new data
```

## 📊 Charting Technology

```
Recharts (React Charting Library)
│
├── LineChart
│   └── Used for: Year-over-year trends
│
├── BarChart
│   └── Used for: Topic/Category comparisons
│
├── ScatterChart
│   └── Used for: Relationship visualization
│
└── PieChart
    └── Used for: Distribution/Proportion data
```

## 🔐 Security Features

```
✓ CORS Enabled (Express)
✓ Environment Variables (.env)
✓ No hardcoded credentials
✓ MongoDB Atlas support for production
✓ Data validation on backend
✓ Error handling & logging
```

## ⚡ Performance Optimization

```
1. Pagination
   └── Only load 20-50 records per request

2. Filtering on Backend
   └── Reduces data transfer

3. Aggregation Pipeline
   └── MongoDB processes heavy calculations

4. Distinct Queries
   └── Fast filter option loading

5. Lazy Loading (Future)
   └── Load charts as they come into view

6. Caching (Future)
   └── Cache filter options & frequently accessed data
```

## 🚀 Deployment Architecture

```
Production Setup:

┌─────────────────────────────────────┐
│  Frontend Deployment (Vercel)       │
│  - React (SPA)                      │
│  - Optimized builds                 │
│  - CDN distribution                 │
│  - Environment: VITE_API_URL        │
└─────────────────────────────────────┘
              ↓ HTTP
┌─────────────────────────────────────┐
│  Backend Deployment (Railway/Render)|
│  - Node.js Express                  │
│  - Environment: MONGO_URI, PORT     │
│  - Auto-scaling capability          │
└─────────────────────────────────────┘
              ↓ TCP
┌─────────────────────────────────────┐
│  Database (MongoDB Atlas)           │
│  - Cloud-hosted                     │
│  - Automatic backups                │
│  - High availability                │
└─────────────────────────────────────┘
```

## 🔧 Technology Specifications

| Aspect | Technology | Version | Purpose |
|--------|-----------|---------|---------|
| **Runtime** | Node.js | 16+ | Server execution |
| **Framework** | Express.js | 4.18+ | HTTP server & routing |
| **Database** | MongoDB | 4.4+ | Data storage & queries |
| **ODM** | Mongoose | 8.0+ | Schema & validation |
| **Frontend** | React | 19.2+ | UI components |
| **Build Tool** | Vite | 7.2+ | Fast bundling |
| **Charting** | Recharts | 2.10+ | Data visualization |
| **HTTP Client** | Axios | 1.6+ | API requests |
| **Icons** | React Icons | 4.12+ | UI icons |
| **Styling** | CSS3 | - | Component styling |
| **Package Manager** | npm | 8+ | Dependency management |

## 📈 Scalability Considerations

```
Current Architecture (Development)
├── Single MongoDB instance
├── Single Express server
└── Single React instance

Scaling Opportunities
├── Database sharding (MongoDB)
├── Load balancing (multiple servers)
├── Caching layer (Redis)
├── CDN for static assets
├── Async job processing (Bull/RabbitMQ)
└── Microservices architecture (future)
```

## 🔍 Monitoring & Logging

```
Recommended Tools:
├── Backend
│   ├── Winston (logging)
│   ├── Morgan (HTTP logging)
│   └── New Relic (APM)
├── Frontend
│   ├── Sentry (error tracking)
│   └── Segment (analytics)
└── Database
    ├── MongoDB Atlas monitoring
    └── DataDog (infrastructure)
```

---

**This architecture supports growth from small datasets to enterprise scale!**
