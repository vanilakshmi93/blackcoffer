# API Quick Reference

**Base URL:** `http://localhost:5000/api`

---

## Main Endpoints

### Get Data with Filters
```bash
GET /api/data?endYear=2024&topic=AI&page=1&limit=20
```

**Returns:** Array of data records with pagination info

### Get Statistics
```bash
GET /api/data/analytics/summary?sector=Technology
```

**Returns:** Average intensity, relevance, likelihood, total records

### Get Yearly Trends
```bash
GET /api/data/analytics/by-year?region=Asia
```

**Returns:** Data grouped by year with statistics

---

## Filter Options (Get Unique Values)

```bash
GET /api/filters/years      → [2020, 2021, 2022, ...]
GET /api/filters/topics     → ["AI", "Blockchain", ...]
GET /api/filters/sectors    → ["Technology", "Energy", ...]
GET /api/filters/regions    → ["Asia", "Europe", ...]
GET /api/filters/pest       → [value1, value2, ...]
GET /api/filters/sources    → ["Reuters", "BBC", ...]
GET /api/filters/swot       → ["Strength", "Weakness", ...]
GET /api/filters/countries  → ["India", "USA", ...]
GET /api/filters/cities     → ["Delhi", "Mumbai", ...]
```

---

## Testing API

### In Browser
```
http://localhost:5000/api/data
http://localhost:5000/api/filters/years
```

### In Terminal
```bash
curl http://localhost:5000/api/data?topic=AI
```

---

## Example Response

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
      "likelihood": 80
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

---

## Frontend Usage

See [frontend/src/api/client.js](frontend/src/api/client.js) for ready-made functions
