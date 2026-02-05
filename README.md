# Data Visualization Dashboard

A **MERN Stack** dashboard for visualizing and filtering data with interactive charts.

## What You Get

- 📊 Interactive charts (Line, Bar, Scatter, Pie)
- 🔍 Filters for Year, Topic, Sector, Region, and more
- 📋 Data table with pagination
- 🎨 Modern UI with responsive design

## Quick Start (3 Commands)

```bash
# Terminal 1
cd backend && npm install && npm run dev

# Terminal 2
cd frontend && npm install && npm run dev

# Browser: http://localhost:5173
```

## Folder Structure

```
backend/          - Node.js + Express API
├── server.js     - Express server
├── models/       - Database schema
└── routes/       - API endpoints

frontend/         - React + Vite Dashboard
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── Charts.jsx
│   │   └── DataTable.jsx
│   └── api/client.js

data/
└── jsondata.json  - Your data file
```

## Setup

1. Place `jsondata.json` in `data/` folder
2. Follow [BEGINNER_START.md](BEGINNER_START.md)

## Troubleshooting

- **MongoDB issue?** Run `mongod` in a separate terminal
- **Port in use?** Change PORT in backend `.env`
- **No data?** Run `npm run seed`

## Features

### Dashboard Components

#### **1. Filter Panel**
- End Year filter
- Topic filter
- Sector filter
- Region filter
- PEST filter
- Source filter
- SWOT filter
- Country filter
- City filter
- Clear All button
- Applied filters display

#### **2. Analytics Cards**
- Average Intensity
- Average Relevance
- Average Likelihood
- Total Records Count

#### **3. Visualizations** (using Recharts)

- **Line Chart**: Trends over years
- **Bar Chart**: Intensity by topic with likelihood comparison
- **Scatter Chart**: Intensity vs Relevance relationship
- **Pie Chart**: Likelihood distribution

#### **4. Data Table**
- Paginated data display
- Shows: Year, Topic, Sector, Region, Intensity, Relevance, Likelihood, Country
- Navigation controls

## 🔌 API Endpoints

### Data Endpoints

```
GET /api/data
  Query params:
  - page (default: 1)
  - limit (default: 20)
  - endYear, topic, sector, region, pestle, source, swot, country, city

GET /api/data/analytics/summary
  Returns: avgIntensity, avgRelevance, avgLikelihood, totalRecords

GET /api/data/analytics/by-year
  Returns: Year-wise trends with aggregations
```

### Filter Endpoints

```
GET /api/filters/years      - All years in data
GET /api/filters/topics     - All topics
GET /api/filters/sectors    - All sectors
GET /api/filters/regions    - All regions
GET /api/filters/pest       - All PEST values
GET /api/filters/sources    - All sources
GET /api/filters/swot       - All SWOT values
GET /api/filters/countries  - All countries
GET /api/filters/cities     - All cities
```

## 📁 Important Variables Visualized

- **Intensity**: Impact level of data points
- **Likelihood**: Probability/chance
- **Relevance**: Relevance score
- **Year**: Time dimension
- **Country**: Geographic location (country)
- **Topics**: Subject matter
- **Region**: Geographic region
- **City**: Urban location
- **Sector**: Industry/sector
- **PEST**: Political, Economic, Social, Technological
- **SWOT**: Strengths, Weaknesses, Opportunities, Threats
- **Source**: Data source

## 🛠 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, Vite, Recharts |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB |
| **Styling** | CSS3, Responsive Design |
| **HTTP** | Axios, CORS |

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.18.2",
  "mongoose": "^8.0.0",
  "dotenv": "^16.3.1",
  "cors": "^2.8.5"
}
```

### Frontend
```json
{
  "react": "^19.2.0",
  "recharts": "^2.10.0",
  "axios": "^1.6.0",
  "react-icons": "^4.12.0"
}
```

## 🔒 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb://localhost:27017/blackcoffer
PORT=5000
NODE_ENV=development
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

## 📈 How to Use

1. **Select Filters**: Use the left panel to filter data by various criteria
2. **View Analytics**: Summary cards show key metrics
3. **Analyze Charts**: Interactive charts update based on filters
4. **Browse Data**: Scroll through paginated data table at bottom
5. **Export**: Right-click charts to save as images

## 🎨 Design Features

- **Modern UI**: Gradient backgrounds, glass-morphism effects
- **Responsive**: Works on desktop, tablet, mobile
- **Dark Mode Ready**: Can be extended
- **Interactive**: Tooltips, hover effects, animations
- **Performance**: Efficient data loading and pagination

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas connection string
- Check connection in terminal logs

### API Not Found
- Backend must be running on port 5000
- Check VITE_API_URL in frontend .env.local
- Verify CORS is enabled in server.js

### Charts Not Showing
- Ensure data is imported via `npm run seed`
- Check browser console for errors
- Verify API endpoints return data

## 📝 JSON Data Format

Expected JSON structure:
```json
[
  {
    "end_year": 2024,
    "intensity": 85,
    "sector": "Technology",
    "topic": "AI",
    "insight": "...",
    "swot": "Opportunity",
    "region": "North America",
    "startYear": 2020,
    "pestle": "Technology",
    "source": "Reuters",
    "url": "...",
    "impact": "high",
    "added": "2024-01-01",
    "published": "2024-01-01",
    "country": "USA",
    "relevance": 75,
    "likelihood": 80,
    "city": "New York"
  }
]
```

## 🚢 Deployment

### Deploy Backend (Heroku/Railway)
```bash
# Set MONGO_URI environment variable
git push heroku main
```

### Deploy Frontend (Vercel/Netlify)
```bash
# Set VITE_API_URL to production API URL
npm run build
```

## 📞 Support

For issues or questions:
1. Check MongoDB connection
2. Verify all dependencies are installed
3. Check browser console for errors
4. Ensure jsondata.json is in correct location

---

**Happy Analyzing! 📊✨**
