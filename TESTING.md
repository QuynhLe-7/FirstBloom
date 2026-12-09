# FirstBloom testing

## Technical tests performed

Verified with automated Google Chrome browser checks against a local HTTP server serving the site under `/FirstBloom/`. Also inspected the desktop homepage screenshot and the narrow layout in the in-app browser. The test figures below are illustrative.

| Area | Test and observed result |
| --- | --- |
| Navigation and controls | All internal links had valid destinations. The six module links reached their sections and updated the current navigation item. Exercised example load and clearing, all three expense views, custom and suggested allocations, save, reset, CSV, and print. |
| Startup estimate | The sample gave $36,000 one-time expenses and $8,500 monthly expenses. At three reserve months and 10% contingency, it gave $25,500 reserve, $3,600 contingency, and $65,100 required capital. Selecting 12 months changed the reserve to $102,000. |
| Available budget | The sample's $65,000 budget showed a $100 shortfall and 100.2% used. Raising the budget to $80,000 showed $14,900 remaining. A $0 budget withheld the percentage and explained why. |
| Input validation | Blank costs withheld incomplete totals. Negative and fractional-cent expenses were marked invalid. Contingency above 100% and operating days outside 1–31 were rejected. An all-zero expense plan displayed zero totals and an empty chart state. |
| Break-even | With $12.50 revenue, $4.25 variable cost, $7,000 fixed expenses, and 26 operating days, results were $8.25 contribution, 849 customers per month, 33 per day, and $10,612.50 break-even revenue. Checked the chart, the zero-fixed-cost case, and the message for zero and negative margins. |
| Marketing | Exercised all four business types, tourist audience, Spokane location, and small-budget guidance. Suggested allocations summed to 100%. All-zero weights produced a validation message. Weights of 1, 1, 1, 0 became 34%, 33%, 33%, 0% and split a $0.03 budget into $0.01, $0.01, $0.01, $0.00. A $0 budget allocated $0.00. |
| Persistence | Checked a roadmap task and saved a customized plan. Reload restored the business name, checked task, and applied allocation. One of 16 tasks displayed 6%. |
| Reset and examples | Cancelling a reset preserved the current plan. Clearing the example emptied inputs and checklist progress. Confirming reset cleared saved progress after reload. Replacing a plan with an example required confirmation. |
| CSV | Clicked the download button and checked the filename, the exported numeric budget balance, and neutralization of a formula-like business name. |
| Print | Confirmed the print button invokes the browser print function. Under print media, the summary remained visible and the rest of the planner and its action buttons were hidden. Chrome generated a readable PDF file through the browser print engine. |
| Responsive layout | No horizontal page overflow at widths of 320, 390, 768, 900, and 1,440 CSS pixels. The hero image loaded and the narrow layout stacked content. |
| Console | The final browser run completed with zero page exceptions or console errors. |

## Phase 2 regression results

Ran automated checks in Chrome using synthetic plans on the project subdirectory.

| Area | Observed result |
| --- | --- |
| Guided and custom modes | Next and Back changed the visible step. Returning to the first step retained the draft name. Custom Mode showed all steps. A pop-up and larger-store example produced distinct editable costs. |
| Launch budget | Entering $500 in the budget synchronized marketing and changed required capital from $65,100 to $64,000, including the contingency adjustment. Editing the marketing amount updated the original startup line. |
| Fixed-cost transfer | Copied $2,380 of rent and insurance to break-even. Inventory replenishment was excluded from the selectable fixed costs. Tested positive, zero, and negative contribution margins. |
| Scenario comparison | Named and duplicated three options, confirmed incomplete costs remained blank, verified distinct $65,100 and $66,750 capital estimates, and checked the three-option limit. Reload restored the selected option. Removing a test option preserved the other plans. |
| Customer acquisition | $500 for 100 customers gave $5.00 target CPA. A 2.5% assumed conversion required 4,000 people. $150 spent for 20 customers gave $7.50 actual CPA, $2.50 above target. Checked zero and negative counts, zero and negative conversion, and blank actuals. |
| Purpose and allocation | The human-connections theme produced a coffee conversation suggestion for a flower and coffee shop. The custom split totaled 100% and reconciled a three-cent budget. |
| Existing storage | Loaded a legacy plan and restored its name, date and checklist. Conflicting $800 startup and $600 marketing values reconciled to $800 with an on-page notice. |
| Exports and layout | Verified the actual CPA and budget balance in the downloaded CSV. Verified print-button invocation and a printable PDF. Checked 320, 390, 768, 900 and 1,440 px for horizontal page overflow, with zero JavaScript console errors. |

