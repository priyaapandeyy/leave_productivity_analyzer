# Deployment Guide

## Prerequisites for Deployment

1. **MongoDB Database**: Set up a MongoDB database (MongoDB Atlas recommended for cloud deployment)
2. **Environment Variables**: Configure all required environment variables

## Environment Variables

Create a `.env` file (or set in your deployment platform) with:

```env
DATABASE_URL="mongodb+srv://username:password@cluster.mongodb.net/leave-productivity-analyzer?retryWrites=true&w=majority"
NEXT_PUBLIC_APP_URL="https://your-app-url.vercel.app"
```

## Deploy to Vercel

1. **Install Vercel CLI** (optional):
   ```bash
   npm i -g vercel
   ```

2. **Deploy via Vercel Dashboard**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables in the project settings
   - Click "Deploy"

3. **Deploy via CLI**:
   ```bash
   vercel
   ```

4. **Set Environment Variables in Vercel**:
   - Go to Project Settings → Environment Variables
   - Add `DATABASE_URL` and `NEXT_PUBLIC_APP_URL`

5. **Run Prisma Migrations**:
   After deployment, you may need to run:
   ```bash
   vercel env pull .env.local
   npx prisma generate
   npx prisma db push
   ```

## Deploy to Netlify

1. **Build Settings**:
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Node version: `18.x` or higher

2. **Environment Variables**:
   - Go to Site Settings → Environment Variables
   - Add `DATABASE_URL` and `NEXT_PUBLIC_APP_URL`

3. **Deploy**:
   - Connect your GitHub repository
   - Configure build settings
   - Deploy!

## Post-Deployment Steps

1. **Initialize Database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

2. **Verify Deployment**:
   - Visit your deployed URL
   - Test file upload functionality
   - Verify database connections

## MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user
3. Whitelist your IP address (or use `0.0.0.0/0` for all IPs - not recommended for production)
4. Get your connection string
5. Replace `<password>` and `<dbname>` in the connection string

## Troubleshooting

### Build Errors
- Ensure all dependencies are in `package.json`
- Check Node.js version (should be 18+)
- Verify environment variables are set

### Database Connection Issues
- Check MongoDB connection string format
- Verify IP whitelist in MongoDB Atlas
- Ensure database user has proper permissions

### Prisma Issues
- Run `npx prisma generate` before building
- Ensure `DATABASE_URL` is set correctly
- Check Prisma schema for errors


