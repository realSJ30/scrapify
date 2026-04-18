# Web Scraper App (Next.js + Puppeteer)

## Project Overview

This web app allows users to scrape specific domains by defining key fields. The scraper checks the website structure, extracts relevant data, and outputs it in **JSON format**, which can be exported or downloaded as `.json`.

---

## Tech Stack

* **Frontend:** Next.js
* **Backend Scraper:** Puppeteer (Node.js)
* **Database:** PostgreSQL (or any relational DB)
* **Queue / Worker (optional):** Redis + BullMQ for scalable scraping

---

## Core Features

### 1. Landing Page

* Hero section with value proposition and CTA
* How it works: 3-step explanation
* Example use cases: leads scraping, product monitoring, listings aggregation

---

### 2. Dashboard

* Sidebar: Projects, Runs, Saved Templates, Settings
* Main panel: dynamic content based on selection

---

### 3. Create Scraper

#### Step 1: Domain Input

* Input: `https://example.com`
* Button: `Load Preview`

#### Step 2: Field Selectors

* User defines field names and CSS selectors
* Example fields panel:

```
Field Name     | Selector
---------------------------
Title          | .product-title
Price          | .price
Image          | img.src
```

#### Step 3: Data Structure

* Single page scrape or list of repeating items

#### Step 4: Advanced Settings

* Pagination selector
* Delay / throttling
* JS rendering toggle
* Headers / authentication (optional)

#### Step 5: Run Scraper

* Button: `Run Now` or schedule

---

### 4. Results Page

#### Table View

* Columns = fields, rows = scraped entries

#### JSON View

* Syntax-highlighted JSON output
* Copy JSON button
* Download `.json` file
* Pretty vs minified toggle

**Example JSON Output:**

```json
{
  "meta": {
    "domain": "example.com",
    "scrapedAt": "2026-03-19T12:00:00Z",
    "total": 25
  },
  "data": [
    {
      "title": "Product A",
      "price": "$10",
      "image": "https://example.com/image.jpg"
    },
    {
      "title": "Product B",
      "price": "$20",
      "image": "https://example.com/image2.jpg"
    }
  ]
}
```

* File name format: `{domain}-{timestamp}.json`

---

### 5. Runs / History

* List of previous scrapes with status: Running / Completed / Failed

---

### 6. Templates

* Save scraper configs
* Reuse across domains

---

## Backend Architecture

* API route triggers scraping job
* Puppeteer worker executes scraping
* Results stored in DB
* UI polls/subscribes for job status

**API Example for JSON Export**

```
GET /api/runs/:id/export?format=json
```

* Response headers:

```ts
res.setHeader("Content-Type", "application/json");
res.setHeader("Content-Disposition", "attachment; filename=example-com.json");
```

---

## MVP Scope

* Domain input
* Manual field selectors
* Puppeteer scrape
* JSON output (primary)
* Download `.json`
* Basic results table

---