## Phase 3 student self-test and regression checks

Quynh Le personally tested FirstBloom and rated her overall experience 7/10. She found the calculators most helpful because they clarified the financial results. She found the layout crowded, some inputs unfamiliar, and incomplete calculations frustrating when she did not know a cost. The duration was not recorded. The regression checks below used synthetic inputs.

| Area | Observed result in Chrome |
| --- | --- |
| Beginner Mode | The first step showed the business basics with optional details collapsed. Financial Readiness opened with one-time costs visible and monthly costs and break-even collapsed. Custom Mode reopened the detailed planning controls. |
| Partial estimates | Entering $1,000 of equipment showed a $1,000 subtotal. Adding $200 monthly rent produced $1,600 with the three-month reserve. Adding 10% contingency produced $1,700. The comparison chart and summary labeled the amount partial, and the funding balance remained unavailable. Reload preserved the entered amounts. |
| Export | The incomplete CSV kept required startup capital blank and included the separate $1,700 partial subtotal. Verified that the complete CSV still included budget balance and actual CPA, and that Chrome could generate the summary as a PDF. |
| Existing flows | Rechecked the complete $65,100 example; validation, marketing synchronization, scenario persistence, break-even, acquisition, and saved-data migration; and five viewport widths from 320 px to 1,440 px. The run reported zero JavaScript console errors. |

## Budget completeness regression checks

- An empty plan showed 0 of 15 completed, 15 unresolved, and 0%. **Still to confirm** started collapsed and listed all 15 expense names when opened.
- Entering an explicit zero removed Security deposit from the list and showed 1 of 15 completed (7%). Replacing it with a negative amount or a fractional cent returned the field to the unresolved list. Entering two valid costs showed 2 of 15 completed (13%).
- The full example showed 15 of 15 completed (100%) with no unresolved expenses, and the required capital stayed at $65,100. Partial figures stayed labeled and the incomplete CSV left required capital blank.
- The existing Chrome regression suite passed for budget and marketing synchronization, break-even, scenarios, saved data, CSV and PDF, and five viewport widths. The run reported zero JavaScript console errors.

## Final visual polish

This pass refined the presentation. In Chrome, both hero photographs loaded, and the desktop and mobile screenshots showed the layered composition. The page had no horizontal overflow at 320, 390, 768, 900, or 1,440 pixels. The existing regression suite passed for planner navigation, financial forms and charts, budget completeness, scenario persistence, CSV, and PDF. Chrome reported zero JavaScript console errors.

## Future testing with other users

- [ ] Recruit prospective first-time entrepreneurs and explain the test session and how you will use their feedback.
- [ ] Give each participant a fictional shop scenario or ask them to use non-sensitive assumptions.
- [ ] Ask them to enter expenses, explain their funding surplus or shortfall, and identify the expense driving it.
- [ ] Ask them to find their daily break-even target and explain what happens when revenue equals variable cost.
- [ ] Ask them to choose a target audience, adapt a recommendation, and reallocate a small marketing budget.
- [ ] Ask them to check off a roadmap task, reload the page, and export their financial summary.
- [ ] Record task completion, misunderstandings, and points where participants ask for help. Keep notes anonymous.
- [ ] Revise the planner based on observed problems and repeat affected tasks.
- [ ] Complete the homepage reflection using the actual observations, changes, and follow-up results.

The student self-test is documented above. Testing with other users is pending.
