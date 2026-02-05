# 🚀 Step-by-Step Implementation Guide

Follow these steps to get your dashboard up and running:

## Step 1: Prepare Your Data

1. **Get your jsondata.json file** and place it in:
   ```
   d:\projects\blackcoffer\data\jsondata.json
   ```

2. Verify the JSON structure contains fields like:
   - `end_year`, `intensity`, `sector`, `topic`
   - `region`, `country`, `city`
   - `pestle`, `swot`, `source`
   - `relevance`, `likelihood`

## Step 2: Setup MongoDB

### Option A: Local MongoDB
1. [Download and install MongoDB](https://www.mongodb.com/try/download/community)
2. Start MongoDB:
   ```bash
   mongod
   ```
3. Default connection: `mongodb://localhost:27017/blackcoffer`

### Option B: MongoDB Atlas (Cloud)
1. [Create free account](https://www.mongodb.com/cloud/atlas)
2. Create a cluster and get connection string
3. Will look like: `mongodb+srv://user:pass@cluster.mongodb.net/blackcoffer`

## Step 3: Backend Installation

Open PowerShell and navigate to backend:

```bash
cd d:\projects\blackcoffer\backend
```

Install dependencies:
```bash
npm install
```

Create `.env` file (copy from `.env.example`):
```
MONGO_URI=mongodb://localhost:27017/blackcoffer
PORT=5000
NODE_ENV=development
```

**If using MongoDB Atlas:**
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blackcoffer
PORT=5000
NODE_ENV=development
```

Import your data:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

✅ You should see:
```
MongoDB connected
Server running on port 5000
```

Keep this terminal open!

## Step 4: Frontend Installation

Open **another PowerShell** window:

```bash
cd d:\projects\blackcoffer\frontend
```

Install dependencies:
```bash
npm install
```

The `.env.local` should already have:
```
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

✅ You should see:
```
  Local:        http://localhost:5173/
```

## Step 5: Open Dashboard

Open your browser and go to:
```
http://localhost:5173
```

You should see the beautiful dashboard with:
- 📊 Interactive charts
- 🎯 Filter panels
- 📈 Analytics cards
- 📋 Data table

## 🎮 Test the Dashboard

1. **Test Filters**: Click on filter categories in the left panel
2. **Select Values**: Check boxes to apply filters
3. **View Updates**: Charts and data update automatically
4. **Clear Filters**: Click "Clear All" to reset
5. **Browse Data**: Use pagination arrows at bottom
6. **View Analytics**: Summary cards update with filtered data

## 📊 Available Charts

- **Line Chart**: Trends over years
- **Bar Chart**: Intensity by topic
- **Scatter Chart**: Intensity vs Relevance
- **Pie Chart**: Likelihood distribution
- **Summary Cards**: Key metrics

## 🔧 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: 
- Start MongoDB: `mongod`
- Or change MONGO_URI to Atlas connection string

### API Not Responding
```
Error: Failed to fetch from http://localhost:5000/api
```
**Solution**:
- Ensure backend is running (`npm run dev` in backend folder)
- Check backend is on port 5000
- Verify VITE_API_URL is correct in frontend

### No Data in Dashboard
```
Analytics shows 0 records
```
**Solution**:
- Run `npm run seed` in backend folder
- Check that jsondata.json exists in data/ folder
- Verify MongoDB has data: Connect to MongoDB and check

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```
**Solution**:
- Kill the process using port 5000
- Or change PORT in .env file

## 📁 Project Files Created

```
backend/
├── server.js                 (Express server)
├── models/DataModel.js      (MongoDB schema)
├── routes/
│   ├── dataRoutes.js        (Data API)
│   └── filterRoutes.js      (Filter API)
├── scripts/seedData.js      (Data import)
├── package.json
└── .env                      (Your config)

frontend/
├── src/
│   ├── api/client.js        (API calls)
│   ├── components/
│   │   ├── Dashboard.jsx    (Main component)
│   │   ├── FilterPanel.jsx  (Filters)
│   │   ├── Charts.jsx       (Visualizations)
│   │   └── DataTable.jsx    (Table)
│   └── App.jsx
├── .env.local               (Your config)
└── package.json
```

## 💡 Next Steps

1. ✅ Complete above steps
2. 📊 Explore dashboard functionality
3. 🎨 Customize colors/styles in CSS files
4. 📈 Add more chart types in Charts.jsx
5. 🔍 Add more filters based on your data
6. 🚀 Deploy to production

## 🔑 Important: Environment Setup

**Backend Terminal (Port 5000)**
```bash
cd backend
npm run dev
```

**Frontend Terminal (Port 5173)**
```bash
cd frontend
npm run dev
```

**Keep BOTH terminals running!**

---

## 📞 Quick Commands Reference

```bash
# Backend
cd backend
npm install              # Install dependencies
npm run seed            # Import JSON data
npm run dev             # Start server

# Frontend
cd frontend
npm install              # Install dependencies
npm run dev             # Start dev server
npm run build           # Build for production
```

---

**Your dashboard is ready to go! 🎉**
