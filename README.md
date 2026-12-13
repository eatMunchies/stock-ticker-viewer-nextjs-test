This is a React Next.js project, called Bearable, meant as a simple exploration and demonstration of next.js through a stock ticker display.

## Getting Started

First, setup .env.local. 

Create a file named `env.local`. Copy the keys from `.env.example`. into it, providing any keys you can. 

For [ALPHAVANTAGE_API_KEY=], go to (https://www.alphavantage.co/support/#api-key) to get a free api key. The sqlite db should already contain the stocks from the api necessary to run the program, but to keep the db updated and synced whenever you, the reader, are running this, the key is necessary. 

I would note that alphavantage limits these keys to 25 requests per day. 

Then, you need to install the required node modules with this command:

```
npm i
```

Then, you can run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
