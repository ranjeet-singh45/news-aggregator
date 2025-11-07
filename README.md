# 🗞️ News Aggregator

A simple and elegant **News Aggregator Web App** built with **Node.js**, **Express**, **EJS**, and **Tailwind CSS**.  
It fetches live news articles from the [NewsAPI](https://newsapi.org/) and displays them in a clean, responsive interface.

---

## 🚀 Features

- 🏠 View top headlines from India  
- 🔍 Search for news articles by keyword  
- 📅 Filter news by a specific date  
- 🕒 Sort news by most recent  
- ⚡ Clean and responsive UI (TailwindCSS)  
- 🔁 Automatically formats published times (e.g., “2h ago”)  
---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | EJS templates, TailwindCSS |
| **Backend** | Node.js, Express |
| **API** | [NewsAPI.org](https://newsapi.org/) |
| **Environment Management** | dotenv |
| **HTTP Client** | Axios |

---

## ⚙️ Installation & Setup

 1. Clone the repository

```
git clone https://github.com/ranjeet-singh45/news-aggregator.git
cd news-aggregator
```

2. Install dependencies
 ```
npm install
```
3. Get a NewsAPI key
   
   - Sign up at https://newsapi.org/
   
   - Copy your API key.

4. Create a .env file
   ```
   NEWSAPI_KEY=your_actual_api_key_here
   ```
5. Run the app
   ```
   node server.js
   ```
6. Visit the app

   - Go to → http://localhost:3000
