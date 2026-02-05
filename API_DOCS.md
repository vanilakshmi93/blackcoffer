# API Documentation & Usage Examples

## Base URL
```
http://localhost:5000/api
```

## Data Endpoints

### 1. Get All Data with Pagination & Filters

**Endpoint:** `GET /api/data`

**Query Parameters:**
```javascript
{
  page: 1,              // Page number (default: 1)
  limit: 20,            // Records per page (default: 20)
  endYear: 2024,        // Filter by end year
  topic: "AI",          // Filter by topic
  sector: "Technology", // Filter by sector
  region: "Asia",       // Filter by region
  pestle: "Technology", // Filter by PEST
  source: "Reuters",    // Filter by source
  swot: "Opportunity",  // Filter by SWOT
  country: "India",     // Filter by country
  city: "Delhi"         // Filter by city
}
```

**Example Request:**
```bash
curl "http://localhost:5000/api/data?endYear=2024&topic=AI&page=1&limit=20"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "end_year": 2024,
      "intensity": 85,
      "sector": "Technology",
      "topic": "AI",
      "region": "Asia",
      "country": "India",
      "city": "Bangalore",
      "relevance": 75,
      "likelihood": 80,
      "pestle": "Technology",
      "swot": "Opportunity",
      "source": "Reuters"
    }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "pages": 8
  }
}
```

### 2. Get Analytics Summary

**Endpoint:** `GET /api/data/analytics/summary`

**Query Parameters:** (same as data endpoint, all optional)
```javascript
{
  endYear: 2024,
  topic: "AI",
  sector: "Technology",
  region: "Asia"
}
```

**Example Request:**
```bash
curl "http://localhost:5000/api/data/analytics/summary?sector=Technology"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": null,
    "avgIntensity": 72.5,
    "avgRelevance": 68.3,
    "avgLikelihood": 75.8,
    "totalRecords": 245
  }
}
```

### 3. Get Year-wise Analytics

**Endpoint:** `GET /api/data/analytics/by-year`

**Query Parameters:** (all filters optional)

**Example Request:**
```bash
curl "http://localhost:5000/api/data/analytics/by-year?sector=Technology&region=Asia"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": 2020,
      "count": 45,
      "avgIntensity": 70.2,
      "avgRelevance": 65.1,
      "avgLikelihood": 73.5
    },
    {
      "_id": 2021,
      "count": 58,
      "avgIntensity": 72.8,
      "avgRelevance": 68.9,
      "avgLikelihood": 76.2
    },
    {
      "_id": 2022,
      "count": 67,
      "avgIntensity": 75.1,
      "avgRelevance": 71.3,
      "avgLikelihood": 78.5
    }
  ]
}
```

## Filter Endpoints

### Get Unique Filter Values

All return arrays of unique values:

```bash
# Get all years
GET /api/filters/years
→ [2020, 2021, 2022, 2023, 2024]

# Get all topics
GET /api/filters/topics
→ ["AI", "Blockchain", "Cybersecurity", ...]

# Get all sectors
GET /api/filters/sectors
→ ["Technology", "Finance", "Healthcare", ...]

# Get all regions
GET /api/filters/regions
→ ["Asia", "Europe", "North America", ...]

# Get all PEST values
GET /api/filters/pest
→ ["Political", "Economic", "Social", "Technology"]

# Get all sources
GET /api/filters/sources
→ ["Reuters", "Bloomberg", "TechCrunch", ...]

# Get all SWOT values
GET /api/filters/swot
→ ["Strength", "Weakness", "Opportunity", "Threat"]

# Get all countries
GET /api/filters/countries
→ ["USA", "India", "China", "Germany", ...]

# Get all cities
GET /api/filters/cities
→ ["New York", "Delhi", "Beijing", "Berlin", ...]
```

## Frontend Usage Examples

### Using the API Client

```javascript
import { 
  fetchData, 
  fetchAnalyticsSummary, 
  fetchAnalyticsByYear, 
  fetchFilters 
} from '../api/client';

// Get data with filters
const filters = { 
  endYear: 2024, 
  sector: "Technology" 
};
const response = await fetchData(filters, page=1, limit=20);
console.log(response.data.data); // Array of records
console.log(response.data.pagination); // Pagination info

// Get summary analytics
const summary = await fetchAnalyticsSummary({ sector: "Technology" });
console.log(summary.data.data.avgIntensity); // 72.5

// Get yearly trends
const yearly = await fetchAnalyticsByYear({ sector: "Technology" });
console.log(yearly.data.data); // Year-wise data

// Get filter options
const filters = await fetchFilters();
console.log(filters.years); // [2020, 2021, ...]
console.log(filters.topics); // ["AI", "Blockchain", ...]
```

## Advanced Usage Scenarios

### 1. Get Top 5 Most Intense Topics in 2024

```bash
curl "http://localhost:5000/api/data/analytics/by-topic?endYear=2024" | \
  jq 'sort_by(.avgIntensity) | reverse | .[0:5]'
```

### 2. Filter Data by Multiple Criteria

```javascript
const filters = {
  endYear: 2024,
  sector: "Technology",
  region: "Asia",
  country: "India"
};
const response = await fetchData(filters, 1, 50);
```

### 3. Get Regional Performance

```bash
curl "http://localhost:5000/api/data/analytics/by-region?sector=Technology"
```

### 4. Paginate Large Datasets

```javascript
// Get page 5, 100 records per page
const response = await fetchData(filters, page=5, limit=100);

// Total pages: pagination.pages
// Current page: pagination.page
// Total records: pagination.total
```

## Error Handling

### Common Errors

```json
// 500 - Server Error
{
  "success": false,
  "error": "MongoDB connection failed"
}

// 400 - Bad Request
{
  "success": false,
  "error": "Invalid filter parameter"
}
```

### Example Error Handling in Frontend

```javascript
try {
  const response = await fetchData(filters);
  setData(response.data.data);
} catch (error) {
  console.error('API Error:', error.response?.data?.error);
  showErrorToast('Failed to fetch data');
}
```

## Performance Tips

1. **Pagination**: Always use pagination for large datasets
2. **Filters**: Apply filters on server (cheaper than client-side)
3. **Caching**: Cache filter options after first load
4. **Debouncing**: Debounce filter changes by 300ms
5. **Limits**: Don't request more than necessary with `limit` parameter

## Example: Complete Filter Flow

```javascript
// 1. Load filter options on mount
useEffect(() => {
  const options = await fetchFilters();
  setFilterOptions(options);
}, []);

// 2. When filter changes, fetch data
const handleFilterChange = async (newFilters) => {
  const response = await fetchData(newFilters, 1); // Reset to page 1
  setData(response.data.data);
  setPagination(response.data.pagination);
};

// 3. For pagination
const handlePageChange = async (newPage) => {
  const response = await fetchData(currentFilters, newPage);
  setData(response.data.data);
  setCurrentPage(newPage);
};
```

---

**Use these endpoints to build any custom functionality!**
