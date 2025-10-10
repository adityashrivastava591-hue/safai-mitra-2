# Vayu-Darpan: Air Quality Intelligence Dashboard

This is a data-driven intelligence platform for policymakers to combat air pollution in Delhi-NCR. It provides real-time analytics, source attribution, intervention analysis, and AI-powered recommendations.

## Local Development Setup

This project uses [Vite](https://vitejs.dev/) for a fast and modern local development experience. To run the dashboard locally, you need to set up your environment correctly.

### The Problem
Running the `index.html` file directly in a browser will fail because the application code tries to access `process.env.API_KEY` to get the Gemini API Key. The `process.env` object is part of the Node.js environment and is not available in browsers.

A local development server like Vite solves this by making environment variables available to the application in a secure way.

### Step-by-Step Instructions

**1. Prerequisites:**
   - You must have [Node.js](https://nodejs.org/) (which includes `npm`) installed on your computer.

**2. Install Dependencies:**
   - Open your terminal in the project's root directory (where `package.json` is located).
   - Run the following command to install all the necessary libraries:
     ```bash
     npm install
     ```

**3. Set Up Your API Keys:**
   - In the project's root directory, you'll find a file named `.env.example`.
   - Make a copy of this file and rename it to `.env`.
   - Open the new `.env` file and replace the placeholder values with your actual API keys. You will need a **Gemini API Key** and a **Google Maps API Key** (with the Maps JavaScript API enabled).

     ```
     VITE_API_KEY="YOUR_GEMINI_API_KEY_HERE"
     VITE_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY_HERE"
     ```

   - **Important:** The `.gitignore` file is configured to ignore `.env` files, ensuring you don't accidentally commit your secret keys to version control.

**4. Run the Development Server:**
   - In your terminal, run the following command to start the Vite development server:
     ```bash
     npm run dev
     ```
   - The terminal will display a local URL (usually `http://localhost:5173`).
   - Open this URL in your web browser to see the running application.

The dashboard will now load correctly, and any changes you make to the source code will be reflected instantly in the browser.