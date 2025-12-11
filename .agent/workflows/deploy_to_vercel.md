---
description: How to deploy the Idea Muscle app to Vercel for free global access.
---

# Deploying "Idea Muscle" to Vercel

This workflow guides you through publishing your local app to the internet so you can use it on your smartphone from anywhere.

## Prerequisites
1.  A **GitHub** account.
2.  A **Vercel** account (Log inside with GitHub is easiest).

## Step 1: Initialize Git Repository
Run the following commands in your terminal to save your code version control:

```powershell
git init
git add .
git commit -m "Initial commit of Idea Muscle App"
```

## Step 2: Push to GitHub
1.  Go to [GitHub.com](https://github.com) and sign in.
2.  Click the **"+"** icon in the top right -> **New repository**.
3.  Name it `idea-muscle-app`.
4.  Leave it **Public** (or Private) and click **Create repository**.
5.  Copy the commands under **"…or push an existing repository from the command line"**. They look like this:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/idea-muscle-app.git
git branch -M main
git push -u origin main
```

Run those commands in your terminal.

## Step 3: Deploy on Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  Click **"Add New..."** -> **"Project"**.
3.  You should see your repository `idea-muscle-app` listed. Click **"Import"**.
4.  In the configuration screen:
    *   **Framework Preset**: It should auto-detect "Vite".
    *   **Root Directory**: `./` (default).
    *   **Build Command**: `npm run build` (default).
    *   **Output Directory**: `dist` (default).
5.  Click **"Deploy"**.

## Step 4: Access your App
Wait about 1 minute. Vercel will give you a domain (e.g., `idea-muscle-app.vercel.app`).
You can open this URL on your smartphone alongside your PC.

> [!NOTE]
> Remember: Data saved on your phone stays on your phone. Data saved on your PC stays on your PC.
