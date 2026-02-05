# How to Customize Your Dashboard

Simple examples to extend your dashboard.

---

## 1. Change Colors

**File:** `frontend/src/components/Dashboard.css`

```css
/* Change header color */
.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Change card background */
.metric-card {
  background: #ffffff;  /* Change to any color */
  border-radius: 12px;
}
```

---

## 2. Add a New Filter Field

### Step 1: Backend
**File:** `backend/routes/filterRoutes.js`

```javascript
router.get('/status', async (req, res) => {
  try {
    const statuses = await Data.distinct('status');
    res.json({ success: true, data: statuses.filter(s => s).sort() });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});
```

### Step 2: Frontend Filter Fetch
**File:** `frontend/src/api/client.js`

Add to the `fetchFilters()` function:
```javascript
status: (await client.get('/filters/status')).data.data,
```

### Step 3: Add to Filter Panel
**File:** `frontend/src/components/FilterPanel.jsx`

In `filterCategories` array, add:
```javascript
{ key: 'status', label: 'Status', values: filterOptions.status || [] }
```

---

## 3. Add a New Chart

**File:** `frontend/src/components/Charts.jsx`

```javascript
import { PieChart, Pie, Cell } from 'recharts';

// Add this in your chart grid
{yearlyData.length > 0 && (
  <div className="chart-wrapper">
    <h3>Data Distribution</h3>
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={yearlyData} dataKey="count" label />
      </PieChart>
    </ResponsiveContainer>
  </div>
)}
```

---

## 4. Change Dashboard Title

**File:** `frontend/src/components/Dashboard.jsx`

Find:
```javascript
<h1>📊 Data Visualization Dashboard</h1>
```

Change to:
```javascript
<h1>📊 My Custom Title</h1>
```

---

## 5. Change Colors

**File:** `frontend/src/components/Dashboard.css`

```css
/* Change header color */
.dashboard-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Change to any colors you like */
}
```

---

## Common Tasks

| Task | File | Change |
|------|------|--------|
| Title | Dashboard.jsx | Change `<h1>` text |
| Colors | Dashboard.css | Change hex colors |
| Table columns | DataTable.jsx | Edit `columns` array |
| Page size | Dashboard.jsx | Change `ITEMS_PER_PAGE` |
| Header text | FilterPanel.jsx | Change label text |

---

## Need Help?

1. Restart frontend after changes: `npm run dev`
2. Check browser console (F12) for errors
3. Clear browser cache if styles don't update

Add to CSS:
```css
.dashboard-container.dark {
  background: #1a1a1a;
  color: white;
}

.dashboard-container.dark .filter-panel {
  background: #2d2d2d;
  color: white;
}
```

## 4. Add Export Functionality

### Export Data as CSV

```javascript
// Add to Dashboard.jsx
const exportToCSV = () => {
  const csv = [
    ['Year', 'Topic', 'Sector', 'Intensity', 'Relevance', 'Likelihood'],
    ...data.map(item => [
      item.end_year,
      item.topic,
      item.sector,
      item.intensity,
      item.relevance,
      item.likelihood
    ])
  ]
    .map(row => row.join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'dashboard-data.csv';
  a.click();
};

// Add button in JSX
<button onClick={exportToCSV}>📥 Export CSV</button>
```

### Export Charts as Images

```javascript
import { useRef } from 'react';

const chartRef = useRef();

const exportChart = () => {
  const element = chartRef.current;
  const canvas = element.querySelector('canvas');
  const image = canvas.toDataURL('image/png');
  
  const link = document.createElement('a');
  link.href = image;
  link.download = 'chart.png';
  link.click();
};

// Add ref to chart
<div ref={chartRef}>
  <ResponsiveContainer>...</ResponsiveContainer>
</div>
```

## 5. Add Search Functionality

### Add Text Search

```javascript
// Add to FilterPanel.jsx
const [searchTerm, setSearchTerm] = useState('');

const handleSearch = (e) => {
  setSearchTerm(e.target.value);
  // Filter data based on search
  const filtered = data.filter(item => 
    item.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sector.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

// Add search input
<input
  type="text"
  placeholder="Search topics, sectors..."
  value={searchTerm}
  onChange={handleSearch}
  className="search-input"
/>
```

## 6. Add Advanced Filters

### Range Sliders for Numeric Fields

```javascript
import { Slider } from '@mui/material'; // Add Material-UI

const [intensityRange, setIntensityRange] = useState([0, 100]);

const handleIntensityChange = (event, newValue) => {
  setIntensityRange(newValue);
  // Apply filter
};

<div className="slider-filter">
  <label>Intensity Range: {intensityRange[0]} - {intensityRange[1]}</label>
  <Slider
    value={intensityRange}
    onChange={handleIntensityChange}
    min={0}
    max={100}
    step={5}
    marks={[
      { value: 0, label: '0' },
      { value: 100, label: '100' }
    ]}
  />
</div>
```

## 7. Add Real-time Updates

### Poll Data Every 30 Seconds

```javascript
useEffect(() => {
  const interval = setInterval(() => {
    loadData(); // Your existing data loading function
  }, 30000); // 30 seconds

  return () => clearInterval(interval);
}, [filters, page]);
```

### WebSocket Connection (Advanced)

```javascript
useEffect(() => {
  const socket = io('http://localhost:5000');
  
  socket.on('dataUpdated', (newData) => {
    setData(prev => [...prev, ...newData]);
  });

  return () => socket.disconnect();
}, []);
```

## 8. Add Comparison Feature

### Compare Two Filters

```javascript
const [comparison, setComparison] = useState({
  filter1: null,
  filter2: null
});

const handleComparison = async () => {
  const [data1, data2] = await Promise.all([
    fetchData({ topic: comparison.filter1 }),
    fetchData({ topic: comparison.filter2 })
  ]);
  
  // Display side-by-side comparison
};
```

## 9. Performance Optimizations

### Memoize Components

```javascript
import React, { memo } from 'react';

const FilterPanel = memo(({ filterOptions, onFilterChange, filters }) => {
  // Component code
});

const Charts = memo(({ analytics, yearlyData, data }) => {
  // Component code
});

export default memo(Dashboard);
```

### Use useCallback for Handlers

```javascript
const handleFilterChange = useCallback((newFilters) => {
  setFilters(newFilters);
  setPage(1);
}, []);

const handlePageChange = useCallback((newPage) => {
  setPage(newPage);
}, []);
```

## 10. Add Analytics Tracking

### Track User Actions

```javascript
const trackEvent = (eventName, eventData) => {
  // Send to analytics service
  console.log(`Event: ${eventName}`, eventData);
};

// Use in event handlers
const handleFilterChange = (newFilters) => {
  trackEvent('filter_applied', newFilters);
  setFilters(newFilters);
};
```

---

## 📚 Recommended Libraries

| Feature | Library | Install |
|---------|---------|---------|
| Charts | Recharts | `npm install recharts` |
| Data Export | papaparse | `npm install papaparse` |
| Date Picker | react-datepicker | `npm install react-datepicker` |
| Multi-Select | react-select | `npm install react-select` |
| Modals | react-modal | `npm install react-modal` |
| Notifications | react-toastify | `npm install react-toastify` |
| Icons | react-icons | `npm install react-icons` |
| UI Components | shadcn/ui | `npm install shadcn-ui` |
| Animations | framer-motion | `npm install framer-motion` |
| State Management | Zustand | `npm install zustand` |

---

**Make it yours! Happy customizing! 🎨✨**
