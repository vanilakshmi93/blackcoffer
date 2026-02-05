# 🎯 START HERE - Beginner's Guide

**This is the ONLY file you need to get started!**

---

## What You Have

A **Data Dashboard** that:
- ✅ Shows data in beautiful charts
- ✅ Filters data by Year, Topic, Sector, Region, and more
- ✅ Displays data in a table with pagination
- ✅ Works with MongoDB database

---

## 5-Minute Setup

### Prerequisites
- Install [Node.js](https://nodejs.org/) (version 16+)
- Install [MongoDB](https://www.mongodb.com/try/download/community) OR use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud option)
- Have `jsondata.json` file ready

### 1️⃣ Prepare Data
Place your `jsondata.json` file here:
```
d:\projects\blackcoffer\data\jsondata.json
```

### 2️⃣ Start Backend (Terminal 1)

```bash
cd d:\projects\blackcoffer\backend
npm install
npm run seed
npm run dev
```

✅ **Wait for:** `Server running on port 5000`

### 3️⃣ Start Frontend (Terminal 2)

```bash
cd d:\projects\blackcoffer\frontend
npm install
npm run dev
```

✅ **Wait for:** `Local: http://localhost:5173`

### 4️⃣ Open Dashboard

Open your browser: **http://localhost:5173**

🎉 **Done!** You're running the dashboard!

---

## How It Works

```
You click filter → Dashboard updates → Charts & table change
```

That's it! All connections are already set up.

---

## Quick Commands

| What | Command |
|------|---------|
| Start backend | `cd backend && npm run dev` |
| Start frontend | `cd frontend && npm run dev` |
| Import data | `cd backend && npm run seed` |
| Install packages | `npm install` |
| Stop server | Press `Ctrl+C` in terminal |

---

## Files You Care About

```
backend/
  ├── .env          ← MongoDB connection (edit if needed)
  ├── server.js     ← Backend code
  └── models/DataModel.js  ← Database schema

frontend/
  ├── src/
  │   ├── App.jsx
  │   ├── api/client.js     ← API calls
  │   └── components/
  │       ├── Dashboard.jsx  ← Main page
  │       ├── FilterPanel.jsx
  │       ├── Charts.jsx
  │       └── DataTable.jsx

data/
  └── jsondata.json  ← Your data file
```

---

## Troubleshooting

### Problem: Port 5000 already in use
**Solution:** Change PORT in `.env` file (backend) to 5001

### Problem: MongoDB connection fails
**Solution:** 
- Make sure MongoDB is running (`mongod` command)
- OR check your MongoDB Atlas connection string in `.env`

### Problem: Frontend can't reach backend
**Solution:** Make sure backend is running on port 5000 before starting frontend

### Problem: No data showing
**Solution:** Run `npm run seed` in backend folder to import data

---

## Next Steps

Once it's running:
1. ✅ Try the filters
2. ✅ Hover over charts to see data
3. ✅ Change the page in the data table
4. ✅ Read [CUSTOMIZATION.md](CUSTOMIZATION.md) if you want to add features

---

## Environment Setup (One-Time Only)

### Backend `.env` file

**For Local MongoDB:**
```
MONGO_URI=mongodb://localhost:27017/blackcoffer
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/blackcoffer
PORT=5000
NODE_ENV=development
```

### Frontend `.env.local` file

```
VITE_API_URL=http://localhost:5000/api
```

---

## Need Help?

1. **Installation issues?** → Check Node.js version: `node --version`
2. **MongoDB issues?** → Check if MongoDB is running
3. **Code issues?** → Check browser console (F12) and terminal output
4. **Feature help?** → Read [CUSTOMIZATION.md](CUSTOMIZATION.md)

---

**That's all you need to know to get started! 🚀**
