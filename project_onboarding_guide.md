# 🏏 Bat Selector: Project Onboarding Guide

Welcome to the team! This guide is designed to help you understand the **Bat Selector** project, even if you're new to some of these technologies. Think of this as your map to the codebase.

---

## 1. What is this project?
Imagine we are building a **smart catalog** for cricket bats.
- **The Problem**: Choosing a cricket bat is hard. There are too many sizes, weights, and types.
- **Our Solution**: A web app that asks for your height and skill level, then recommends the perfect bat. It also lets you compare bats side-by-side.

---

## 2. The Toolbox (Tech Stack)
Here are the tools we used to build this, explained simply:

- **Next.js (The Engine)**: This is our framework. It handles all the "pages" (like Home, Login, Profile) and makes the website fast.
- **TypeScript (The Safety Net)**: Instead of just writing JavaScript, we use TypeScript. It warns us if we try to do something silly, like trying to multiply a "name" by a number.
- **Tailwind CSS (The Stylist)**: Instead of writing separate CSS files, we add classes directly to our HTML (like `text-red-500` for red text). It helps us build beautiful designs quickly.
- **Context API (The Brain)**: This is how our app "remembers" things. For example, when you log in, the `AuthContext` remembers who you are so you don't have to log in again on every page.

---

## 3. How the Project is Organized
If you open the project folder, here is what matters:

### 📂 `app/` (The Pages)
This is where the website's pages live. The folder structure matches the URL.
- `app/page.tsx` → The Homepage (`/`)
- `app/login/page.tsx` → The Login Page (`/login`)
- `app/bats/[id]/page.tsx` → A specific bat's page (e.g., `/bats/bat_001`)

### 📂 `components/` (The Lego Blocks)
We don't write the same code twice. We build reusable "blocks" here.
- `BatCard.tsx`: The card that shows a bat's image and price. We use this everywhere!
- `Navigation.tsx`: The top menu bar.

### 📂 `data/` (The Inventory)
- `bats.json`: This is a simple file that acts as our "database". It contains the list of all 25 bats with their details (price, weight, image).

### 📂 `contexts/` (The State)
- `AuthContext.tsx`: Handles Login/Logout.
- `BatContext.tsx`: Handles the "Compare" feature (adding bats to the comparison list).

---

## 4. Key Concepts to Understand

### 🔐 Authentication (Login)
We didn't build a complex backend server. Instead, we use **LocalStorage**.
- When you register, we save your user details right in your browser.
- When you log in, we check if the password matches what is saved in the browser.
- *Note: In a real "big" app, we would use a real database, but this is perfect for a demo!*

### 📏 The Recommendation Logic
How do we know which bat to suggest? It's simple math:
- If you are **taller than 160cm** (approx 5'3"), you need a **Full Size (SH)** bat.
- If you are **shorter**, you need a **Small** bat.
- We also look at your "Skill Level" to suggest cheaper or more expensive bats.

### 🎨 The "Cricket Theme"
We customized `tailwind.config.ts` to add our own colors:
- `bg-cricket-green`: A deep green like a test match jersey.
- `text-cricket-red`: A bright red like a cricket ball.
- We use these everywhere to give the app a sporty feel.

---

## 5. Where to Start?
If you want to play around with the code, try these tasks:
1.  **Change a Color**: Go to `app/globals.css` or `tailwind.config.ts` and change the `cricket-red` color. See how it updates all the buttons!
2.  **Add a Bat**: Open `data/bats.json` and copy-paste a bat entry to make a new one. Give it a funny name.
3.  **Update the Homepage**: Go to `app/page.tsx` and change the welcome text.

Happy Coding! 🏏
