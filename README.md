# FirstBloom

**From Your First Idea to Your First Customer.**

Gonzaga University · BMIS 235 · Fall 2026

FirstBloom helps first-time entrepreneurs organize startup expenses, find a break-even customer target, and plan a launch campaign. It addresses the practical gap between having a business idea and knowing how much cash and customer traffic that idea would require. The planner is geared toward coffee shops, flower shops, and combined shops, and also supports other business types.

## Run and use

Open `index.html` in a current browser or serve the repository with a local static server. If Python is installed, run `python -m http.server 8000` from the repository and visit `http://localhost:8000`. Use the same URL on subsequent visits for consistent browser storage.

1. Start with your Business Profile or choose **Load example data** to explore an illustrative coffee and flower shop.
2. Enter each one-time and monthly cost in USD. Use zero for costs that do not apply. Choose a reserve from one to twelve months and enter a contingency percentage from 0 to 100.
3. Enter per-customer revenue, per-customer variable cost, monthly fixed expenses, and operating days. Keep per-customer expenses out of the fixed total.
4. Select a marketing audience and enter a launch budget. Enter custom relative weights for the four channels and apply them, or restore the suggested split. If this launch budget corresponds to the opening campaign in your startup budget, enter the same amount in both places. The marketing worksheet itself adds zero expense to the startup total.
5. Complete launch tasks and review the summary. **Save project** writes to the same browser storage used by autosave. **Print or Save as PDF** opens the browser print dialog. The CSV includes the financial figures and marketing allocations. **Clear example** and **Reset project** clear the plan after confirmation.

## Calculations

- **One-time and monthly totals** are the sums of their respective expense groups. Required amounts stay blank while their inputs are incomplete or invalid.
- **Operating reserve** equals monthly operating expenses multiplied by reserve months. **Contingency** equals one-time expenses multiplied by the selected contingency rate. **Startup capital** adds one-time expenses, operating reserve, and contingency.
- **Budget balance** is available budget minus required startup capital. A negative balance appears as a funding shortfall. **Budget used** is required capital divided by available budget, shown as a percentage when available budget is positive.
- **Contribution margin** is average revenue minus variable cost per customer. With a positive margin, **monthly break-even customers** are fixed monthly expenses divided by contribution margin and rounded up. **Daily break-even customers** are the monthly target divided by operating days and rounded up. **Monthly break-even revenue** is the rounded monthly target times revenue per customer. The chart marks the mathematical crossing before rounding.
- **Marketing allocation** converts suggested or custom weights to whole percentages. After rounding down, any leftover percentage points go to the largest fractional remainders, with channel order breaking ties. The same method distributes any leftover cents, so amounts sum to the entered budget.
- **Launch progress** is checked tasks divided by 16, displayed as a rounded percentage.

## Add your own writing

In `index.html`, replace the three bracketed placeholder paragraphs inside `id="problem"`. Complete the three paragraphs inside `id="evaluation"` after observing real users. Replace `[YOUR FULL NAME]` in the footer. Keep the assignment sections in their existing order.

## Deploy to GitHub Pages

1. Create an empty repository under your GitHub account and push this repository's `main` branch to it.
2. In the GitHub repository, open **Settings → Pages**. Select **Deploy from a branch**, choose **main** and **/(root)**, then save.
3. Open the published URL from the Pages settings after the workflow finishes. Check that the image loads and the example works at the project URL. Asset links are relative and support project subdirectories.

[GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Deploy to Cloudflare Pages

1. In **Workers & Pages**, create a Pages project using the Git integration and choose the repository.
2. Use `main` for production, select no framework, leave the build command blank (or use `exit 0` if required), and set the output directory to `.` with the repository root as the project root.
3. Deploy and verify the assigned Pages URL. Serve `index.html` and its sibling assets from the same directory.

[Cloudflare Pages static HTML guide](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Cloudflare Pages build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/)

## Limitations and privacy

Estimates use your assumptions and a single average sale, without seasonal cash flow or multi-product forecasting. Individual money entries support up to $100 million with up to two decimal places. Marketing rules give starting suggestions without forecasts or guarantees. The tool provides no tax, legal, or licensing guidance. The site uses local files and browser storage without accounts, analytics, or remote services. Storage is specific to the browser and site origin, and clearing site data removes the saved plan. CSV and print exports are snapshots. Keep sensitive information out of the planner.

## Real-user testing

Ask prospective first-time entrepreneurs to build and explain a sample plan using the tasks in [TESTING.md](TESTING.md). Observe where they pause, collect anonymized notes, and record changes and follow-up results in your own words in **Did It Work?**.
