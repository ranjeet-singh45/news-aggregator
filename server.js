// server.js
require("dotenv").config();
const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

const NEWSAPI_KEY = process.env.NEWSAPI_KEY;
if (!NEWSAPI_KEY) {
  console.error("Missing NEWSAPI_KEY in environment. Set it in .env or env vars.");
  process.exit(1);
}

async function fetchNews(url, params = {}) {
  try {
    const resp = await axios.get(url, { params });
    return resp.data;
  } catch (err) {
    const msg = err.response
      ? `NewsAPI error ${err.response.status}: ${JSON.stringify(err.response.data)}`
      : err.message;
    throw new Error(msg);
  }
}

// helper for pagination
function parsePagination(req) {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const pageSize = Math.min(parseInt(req.query.pageSize) || 20, 100);
  return { page, pageSize };
}

function defaultMeta(overrides = {}) {
  return Object.assign(
    {
      page: 1,
      pageSize: 20,
      totalResults: 0,
      q: undefined,
      date: undefined,
    },
    overrides
  );
}

// ✅ Home route
app.get("/", async (req, res) => {
  try {
    const { page, pageSize } = parsePagination(req);
    const data = await fetchNews("https://newsapi.org/v2/top-headlines", {
      country: "in",
      apiKey: NEWSAPI_KEY,
      page,
      pageSize,
    });

    const meta = defaultMeta({
      totalResults: data.totalResults || 0,
      page,
      pageSize,
    });

    res.render("index", { news: data.articles || [], meta });
  } catch (error) {
    console.error("Error fetching news:", error.message);
    res.status(500).send("Error fetching news. Please try again later.");
  }
});

// ✅ Search route
app.get("/search", async (req, res) => {
  try {
    const searchTerm = (req.query.search || "").trim();
    if (!searchTerm) return res.redirect("/");

    const { page, pageSize } = parsePagination(req);
    const data = await fetchNews("https://newsapi.org/v2/everything", {
      q: searchTerm,
      sortBy: "relevancy",
      language: "en",
      apiKey: NEWSAPI_KEY,
      page,
      pageSize,
    });

    const meta = defaultMeta({
      q: searchTerm,
      totalResults: data.totalResults || 0,
      page,
      pageSize,
    });

    res.render("index", { news: data.articles || [], meta });
  } catch (error) {
    console.error("Error fetching search results:", error.message);
    res.status(500).send("Error fetching search results. Please try again later.");
  }
});

// ✅ Sort by date
app.get("/sort-by-date", async (req, res) => {
  try {
    const { page, pageSize } = parsePagination(req);
    const data = await fetchNews("https://newsapi.org/v2/top-headlines", {
      country: "in",
      apiKey: NEWSAPI_KEY,
      page,
      pageSize,
    });

    const articles = (data.articles || []).sort(
      (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
    );

    const meta = defaultMeta({
      totalResults: data.totalResults || 0,
      page,
      pageSize,
    });

    res.render("index", { news: articles, meta });
  } catch (error) {
    console.error("Error sorting articles by date:", error.message);
    res.status(500).send("Error sorting articles by date. Please try again later.");
  }
});

// ✅ News by specific date
app.get("/news-by-date", async (req, res) => {
  try {
    const date = req.query.date;
    if (!date) return res.status(400).send("Please provide a date using ?date=YYYY-MM-DD");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
      return res.status(400).send("Date must be in YYYY-MM-DD format");

    const { page, pageSize } = parsePagination(req);
    const q = req.query.q || "news";

    const from = `${date}T00:00:00`;
    const to = `${date}T23:59:59`;

    const data = await fetchNews("https://newsapi.org/v2/everything", {
      q,
      from,
      to,
      sortBy: "popularity",
      language: "en",
      apiKey: NEWSAPI_KEY,
      page,
      pageSize,
    });

    const meta = defaultMeta({
      date,
      q,
      totalResults: data.totalResults || 0,
      page,
      pageSize,
    });

    res.render("index", { news: data.articles || [], meta });
  } catch (error) {
    console.error("Error fetching news by date:", error.message);
    res.status(500).send("Error fetching news by date. Please try again later.");
  }
});

// ✅ Server start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
