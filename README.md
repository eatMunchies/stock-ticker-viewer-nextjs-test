This is a React Next.js project, called Bearable, meant as a simple exploration and demonstration of next.js through a stock ticker display.


## Features

This project has a collection of stocks with their logos to view through card and detail page displays, showing "N/A" where data is missing (some data is only alpha vantage premium and requires a paid key). There are 100 day price tables with daily % change for each stock. It is responsive to the view size, so it is mobile friendly. It is meant to run locally on a user's computer. 

## How it works

The api key used for this has a daily limit of 25 requests, so caching the data was necessary. SQLite was chosen because it's simple and local. Drizzle was used as an orm to access the sqlite and setup its schemas. When the server runs, a startup job in `src/instrumentation.ts` syncs the database to fresh data if a key is given. There are api routes for getting the general stock data to supply the cards on /api/stocks, getting a specific stock's details on /api/stocks/[symbol], and getting the logo for a company with /api/logos/[symbol]. The pages utilize hooks (useStocks / useStock) to call these routes.

## Important Details

- The alphavantage company overview api is limited to a premium API, so with a free key we can only use the listing status api for a csv of companies for limited data. This results in data like description, sector, industry, and market cap showing as "N/A". If you have a premium key, set in your .env.local, ALPHAVANTAGE_PREMIUM=true to turn on full company overview. 
- The api is also limited to 25 requests per day, including logo lookups, price data, and company data. This requires a db/cache that can store data over time because 25 is not enough to support the requirements of this project. 


## Getting Started

First, you need to install the required node modules with this command:

```
npm i
```

Then, setup .env.local. 

Create a file named `.env.local`. Copy the keys from `.env.example` into it, providing any keys you can. 

The key is OPTIONAL to run the site. Click on this: [ALPHAVANTAGE_API_KEY=](https://www.alphavantage.co/support/#api-key) to get a free api key from alphavantage. The sqlite db should already contain the stocks from the api necessary to run the program, but to keep the db updated and synced whenever you, the reader, are running this, the key is necessary. 


Then, you can run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
