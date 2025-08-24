# 🚀 Render Deployment Guide for PYQ Portal

## 📋 **Prerequisites**
- GitHub account with your PYQ Portal code
- MongoDB Atlas account (free tier)
- Render account (free tier available)

---

## 🔧 **Step 1: Prepare Your Code**

### **1.1 Update Frontend API Configuration**
Create a new file: `frontend/.env.production`
```bash
REACT_APP_API_URL=https://your-backend-name.onrender.com
```

### **1.2 Build Frontend for Production**
```bash
cd frontend
npm run build
```

---

## 🌐 **Step 2: Set Up MongoDB Atlas**

### **2.1 Create MongoDB Atlas Cluster**
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create free account
3. Create new cluster (free tier)
4. Set up database access (username/password)
5. Set up network access (allow all IPs: 0.0.0.0/0)

### **2.2 Get Connection String**
1. Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string
4. Replace `<password>` with your actual password

**Example:**
```
mongodb+srv://username:password@cluster.mongodb.net/pyq-portal
```

---

## 🚀 **Step 3: Deploy Backend to Render**

### **3.1 Create Render Account**
1. Go to [Render](https://render.com)
2. Sign up with GitHub

### **3.2 Deploy Backend Service**
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure the service:

**Basic Settings:**
- **Name**: `pyq-portal-backend`
- **Environment**: `Node`
- **Region**: Choose closest to your users
- **Branch**: `main` or `master`

**Build & Deploy:**
- **Build Command**: `npm install`
- **Start Command**: `npm start`

**Environment Variables:**
```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/pyq-portal
JWT_SECRET=your-super-secret-jwt-key-change-in-production
CORS_ORIGIN=https://your-frontend-domain.onrender.com
```

### **3.3 Wait for Deployment**
- Render will automatically build and deploy
- You'll get a URL like: `https://pyq-portal-backend.onrender.com`

---

## 🎨 **Step 4: Deploy Frontend to Render**

### **4.1 Deploy Frontend Service**
1. Click "New +" → "Static Site"
2. Connect your GitHub repository
3. Configure the service:

**Basic Settings:**
- **Name**: `pyq-portal-frontend`
- **Branch**: `main` or `master`
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `build`

**Environment Variables:**
```
REACT_APP_API_URL=https://your-backend-name.onrender.com
```

### **4.2 Wait for Deployment**
- You'll get a URL like: `https://pyq-portal-frontend.onrender.com`

---

## 🔗 **Step 5: Update CORS Configuration**

### **5.1 Update Backend CORS**
In your backend environment variables on Render:
```
CORS_ORIGIN=https://your-frontend-name.onrender.com
```

### **5.2 Redeploy Backend**
- Render will automatically redeploy when you update environment variables

---

## 🧪 **Step 6: Test Your Deployment**

### **6.1 Test Backend**
1. Visit: `https://your-backend-name.onrender.com/health`
2. Should see: `{"status":"OK","message":"PYQ Portal Backend is running"}`

### **6.2 Test Frontend**
1. Visit your frontend URL
2. Try to register/login
3. Test file upload/download

---

## 🔐 **Step 7: Create Admin User**

### **7.1 Access Backend Console**
1. Go to your backend service on Render
2. Click "Shell" tab
3. Run the admin creation script:

```bash
npm run create-admin
```

### **7.2 Admin Credentials**
- **Email**: `admin@pyqportal.com`
- **Password**: `admin123`
- **Role**: `admin`

---

## 📁 **Step 8: File Storage (Important!)**

### **⚠️ Current Limitation**
- Render's free tier has **ephemeral storage**
- Files uploaded will be **deleted after inactivity**
- **Not suitable for production file storage**

### **🔄 Solution: Migrate to Cloud Storage**
1. **AWS S3** (recommended)
2. **Google Cloud Storage**
3. **Firebase Storage**

---

## 🚨 **Common Issues & Solutions**

### **Issue 1: Build Fails**
**Solution**: Check package.json has all dependencies

### **Issue 2: CORS Error**
**Solution**: Verify CORS_ORIGIN environment variable

### **Issue 3: MongoDB Connection Failed**
**Solution**: Check MONGODB_URI and network access

### **Issue 4: File Upload Fails**
**Solution**: Files are stored locally (ephemeral on Render)

---

## 💰 **Cost Breakdown (Monthly)**

### **Render Free Tier:**
- **Backend**: Free (with limitations)
- **Frontend**: Free
- **Total**: $0/month

### **MongoDB Atlas Free Tier:**
- **Database**: Free (512MB)
- **Total**: $0/month

### **Total Cost**: $0/month (free tier)

---

## 🔄 **Next Steps After Deployment**

1. **Set up custom domain** (optional)
2. **Migrate to cloud storage** (AWS S3)
3. **Set up monitoring** and logging
4. **Configure backups** for database
5. **Set up CI/CD** pipeline

---

## 📞 **Need Help?**

- **Render Docs**: [docs.render.com](https://docs.render.com)
- **MongoDB Atlas Docs**: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- **GitHub Issues**: Check your repository issues

---

**🎉 Congratulations! Your PYQ Portal is now deployed on Render!**
