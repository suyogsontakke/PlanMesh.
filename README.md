<div align="center">
  <h1 style="font-size: 3rem;">Plan<span style="color: #bef264;">Mesh</span>.</h1>
  <h3>Curate Your Reality. No Basic Trips.</h3>
</div>

## 🚀 How to Run (GitHub & Vercel)

This project uses **Vite** and **React**. It is designed to be deployed on **Vercel** or **Netlify**.

### 📦 1. Installation
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```

### 🔑 2. Environment Variables (Crucial!)
You need a Google Gemini API Key.
1.  Create a file named `.env` in the root directory.
2.  Add your key:
    ```env
    VITE_API_KEY=your_gemini_api_key_here
    ```
    *(Note: The .env file is ignored by Git for security.)*

### 💻 3. Local Development
Start the development server:
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

### ☁️ 4. Deploying to Vercel
1.  Push your code to GitHub.
2.  Go to [Vercel.com](https://vercel.com) and Import your repository.
3.  In the **Configure Project** screen, find **Environment Variables**.
4.  Add a new variable:
    *   **Name:** `VITE_API_KEY`
    *   **Value:** *(Paste your Gemini API Key)*
5.  Click **Deploy**.
