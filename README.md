# Stock Tracker

A Next.js portfolio tracker with account verification, stock search, historical charts and email reminders, backed by a separate FastAPI service.

**Next.js · React · TypeScript · Tailwind CSS · FastAPI · PostgreSQL · Alpha Vantage**

[Backend repository](https://github.com/imaddaya/stock-tracker-backend) · [Local setup](#prerequisites)

## Try it step by step

The screenshots use the real frontend with a synthetic account and market-data fixtures. The animated screen tour follows search, portfolio tracking and historical charts.

![Stock search, portfolio and chart screen tour](docs/screenshots/walkthrough.gif)

### 1. Find a stock

After registering, verifying your email and signing in, enter a company name or ticker in the search field. Click **Add to my stocks** beside a result.

![Search suggestions and the add-to-portfolio control](docs/screenshots/01-search.png)

### 2. Track your position

Open **My Stocks** from the settings menu. Enter the quantity and purchase price to calculate position value and profit/loss. These two fields are saved in this browser; saved stock membership is stored by the backend.

![Portfolio with example quantity and purchase price](docs/screenshots/02-portfolio.png)

### 3. Explore price history

Click **Details** for a stock to view its weekly and monthly history. Explore chart points for OHLC, volume and dividend information.

![Historical stock charts rendered by the frontend](docs/screenshots/03-history.png)

### 4. Configure your account

Open **Profile** to manage the account's Alpha Vantage key, reminder time and time zone. Start the backend scheduler to deliver enabled email summaries.

## Prerequisites

Before running the frontend, install:

- Node.js 24 (also used by CI)
- npm
- Git

The backend should also be running locally.

## Installation

Clone the repository:

```bash
git clone https://github.com/imaddaya/stock-tracker-frontend.git
```

Move into the project directory:

```bash
cd stock-tracker-frontend
```

Install dependencies:

```bash
npm ci
```

## Environment configuration

Copy the included environment template:

```bash
cp .env.example .env.local
```

On Windows PowerShell, you can use:

```powershell
Copy-Item .env.example .env.local
```

The frontend requires:

```env
NEXT_PUBLIC_BACKEND_URL=http://127.0.0.1:8000
```

Do not commit `.env.local`.

## Run the application

Make sure the FastAPI backend is running at:

```text
http://127.0.0.1:8000
```

Then start the frontend development server:

```bash
npm run dev
```

Open:

```text
http://127.0.0.1:3000
```

Using `127.0.0.1` consistently is recommended for local development because the backend CORS configuration must match the frontend origin.

## Quality checks

See [the testing guide](docs/TESTING.md) for browser setup, mocked API boundaries, and real integration checks. GitHub Actions runs lint, TypeScript, the production build, and the Playwright suite on pushes and pull requests.

Run ESLint:

```bash
npm run lint
```

Create a production build:

```bash
npm run build
```

Start the production build:

```bash
npm run start
```

## Project structure

```text
stock-tracker-frontend/
├── components/        Reusable React components
├── pages/             Next.js pages and application routes
├── public/            Static assets
├── styles/            Global and page styles
├── utils/             Shared utilities and API client
├── .env.example       Environment variable template
├── eslint.config.mjs  ESLint configuration
├── package.json       Scripts and dependencies
└── README.md
```

## Backend integration

Authenticated API requests are centralized through:

```text
utils/api.ts
```

The API client:

- Reads `NEXT_PUBLIC_BACKEND_URL`
- Adds the stored access token to authenticated requests
- Handles JSON responses
- Converts unsuccessful HTTP responses into errors

Major backend integrations include:

- Authentication
- User profile management
- Stock search
- Portfolio management
- Weekly and monthly stock data
- Email reminder settings

## Alpha Vantage

Stock market data is provided through Alpha Vantage via the backend.

Each user can configure an Alpha Vantage API key from the profile page. The frontend does not display the complete stored key after it has been saved.

An Alpha Vantage API key can be obtained from:

https://www.alphavantage.co/

## Email features

Email verification, password-reset messages, account-deletion confirmation, and portfolio reminders depend on the backend email configuration.

Scheduled reminder delivery is handled by the backend scheduler process rather than by the frontend.

## Security notes

- Environment-specific configuration is kept outside source control.
- `.env.local` is ignored by Git.
- `.env.example` contains only safe example configuration.
- Authenticated API calls use bearer access tokens.
- Stored Alpha Vantage API keys are displayed only in masked form.
- Sensitive backend credentials are never included in the frontend repository.

## License

This project is intended as a portfolio and educational project.
