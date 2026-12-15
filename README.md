# Destiny Comp Tracker

[![CI](https://github.com/poraltic/DestinyCompTracker/actions/workflows/ci.yml/badge.svg)](https://github.com/poraltic/DestinyCompTracker/actions/workflows/ci.yml)

A web app that shows your recent competitive Crucible matches in Destiny 2, with the rank of every player in each game: your teammates and your opponents.

**Live site:** [poraltic.github.io/DestinyCompTracker](https://poraltic.github.io/DestinyCompTracker/)

Enter a Bungie ID (for example `Name#1234`) and the app pulls your match history from the official Bungie API. Each match opens to show both teams, the final score, and each player's competitive rank and division, kills, deaths, assists and K/D.

## Features

- Looks up any public Bungie account by Bungie ID, including cross-save accounts
- Collects Crucible matches from the last 30 days across all of a player's characters (up to 50 per character)
- Shows each match's result, map, game mode and time, newest first
- Shows each player's competitive rank, division and progress in Competitive modes
- Handles private profiles with a clear message instead of failing
- Separate layouts for desktop and mobile

## Tech stack

- **React 19** with **Vite**
- **React Bootstrap** and Bootstrap 5 for the UI
- **axios** for HTTP requests to the Bungie.net Platform API
- **lodash** for sorting and batching
- **ESLint** for linting
- **GitHub Actions** for CI on pull requests and deployment to **GitHub Pages**

## How it works

Turning one Bungie ID into a page of matches takes a chain of API calls:

1. **Find the account:** search for the player by display name and code, and choose the correct profile for cross-save accounts.
2. **Get the characters:** load the profile to get every character ID.
3. **Get the match history:** request recent Crucible activities for each character in parallel, keeping the last 30 days.
4. **Get the post-game reports:** fetch the post-game carnage report for each match, processed in small batches to keep the page responsive.
5. **Get each player's rank:** for Competitive matches, look up every public player's competitive progression and map it to a rank division and icon.

The results are sorted by date and rendered as an accordion of matches with a table for each team.

## Running locally

You need Node.js 18 or later and a Bungie API key. You can create one at [bungie.net/en/Application](https://www.bungie.net/en/Application).

```bash
git clone https://github.com/poraltic/DestinyCompTracker.git
cd DestinyCompTracker
npm install
```

Create a `.env.local` file in the project root:

```
VITE_API_KEY=your-bungie-api-key
```

Then start the dev server:

```bash
npm run dev
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the production site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Deployment

Every pull request is linted and built by `.github/workflows/ci.yml`, so a broken change shows up as a failed check before it is merged.

Every push to `master` builds the site and publishes it to GitHub Pages through the workflow in `.github/workflows/deploy.yml`. The build reads the Bungie API key from the repository secret `VITE_API_KEY`.

## Roadmap

- Move Bungie API calls behind a small back end so the API key is never sent to the browser
- Support more Crucible game modes
- Split the main component into smaller components and a dedicated API module
- Remember recently searched Bungie IDs

## Author

Built by Estevan Mora ([GitHub](https://github.com/poraltic)).

This project is not affiliated with Bungie. Destiny 2 data comes from the public Bungie.net API.
