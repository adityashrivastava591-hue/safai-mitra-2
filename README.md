# Vayu-Darpan: Air Quality Intelligence Dashboard

This is a data-driven intelligence platform for policymakers to combat air pollution in Delhi-NCR. It provides real-time analytics, source attribution, intervention analysis, and AI-powered recommendations.

## Running the Application Locally

To run this application on your local machine, you will need to set up a development environment. This project uses [Vite](https://vitejs.dev/) to serve the application, which is necessary because the code needs access to environment variables (like API keys) that aren't available when you open the `index.html` file directly in a browser.

Follow these detailed steps to get the dashboard running without any errors.

### Step 1: Prerequisites

Before you begin, ensure you have the following installed on your computer:
- **[Node.js](https://nodejs.org/)**: Download and install the latest LTS version. Node.js includes `npm` (Node Package Manager), which is required to manage the project's dependencies.

You can verify your installation by opening a terminal or command prompt and running:
```bash
node -v
npm -v
```
You should see version numbers for both.

### Step 2: Install Project Dependencies

1.  **Navigate to the Project Directory**: Open your terminal or command prompt and navigate to the root folder of this project (the folder containing the `package.json` file).

2.  **Install Dependencies**: Run the following command. This will read the `package.json` file and download all the necessary libraries (like React, Recharts, etc.) into a `node_modules` folder.
    ```bash
    npm install
    ```

### Step 3: Set Up API Keys

The application requires two API keys to function correctly: one for the Google Gemini API (to generate data) and one for Google Maps (to display the map).

1.  **Create an Environment File**: In the root directory of the project, you will find a file named `.env.example`. Make a copy of this file and rename the copy to `.env`.

2.  **Add API Keys**: Open your new `.env` file with a text editor. Replace the placeholder text inside with your actual keys.

    ```env
    VITE_API_KEY="YOUR_GEMINI_API_KEY_HERE"
    VITE_GOOGLE_MAPS_API_KEY="YOUR_GOOGLE_MAPS_API_KEY_HERE"
    ```

3.  **How to Get Your API Keys**:
    *   **Gemini API Key**: You can get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey).
    *   **Google Maps API Key**:
        *   Go to the [Google Cloud Console](https://console.cloud.google.com/).
        *   Create a new project (or select an existing one).
        *   Go to **APIs & Services > Credentials** and create a new API key.
        *   **Crucially**, you must enable the **Maps JavaScript API** for this key. Go to **APIs & Services > Library**, search for "Maps JavaScript API", and enable it for your project.
        *   It is highly recommended to restrict your API key to prevent unauthorized use. You can restrict it to your local development URL (`localhost:*`) and your future production domain.

    **Security Note**: The `.gitignore` file in this project is already configured to ignore `.env` files. This is a security best practice to prevent you from accidentally committing your secret API keys to a public repository.

### Step 4: Run the Development Server

Once your dependencies are installed and your `.env` file is configured, you can start the local development server.

1.  **Start the Server**: In your terminal (still in the project's root directory), run the following command:
    ```bash
    npm run dev
    ```

2.  **View the Application**: The terminal will output a local address, which is typically `http://localhost:5173`. Open this URL in your web browser.

You should now see the Vayu-Darpan dashboard running! The server supports hot-reloading, meaning any changes you make to the source code will automatically update in the browser without needing a manual refresh.

### Troubleshooting
- **Error: `vite is not recognized...`**: This usually means the dependencies were not installed correctly. Stop the server (`Ctrl + C`) and run `npm install` again.
- **Map Not Loading / API Key Error**: Double-check that you have correctly named your `.env` file (not `.env.txt`), that the variable names are exactly `VITE_API_KEY` and `VITE_GOOGLE_MAPS_API_KEY`, and that your Google Maps key has the **Maps JavaScript API** enabled in the Cloud Console. After updating the `.env` file, you may need to restart the Vite server.
- **Other Issues**: If you encounter other problems, try deleting the `node_modules` folder and the `package-lock.json` file, then run `npm install` again to start fresh.
