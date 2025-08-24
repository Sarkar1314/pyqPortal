# ✅ Render Deployment Checklist

## 🔧 **Before Deployment**
- [ ] Code is committed to GitHub
- [ ] MongoDB Atlas account created
- [ ] Render account created
- [ ] All dependencies installed locally

## 🌐 **MongoDB Atlas Setup**
- [ ] Cluster created (free tier)
- [ ] Database user created
- [ ] Network access configured (0.0.0.0/0)
- [ ] Connection string copied

## 🚀 **Backend Deployment**
- [ ] New Web Service created on Render
- [ ] GitHub repo connected
- [ ] Environment variables set:
  - [ ] NODE_ENV=production
  - [ ] PORT=10000
  - [ ] MONGODB_URI=[your-connection-string]
  - [ ] JWT_SECRET=[your-secret-key]
  - [ ] CORS_ORIGIN=[frontend-url]
- [ ] Build command: `npm install`
- [ ] Start command: `npm start`
- [ ] Service deployed successfully

## 🎨 **Frontend Deployment**
- [ ] New Static Site created on Render
- [ ] GitHub repo connected
- [ ] Build command: `npm install && npm run build`
- [ ] Publish directory: `build`
- [ ] Environment variable: REACT_APP_API_URL=[backend-url]
- [ ] Site deployed successfully

## 🔗 **Configuration**
- [ ] Backend CORS updated with frontend URL
- [ ] Frontend API URL updated with backend URL
- [ ] Both services redeployed

## 🧪 **Testing**
- [ ] Backend health check: `/health` endpoint
- [ ] Frontend loads without errors
- [ ] User registration works
- [ ] User login works
- [ ] File upload works (temporary)
- [ ] File download works (temporary)

## 🔐 **Admin Setup**
- [ ] Backend shell accessed
- [ ] Admin user created: `npm run create-admin`
- [ ] Admin login tested

## 📁 **File Storage (Important!)**
- [ ] Understand current limitation (ephemeral storage)
- [ ] Plan migration to cloud storage (AWS S3)

## 🎉 **Deployment Complete!**
- [ ] Both services running
- [ ] Database connected
- [ ] Authentication working
- [ ] File operations working (temporarily)

---

**🚨 Remember: Files will be deleted on Render free tier after inactivity!**
**🔄 Next step: Migrate to cloud storage for production use.**
