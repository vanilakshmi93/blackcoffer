# ⚡ Quick Reference Card

**Print this page or bookmark it!**

## 🚀 Getting Started (5 Minutes)

### Terminal 1: Start Backend
```bash
cd d:\projects\blackcoffer\backend
npm install        # First time only
npm run dev
```

**Wait for:** `Server running on port 5000`

### Terminal 2: Start Frontend
```bash
cd d:\projects\blackcoffer\frontend
npm install        # First time only
npm run dev
```

**Wait for:** `Local: http://localhost:5173`

### Browser
```
Open: http://localhost:5173
```

---

## 📂 Important File Locations

```
d:\projects\blackcoffer\
├── backend/
│   ├── .env                    ← MongoDB connection
│   ├── server.js               ← Start here
│   ├── models/DataModel.js     ← Schema
│   ├── routes/
│   │   ├── dataRoutes.js       ← Data API
│   │   └── filterRoutes.js     ← Filter API
│   └── scripts/seedData.js     ← Import data
├── frontend/
│   ├── .env.local              ← API URL
│   ├── src/
│   │   ├── App.jsx             ← Root
│   │   ├── api/client.js       ← API calls
│   │   └── components/
│   │       ├── Dashboard.jsx   ← Main
│   │       ├── FilterPanel.jsx
│   │       ├── Charts.jsx
│   │       └── DataTable.jsx
│   └── package.json
└── data/
    └── jsondata.json           ← Your data
```

---

## 🔧 Commands Cheat Sheet

### Backend
```bash
npm install          # Install packages
npm run dev          # Start server
npm run seed         # Import JSON data
```

### Frontend
```bash
npm install          # Install packages
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview build
```

### Database
```bash
mongod               # Start local MongoDB
# MongoDB Atlas: Use connection string in .env
```

---

## 🌐 API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | GET | Check if server is running |
| `/api/data` | GET | Get data with filters |
| `/api/data/analytics/summary` | GET | Get summary metrics |
| `/api/data/analytics/by-year` | GET | Get yearly trends |
| `/api/filters/years` | GET | Get all years |
| `/api/filters/topics` | GET | Get all topics |
| `/api/filters/sectors` | GET | Get all sectors |
| `/api/filters/regions` | GET | Get all regions |
| `/api/filters/pest` | GET | Get all PEST values |
| `/api/filters/sources` | GET | Get all sources |
| `/api/filters/swot` | GET | Get all SWOT values |
| `/api/filters/countries` | GET | Get all countries |
| `/api/filters/cities` | GET | Get all cities |

---

## 🔗 URLs

| What | URL |
|------|-----|
| Dashboard | `http://localhost:5173` |
| Backend API | `http://localhost:5000/api` |
| MongoDB Local | `mongodb://localhost:27017` |
| MongoDB Atlas | `mongodb+srv://...` |

---

## 📋 .env Files

### Backend: `backend/.env`
```env
MONGO_URI=mongodb://localhost:27017/blackcoffer
PORT=5000
NODE_ENV=development
```

### Frontend: `frontend/.env.local`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎯 Common Tasks

### Import New Data
```bash
# 1. Replace jsondata.json in data/ folder
# 2. In backend folder:
npm run seed
```

### Change MongoDB URI
1. Edit `backend/.env`
2. Change MONGO_URI value
3. Restart backend: `npm run dev`

### Change API Port
1. Edit `backend/.env` PORT value
2. Update `frontend/.env.local` VITE_API_URL
3. Restart both

### Clear Database
```bash
# Using MongoDB Compass or Atlas:
# Collections → data → Delete Collection
# Then run: npm run seed
```

---

## 🐛 Quick Fixes

| Problem | Solution |
|---------|----------|
| "Cannot connect to MongoDB" | Start mongod or check .env MONGO_URI |
| "Port 5000 already in use" | Change PORT in .env or close other apps |
| "API not found" | Verify VITE_API_URL in frontend/.env.local |
| "No data showing" | Run `npm run seed` in backend folder |
| "Dashboard won't load" | Check browser console (F12) for errors |
| "Charts look wrong" | Clear browser cache (Ctrl+Shift+Delete) |

---

## 📊 Dashboard Features

**Filters**
- End Year, Topics, Sector, Region
- PEST, Source, SWOT, Country, City

**Charts**
- Line Chart: Yearly trends
- Bar Chart: Intensity by topic
- Scatter Chart: Intensity vs Relevance
- Pie Chart: Likelihood distribution

**Analytics**
- Summary cards with key metrics
- Data table with pagination
- Real-time filter updates

---

## 🔐 Security Notes

- ✅ Don't commit .env files (use .env.example)
- ✅ Use MongoDB Atlas for production
- ✅ Enable HTTPS in production
- ✅ Set NODE_ENV=production for production
- ✅ Use strong MongoDB passwords
- ✅ Whitelist IPs in MongoDB Atlas

---

## 📦 Key Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | 19.2 | UI Library |
| express | 4.18 | Backend Framework |
| mongoose | 8.0 | MongoDB ODM |
| recharts | 2.10 | Charting Library |
| axios | 1.6 | HTTP Client |
| vite | 7.2 | Build Tool |

---

## 🎨 Customization Quick Links

- **Change colors**: Edit `Dashboard.css` gradients
- **Add filters**: Add route in `filterRoutes.js`, update `FilterPanel.jsx`
- **Add charts**: Import chart in `Charts.jsx`, add visualization
- **Change layout**: Modify grid in CSS files
- **Add pages**: Create component, add route in `App.jsx`

---

## 📚 Documentation Files

| File | Content |
|------|---------|
| `README.md` | Project overview |
| `SETUP_GUIDE.md` | Detailed setup instructions |
| `API_DOCS.md` | API reference & examples |
| `ARCHITECTURE.md` | System design & flow |
| `CUSTOMIZATION.md` | How to extend dashboard |
| `CHECKLIST.md` | Verification checklist |

---

## 🆘 Need Help?

1. **Check logs**: Look at terminal output
2. **Check console**: F12 in browser → Console tab
3. **Check docs**: Read relevant .md file
4. **Test endpoint**: `curl http://localhost:5000/api/health`
5. **Verify .env**: Check both backend and frontend .env files
6. **Restart servers**: Stop and start both servers fresh

---

## 🚀 Deployment Checklist

- [ ] Build frontend: `npm run build` in frontend/
- [ ] Set production MONGO_URI (MongoDB Atlas)
- [ ] Set NODE_ENV=production in backend
- [ ] Deploy backend (Railway, Heroku, Render)
- [ ] Deploy frontend (Vercel, Netlify)
- [ ] Set VITE_API_URL to production backend URL
- [ ] Test all filters and charts in production
- [ ] Monitor error logs
- [ ] Set up backup strategy

---

## 💡 Pro Tips

1. **Use VS Code REST Client** to test APIs without curl
2. **Use MongoDB Compass** to visualize database
3. **Use React DevTools** to debug components
4. **Use DevTools Network tab** to see API calls
5. **Use `npm run seed` frequently** when changing data
6. **Keep both terminals visible** side by side
7. **Use `git` to track changes** (especially customizations)
8. **Test on mobile** regularly with DevTools

---

**Print this for your desk! 📌**

**Last Updated:** January 22, 2026
**Version:** 1.0.0
**Status:** Ready to Use ✅
