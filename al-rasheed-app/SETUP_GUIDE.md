# Al Rasheed University App - Setup Guide

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Python 3.9+ installed
- Node.js 18+ installed
- Docker (optional, for database)
- Expo CLI: `npm install -g expo-cli`

---

## Step 1: Start the Python Backend

```bash
cd /workspace/al-rasheed-app

# Install Python dependencies
pip install fastapi uvicorn sqlalchemy pydantic python-jose[cryptography] passlib[bcrypt] python-multipart

# Run the backend server
python admin_host.py
```

The API will be available at: `http://localhost:8000`
API Docs: `http://localhost:8000/docs`

**First Time Setup:**
When you run the backend for the first time, it will:
1. Create the SQLite database automatically
2. Prompt you to create an admin user
3. Seed sample data (courses, announcements)

---

## Step 2: Start the Mobile App

```bash
cd /workspace/al-rasheed-app/mobile-app

# Install dependencies
npm install

# Start Expo development server
npx expo start
```

Then:
- Press `a` to open on Android Emulator
- Press `i` to open on iOS Simulator
- Scan QR code with Expo Go app on your physical device

---

## 🔧 Configuration

### For Android Emulator
The app is already configured to use `http://10.0.2.2:8000` which maps to your computer's localhost.

### For iOS Simulator
Change the API URL in `mobile-app/src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:8000';
```

### For Physical Device
1. Find your computer's IP address:
   - Windows: `ipconfig`
   - Mac/Linux: `ifconfig`
2. Update `mobile-app/src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://YOUR_IP_ADDRESS:8000';
```
3. Make sure your firewall allows port 8000

---

## 📱 Test Login

Use the credentials created during backend setup:
- **University ID**: Your admin ID (e.g., ADMIN001)
- **Password**: The password you set

Or use a test student account if you seeded one.

---

## 🐛 Troubleshooting

### "Network request failed"
- Ensure backend is running on port 8000
- Check API URL configuration for your platform
- Verify firewall settings

### "Module not found"
- Run `npm install` in the mobile-app directory
- Clear cache: `npx expo start -c`

### Backend won't start
- Ensure Python 3.9+ is installed
- Install dependencies: `pip install -r requirements.txt` (if exists)
- Check if port 8000 is already in use

---

## 📂 Project Structure

```
al-rasheed-app/
├── admin_host.py          # Python FastAPI backend
├── mobile-app/            # React Native frontend
│   ├── src/
│   │   ├── screens/       # App screens (Login, Dashboard, etc.)
│   │   ├── services/      # API clients
│   │   ├── constants/     # Colors, theme
│   │   └── components/    # Reusable UI components
│   └── package.json
└── SETUP_GUIDE.md         # This file
```

---

## 🎨 University Brand Colors

All UI components use the official brand colors:
- **Primary**: #1E3A8A (Dark Navy Blue)
- **Secondary**: #3B82F6 (Light Blue)
- **Accent**: #FDB4A2 (Soft Peach)

---

## Next Steps

1. ✅ Backend running
2. ✅ Mobile app connected
3. ➡️ Customize features
4. ➡️ Add more screens
5. ➡️ Integrate with university systems

Happy coding! 🎓
