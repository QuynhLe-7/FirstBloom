# FirstBloom

**From Your First Idea to Your First Customer.**

Created by Quynh Le · Gonzaga University · BMIS 235 · Fall 2026

FirstBloom helps first-time entrepreneurs organize startup expenses, find a break-even customer target, and plan a launch campaign. It addresses the practical gap between having a business idea and knowing how much cash and customer traffic that idea would require. The planner is geared toward coffee shops, flower shops, and combined shops, and also supports other business types.

## Run and use

Open `index.html` in a current browser or serve the repository with a local static server. If Python is installed, run `python -m http.server 8000` from the repository and visit `http://localhost:8000`. Use the same URL on subsequent visits for consistent browser storage.

1. **Your Business Idea.** Start with the name, type, and model. Location, target audience, opening date, and purpose are under **More business details**. Beginner Mode shows one step at a time. Custom Mode shows all steps and opens the detailed sections.
2. **Your Financial Readiness.** Enter costs as you learn them. Leave unfamiliar amounts blank and enter zero when a cost does not apply. The planner shows a subtotal based on the amounts entered and displays a funding balance once there is enough information. Expand **Get help estimating costs** for quote guidance and illustrative budgets. Expand **Cash reserve and contingency** to change the assumptions. The break-even calculator still uses revenue and variable cost per customer, monthly fixed costs, and operating days. Copy only fixed commitments from the monthly budget and recopy if those estimates change.
3. **Your Business Options.** Create or duplicate up to three independently saved options. Rename or select an option here, then edit it in the other steps. Compare capital requirements, funding gaps, and break-even side by side. Each option has its own profile, costs, customer plan, and checklist.
4. **Your First Customers.** Set a launch budget, new-customer goal, and assumed conversion rate. The launch budget updates the same one-time line in the Startup Budget Planner. Recurring monthly marketing has its own expense. Use the suggested split or apply custom weights. Record spending and customer counts covering the same period to compare actual cost per acquisition (CPA) with your target.
5. **Your Launch Roadmap.** Follow the four-week checklist and check off completed tasks as you go.
6. **Your Business Plan.** Review and export the active option. **Save project** uses the same browser storage as autosave. **Print or Save as PDF** opens the browser print dialog. **Clear example** clears the active option. **Reset project** clears all options after confirmation.

## Calculations

- **One-time and monthly totals** are the sums of their respective expense groups. An incomplete plan displays a **capital subtotal from entered costs**, including reserve and contingency on those costs where their inputs are available. Unknown and invalid costs stay outside that subtotal. **Total required startup capital**, funding balance, and percentage used appear only when the inputs for those results are complete. CSV keeps incomplete definitive results blank and includes separate partial estimates.
- **Operating reserve** equals monthly operating expenses multiplied by reserve months. **Contingency** equals one-time expenses multiplied by the selected contingency rate. **Startup capital** adds one-time expenses, operating reserve, and contingency.
- **Budget balance** is available budget minus required startup capital. A negative balance appears as a funding shortfall. **Budget used** is required capital divided by available budget, shown as a percentage when available budget is positive.
- **Contribution margin** is average revenue minus variable cost per customer. With a positive margin, **monthly break-even customers** are fixed monthly expenses divided by contribution margin and rounded up. **Daily break-even customers** are the monthly target divided by operating days and rounded up. **Monthly break-even revenue** is the rounded monthly target times revenue per customer. The chart marks the mathematical crossing before rounding.
- **Marketing allocation** converts suggested or custom weights to whole percentages. After rounding down, any leftover percentage points go to the largest fractional remainders, with channel order breaking ties. The same method distributes any leftover cents, so amounts sum to the entered budget.
- **Target CPA** divides the one-time marketing budget by the planned number of new customers. **Required reach** divides that customer goal by the assumed conversion rate and rounds up. **Actual CPA** divides recorded spend by recorded new customers. Rates and costs per customer require positive denominators. Dollar results round to the nearest cent.
- **Launch progress** is checked tasks divided by 16, displayed as a rounded percentage.

## Edit the project reflection

The three paragraphs inside `id="evaluation"` in `index.html` document Quynh Le’s 7/10 self-test, the issues she reported, and the Phase 3 changes. The duration was unrecorded. Add any further findings after observing other users, while keeping the three questions and the current assignment section order.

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

Estimates use your assumptions and a single average sale. Example budgets use illustrative adjustments by shop type and operating model. Obtain local quotes for real decisions. Marketing ideas follow predefined rules. Enter actual performance manually as campaign totals. The tool provides no tax, legal, or licensing guidance.

The site uses browser storage without accounts, analytics tracking, or remote services. Older plans become the first option. When a legacy plan has conflicting launch budgets, the startup campaign amount takes precedence and a notice asks you to review it. Storage is specific to the browser and site origin, and clearing site data removes saved options. CSV and print export a snapshot of the active option. Individual money entries support up to $100 million and two decimal places. Keep sensitive information out of the planner.

## Real-user testing

Ask prospective first-time entrepreneurs to build and explain a sample plan using the tasks in [TESTING.md](TESTING.md). Observe where they pause, collect anonymized notes, and record changes and follow-up results in your own words in **Did It Work?**.
