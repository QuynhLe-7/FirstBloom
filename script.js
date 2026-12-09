"use strict";

const $ = id => document.getElementById(id);
const storageKey = "firstbloom.plan.v1";
const cash = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const whole = new Intl.NumberFormat("en-US");
const usd = cents => cents === null ? "—" : cash.format(cents / 100);
const formatCount = n => n === null ? "—" : whole.format(n);
const integerRange = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => String(start + i));

const types = ["Flower Shop", "Coffee Shop", "Flower & Coffee Shop", "Other"];
const audiences = ["College students", "Young professionals", "Local residents", "Families", "Tourists", "Couples"];
const purposes = ["Meaningful human connections", "Community engagement", "Creative experiences",
  "Convenience", "Sustainability", "Personal expression", "Other"];
const profileFields = [
  ["name", "Business name", "text"], ["type", "Business type", types],
  ["model", "Business model", ["Pop-up Shop", "Online Store", "Small Physical Store", "Large Physical Store", "Physical Store", "Hybrid"]]
];
const profileExtraFields = [
  ["location", "Business location", "text"], ["target", "Target customer group", "text"],
  ["opening", "Expected opening date", "date"]
];
const startupFields = [
  ["deposit", "Security deposit"], ["renovation", "Renovation and interior design"],
  ["equipment", "Equipment and furniture"], ["initial", "Initial inventory"],
  ["registration", "Business registration and permits"], ["branding", "Website and branding"],
  ["campaign", "Opening marketing campaign"], ["otherStartup", "Other startup expenses"]
].map(([id, label]) => [id, label, "money"]);
const monthlyFields = [
  ["rent", "Rent"], ["wages", "Employee wages"], ["utilities", "Utilities"],
  ["replenishment", "Inventory replenishment"], ["insurance", "Insurance"],
  ["promotion", "Marketing"], ["otherMonthly", "Other monthly expenses"]
].map(([id, label]) => [id, label, "money"]);
const breakFields = [
  ["revenue", "Average revenue per customer (USD)", "money"],
  ["variable", "Average variable cost per customer (USD)", "money"],
  ["fixed", "Monthly fixed expenses (USD)", "money"],
  ["days", "Expected operating days per month", "days"]
];
const sections = {
  "profile-fields": profileFields,
  "profile-extra-fields": profileExtraFields,
  "available-fields": [["available", "Available startup budget (USD)", "money"]],
  "purpose-fields": [["purpose", "Purpose theme (optional)", purposes], ["purposeNote", "Describe your purpose (optional)", "long-text"]],
  "startup-fields": startupFields,
  "monthly-fields": monthlyFields,
  "reserve-fields": [["months", "Months of operating reserve", integerRange(1, 12)],
    ["contingency", "Contingency (%)", "percent"]],
  "break-fields": breakFields,
  "marketing-fields": [["audience", "Primary audience", audiences], ["adBudget", "Launch marketing budget (USD)", "money"]],
  "goal-fields": [["customerGoal", "Target new customers", "count"], ["conversion", "Assumed reach-to-purchase conversion (%)", "percent"]],
  "actual-fields": [["actualSpend", "Actual marketing spending (USD)", "money"], ["actualCustomers", "Actual new customers", "count"]]
};

const expenseGuides = {
  deposit: "Upfront money held by the landlord. Ask how many months of rent are required.",
  renovation: "Changes to make the space usable. Request written quotes for the work you need.",
  equipment: "Tools, machines, shelves, or furniture. Compare new, used, and leased prices.",
  initial: "Stock for your first sales. List opening quantities and request supplier quotes.",
  registration: "Fees you expect to pay before opening. Check the official sources for your location.",
  branding: "Design, signage, or site setup. Compare quotes and separate recurring subscriptions.",
  campaign: "Your one-time launch promotion. Estimate event, print, and advertising costs together.",
  otherStartup: "Any other one-time costs, such as setup or delivery. List and price each item.",
  rent: "What you pay for the space each month. Compare local listings and ask what rent includes.",
  wages: "Monthly staffing budget. Estimate paid hours × hourly cost and include employer costs you can verify.",
  utilities: "Typical monthly energy, water, internet, or similar bills. Ask for a recent bill or provider estimate.",
  replenishment: "Stock you buy after opening. Estimate quantities using unit costs and expected sales.",
  insurance: "Recurring insurance premiums. Ask providers for comparable written quotes.",
  promotion: "Marketing after launch. Add recurring advertising, printing, and subscriptions.",
  otherMonthly: "Other repeat bills, such as software or maintenance. Convert annual charges to monthly amounts."
};

const weeks = [
  ["Research and financial preparation", [
    "Describe your ideal customer and compare three nearby alternatives.",
    "Collect estimates for equipment, inventory, and space.",
    "Complete your startup budget and review any funding shortfall.",
    "Test break-even volume against your opening hours and capacity."
  ]],
  ["Branding and business preparation", [
    "Choose a name, visual identity, and first menu or product lineup.",
    "Confirm your space or selling platform and supplier lead times.",
    "Create a simple web page with your offer, hours, and contact details.",
    "Practice one order from payment through pickup or delivery."
  ]],
  ["Pre-launch marketing and community outreach", [
    "Set a launch budget and assign amounts by channel.",
    "Invite a local organization or business to promote the launch.",
    "Schedule content showing your products and how to find you.",
    "Create a sign-up or RSVP link and test it on your phone."
  ]],
  ["Opening campaign and customer acquisition", [
    "Run your opening promotion and brief anyone helping you.",
    "Track first purchases and ask customers how they heard about you.",
    "Follow up with customers who opted in to hear from you.",
    "Review launch spending and choose one promotion to repeat."
  ]]
];

const tactics = {
  "Flower Shop": [
    "Host a small floral arrangement workshop with prepaid seats.",
    "Post a short bouquet-making video with a pickup link.",
    "Ask a local event organizer to feature a sample arrangement.",
    "Offer a seasonal bouquet with a clear preorder deadline.",
    "Give customers a referral code for a future bouquet."
  ],
  "Coffee Shop": [
    "Hold a short opening-day tasting and invite visitors to try two drinks.",
    "Give first customers a simple loyalty card for repeat visits.",
    "Ask a college club or nearby office to share a group order offer.",
    "Share an opening promotion through a local community group.",
    "Post your signature drink, opening hours, and directions on social media."
  ],
  "Flower & Coffee Shop": [
    "Offer a coffee and flower bundle sized for a first visit or gift.",
    "Run a weekend floral workshop and include a drink with each seat.",
    "Invite a community group to a small launch social.",
    "Post an Instagram walkthrough that shows the shop atmosphere and hours.",
    "Invite a local creator to share a bundle or event with their audience."
  ],
  "Other": [
    "Offer an opening demonstration or limited trial.",
    "Post a short video showing how your product or service works.",
    "Work with a complementary business on a joint promotion.",
    "Publish a clear first-purchase offer with a deadline.",
    "Ask early customers to share a referral code."
  ]
};
const audienceIdeas = {
  "College students": "Try a student club partnership and time the offer around class schedules.",
  "Young professionals": "Try a nearby office partnership and a quick lunchtime or after-work offer.",
  "Local residents": "Share your opening with a neighborhood group and invite nearby shops.",
  "Families": "Try a short daytime activity and publish what families should bring.",
  "Tourists": "Ask a visitor-facing business to share a simple directions and hours card.",
  "Couples": "Try a two-person offer with an easy reservation or preorder."
};
const channels = ["Opening offer & events", "Social content & promotion", "Local partnerships", "Referrals & retention"];
const typeWeights = {
  "Flower Shop": [25, 30, 25, 20], "Coffee Shop": [40, 20, 25, 15],
  "Flower & Coffee Shop": [35, 25, 25, 15], "Other": [30, 25, 25, 20]
};
const audienceChannel = [2, 2, 2, 0, 1, 0];
const purposeRules = [
  [/connect|conversation|friend/i, "Invite neighbors to a small conversation event with a shared activity.", "For a flower and coffee shop, pair a flower-arranging table with a coffee conversation hour and invite a local artist."],
  [/community|neighbor|local/i, "Co-host an introduction with a neighborhood group and give the partner a trackable invitation."],
  [/creat|workshop|art/i, "Run a short hands-on workshop and offer a follow-up visit to participants."],
  [/convenien|quick|easy/i, "Promote a preorder or express pickup option with clear hours and directions."],
  [/sustainab|reuse|recycl|waste/i, "Demonstrate one verifiable reuse or waste-reduction practice in your opening event."],
  [/personal|express|custom/i, "Offer a customization activity and invite customers to share their own designs."]
];

const example = {
  name: "Petal & Pour", type: "Flower & Coffee Shop", location: "Spokane, WA", available: "65000",
  target: "Students and nearby residents", model: "Physical Store", opening: "2027-03-15",
  deposit: "4500", renovation: "10000", equipment: "14000", initial: "3500", registration: "800",
  branding: "1200", campaign: "1500", otherStartup: "500", rent: "2200", wages: "3600",
  utilities: "420", replenishment: "1500", insurance: "180", promotion: "250", otherMonthly: "350",
  months: "3", contingency: "10", revenue: "12.50", variable: "4.25", fixed: "7000", days: "26",
  audience: "College students", adBudget: "1500"
};

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function addField(id, title, kind, parent) {
  const wrapper = node("div", undefined, "field");
  const label = node("label", title);
  label.htmlFor = id;
  let input;
  if (Array.isArray(kind)) {
    input = node("select");
    if (!["months"].includes(id)) input.add(new Option("Choose an option", ""));
    kind.forEach(choice => input.add(new Option(choice, choice)));
  } else {
    input = node(kind === "long-text" ? "textarea" : "input");
    const isNumeric = ["money", "percent", "days", "weight", "count"].includes(kind);
    if (kind === "long-text") {
      input.maxLength = 300;
      input.rows = 2;
    } else {
      input.type = isNumeric ? "number" : kind === "date" ? "text" : kind;
    }
    if (kind === "text") input.maxLength = 100;
    if (isNumeric) {
      input.min = kind === "days" ? "1" : "0";
      input.max = { money: "100000000", percent: "100", days: "31", weight: "100", count: "100000000" }[kind];
      input.step = ["money", "percent"].includes(kind) ? "0.01" : "1";
      input.inputMode = input.step === "1" ? "numeric" : "decimal";
    }
  }
  input.id = id;
  wrapper.append(label, input);
  if (kind === "date") {
    input.placeholder = "YYYY-MM-DD";
    input.maxLength = 10;
    input.spellcheck = false;
    const hint = node("p", "Use YYYY-MM-DD.", "muted help");
    hint.id = id + "-help";
    hint.setAttribute("aria-live", "polite");
    input.setAttribute("aria-describedby", hint.id);
    wrapper.append(hint);
  }
  if (expenseGuides[id]) {
    const guide = node("details", undefined, "field-guide");
    guide.id = id + "-guide";
    guide.dataset.beginner = "";
    const toggle = node("summary", "How to estimate this cost");
    toggle.setAttribute("aria-label", "How to estimate " + title.toLowerCase());
    guide.append(toggle, node("p", expenseGuides[id]));
    wrapper.append(guide);
  }
  parent.append(wrapper);
  return input;
}

Object.entries(sections).forEach(([id, fields]) => fields.forEach(field => addField(...field, $(id))));
const fieldIds = Object.values(sections).flat().map(([id]) => id);
const scenarioName = addField("scenario-name", "Name of current option", "text", $("scenario-fields"));
const scenarioSelect = node("select");
scenarioSelect.id = "scenario-select";
const scenarioPicker = node("div", undefined, "field");
const scenarioLabel = node("label", "Select an option to edit");
scenarioLabel.htmlFor = scenarioSelect.id;
scenarioPicker.append(scenarioLabel, scenarioSelect);
$("scenario-fields").prepend(scenarioPicker);
const fixedChoices = monthlyFields.filter(([id]) => id !== "replenishment").map(([id, label]) => {
  const wrapper = node("label", undefined, "task");
  const check = node("input");
  check.type = "checkbox";
  wrapper.append(check, node("span", label));
  $("fixed-choices").append(wrapper);
  return { id, check };
});
const weightInputs = [];
const allocations = [];
const allocationList = node("ul", undefined, "allocation-list");
channels.forEach((channel, i) => {
  const item = node("li");
  item.append(node("span", channel));
  weightInputs.push(addField("weight-" + i, "Weight", "weight", item));
  weightInputs[i].setAttribute("aria-label", channel + " weight");
  const output = node("output");
  allocations.push(output);
  item.append(output);
  allocationList.append(item);
});
const allocationTotal = node("p", "", "help");
$("allocation").append(allocationList, allocationTotal);

const tasks = [];
weeks.forEach(([title, items], i) => {
  const week = node("article", undefined, "week");
  week.append(node("h4", "Week " + (i + 1) + " · " + title));
  items.forEach(item => {
    const label = node("label", undefined, "task");
    const checkbox = node("input");
    checkbox.type = "checkbox";
    tasks.push(checkbox);
    label.append(checkbox, node("span", item));
    week.append(label);
  });
  $("weeks").append(week);
});

let state = {};
let isExample = false;
let customWeights = null;
let chartMode = "capital";
let scenarios = [{ name: "My business", plan: {} }];
let activeScenario = 0;
let planningMode = "beginner";
let currentStep = 0;
const stepIds = ["profile", "budget", "options", "marketing", "roadmap", "summary"];

function values() {
  return Object.fromEntries(fieldIds.map(id => [id, $(id).value]));
}

function snapshot() {
  return { fields: values(), checked: tasks.map(task => task.checked), isExample, customWeights,
    fixedChecks: fixedChoices.filter(choice => choice.check.checked).map(choice => choice.id) };
}

function storePlan() {
  const plan = snapshot();
  scenarios[activeScenario].plan = plan;
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      ...plan, scenarios, activeScenario, planningMode, currentStep, budgetSynced: true
    }));
    $("storage").textContent = "Progress is saved in this browser.";
    return true;
  } catch {
    $("storage").textContent = "Browser storage is unavailable. Export your plan before closing this page.";
    return false;
  }
}

function loadPlan(plan) {
  scenarioName.value = scenarios[activeScenario].name;
  fieldIds.forEach(id => {
    const defaults = { months: "3", customerGoal: "100" };
    $(id).value = typeof plan.fields?.[id] === "string" ? plan.fields[id] : defaults[id] ?? "";
  });
  // Startup costs from older plans used the campaign field. Preserve that amount if both legacy entries exist.
  const launchBudget = $("campaign").value || $("adBudget").value;
  $("campaign").value = launchBudget;
  $("adBudget").value = launchBudget;
  if (!$("months").value) $("months").value = "3";
  tasks.forEach((task, i) => { task.checked = plan.checked?.[i] === true; });
  fixedChoices.forEach(({ id, check }) => {
    check.checked = Array.isArray(plan.fixedChecks) ? plan.fixedChecks.includes(id) : ["rent", "insurance"].includes(id);
  });
  $("fixed-status").textContent = "";
  $("preset-status").textContent = "";
  isExample = plan.isExample === true;
  customWeights = Array.isArray(plan.customWeights) && plan.customWeights.length === channels.length &&
    plan.customWeights.every(weight => Number.isInteger(weight) && weight >= 0 && weight <= 100) &&
    plan.customWeights.some(Boolean) ? plan.customWeights : null;
  $("example-banner").hidden = !isExample;
  $("allocation-status").textContent = "";
  $("action-status").textContent = "";
  chartMode = "capital";
  render(true);
}

function numericValue(input, multiplier) {
  const value = input.valueAsNumber;
  const invalid = !input.validity.valid || (input.value !== "" && !Number.isFinite(value));
  return { amount: invalid || input.value === "" ? null : Math.round(value * multiplier), invalid };
}

function number(id, multiplier = 1) {
  const input = $(id);
  const { amount, invalid } = numericValue(input, multiplier);
  input.setAttribute("aria-invalid", String(invalid));
  return amount;
}

function scenarioReader(fields) {
  return (id, multiplier = 1) => {
    const input = $(id).cloneNode(false);
    input.value = fields[id] ?? "";
    return numericValue(input, multiplier).amount;
  };
}

function costGroup(fields, read) {
  const rows = fields.map(([id, label]) => [label, read(id, 100)]);
  const entered = rows.filter(([, value]) => value !== null);
  const known = entered.length ? entered.reduce((sum, [, value]) => sum + value, 0) : null;
  return { rows, known, enteredCount: entered.length, sum: entered.length === rows.length ? known : null };
}

function metrics(rows, primary = false) {
  const list = node("dl", undefined, primary ? "metrics primary-metrics" : "metrics");
  rows.forEach(([label, value]) => {
    const pair = node("div");
    pair.append(node("dt", label), node("dd", value));
    list.append(pair);
  });
  return list;
}

function notice(text, warning = false) {
  return node("p", text, warning ? "notice warning" : "notice");
}

function calculateBudget(read, months) {
  const startup = costGroup(startupFields, read);
  const monthly = costGroup(monthlyFields, read);
  const available = read("available", 100);
  const rate = read("contingency", 100);
  const reserve = monthly.sum === null ? null : monthly.sum * months;
  const contingency = startup.sum === null || rate === null ? null : Math.round(startup.sum * rate / 10000);
  const total = [startup.sum, reserve, contingency].some(value => value === null) ? null : startup.sum + reserve + contingency;
  const knownReserve = monthly.known === null ? null : monthly.known * months;
  const knownContingency = startup.known === null || rate === null ? null : Math.round(startup.known * rate / 10000);
  const knownParts = [startup.known, knownReserve, knownContingency].filter(value => value !== null);
  const knownCapital = knownParts.length ? knownParts.reduce((sum, value) => sum + value, 0) : null;
  const missing = startup.rows.length + monthly.rows.length - startup.enteredCount - monthly.enteredCount;
  const balance = available === null || total === null ? null : available - total;
  const balanceLabel = balance < 0 ? "Funding shortfall" : "Remaining budget";
  const used = available > 0 && total !== null ? (100 * total / available).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%" : "—";

  const primaryRows = [
    [total === null ? "Capital subtotal from entered costs" : "Total required startup capital", usd(total ?? knownCapital)],
    ["Available startup budget", usd(available)]
  ];
  if (balance !== null) primaryRows.push([balanceLabel, usd(Math.abs(balance))]);
  const detailRows = [
    [startup.sum === null ? "One-time costs entered" : "One-time startup costs", usd(startup.known)],
    [monthly.sum === null ? "Monthly costs entered" : "Monthly operating expenses", usd(monthly.known)],
    [reserve === null ? "Reserve on entered monthly costs" : "Operating reserve", usd(knownReserve)],
    [contingency === null ? "Contingency on entered one-time costs" : "Contingency fund", usd(knownContingency)],
    ["Budget used", used]
  ];
  return { primaryRows, detailRows, startup, monthly, reserve, contingency, total, available,
    balance, months, rate, knownReserve, knownContingency, knownCapital, missing };
}

function budgetCompletion(data, includeCostCount = true) {
  if (data.total !== null) return "";
  const gaps = [];
  if (includeCostCount && data.missing) gaps.push(data.missing + (data.missing === 1 ? " cost is" : " costs are") + " blank or invalid");
  if (data.rate === null) gaps.push("contingency is blank or invalid");
  const progress = data.knownCapital === null ? "Enter a cost to start your estimate." :
    "This is a partial estimate. Enter all costs, contingency, and your available budget to see a funding balance.";
  return gaps.length ? gaps.join(" and ").replace(/^./, first => first.toUpperCase()) + ". " + progress : progress;
}

function renderBudgetCoverage(startup, monthly) {
  const expenses = [...startup.rows, ...monthly.rows];
  const unresolved = expenses.filter(([, amount]) => amount === null);
  const completed = expenses.length - unresolved.length;
  const percent = Math.round(100 * completed / expenses.length);
  const description = completed + " of " + expenses.length + " completed · " + unresolved.length +
    " unresolved · " + percent + "%";
  const count = $("budget-coverage-count");
  if (count.textContent !== description) count.textContent = description;
  const target = $("budget-unresolved");
  const content = unresolved.length ? node("ul") : node("p", "All expense inputs have a valid amount.", "muted");
  unresolved.forEach(([label]) => content.append(node("li", label)));
  target.replaceChildren(content);
}

function budget() {
  const data = calculateBudget(number, Number($("months").value));
  const { primaryRows, detailRows, total, available, balance, rate, startup, monthly } = data;
  const result = $("budget-notes");
  $("budget-totals").replaceChildren(metrics(primaryRows, true));
  $("budget-detail").replaceChildren(metrics(detailRows));
  $("startup-count").textContent = startup.enteredCount + " of " + startup.rows.length + " entered";
  $("monthly-count").textContent = monthly.enteredCount + " of " + monthly.rows.length + " entered";
  renderBudgetCoverage(startup, monthly);
  result.replaceChildren();
  const incomplete = budgetCompletion(data, false);
  if (incomplete) result.append(node("p", incomplete, "muted help"));
  if (total !== null && available === null) result.append(node("p", "Enter an available budget to see your funding balance.", "muted help"));
  if (balance < 0) result.append(notice("Your estimate exceeds available funds by " + usd(-balance) + ". Review the largest expenses or identify additional funding.", true));
  if (available === 0) result.append(notice("Budget used requires an available budget above $0."));
  if (total === 0) result.append(notice("Your estimate is $0. Check whether any opening or operating expenses are missing.", true));
  if (rate !== null && rate > 5000) result.append(notice("Your contingency exceeds 50% of one-time costs. Check that this is the buffer you intend."));
  return data;
}

function drawExpenses(data) {
  const rows = {
    capital: [["One-time costs", data.startup.known], ["Operating reserve", data.knownReserve], ["Contingency", data.knownContingency]],
    startup: data.startup.rows,
    monthly: data.monthly.rows
  }[chartMode];
  document.querySelectorAll("[data-chart]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.chart === chartMode));
  });
  const knownRows = rows.filter(([, amount]) => amount !== null);
  const sum = knownRows.reduce((total, [, amount]) => total + amount, 0);
  const target = $("expense-chart");
  if (!knownRows.length) {
    target.replaceChildren(node("p", "Enter a cost to see the breakdown.", "muted"));
    return;
  }
  const partial = chartMode === "capital" ? data.total === null : knownRows.length !== rows.length;
  if (sum === 0) {
    target.replaceChildren(node("p", partial ? "Entered costs total $0. Some values are still unknown." : "There are no expenses in this view.", "muted"));
    return;
  }
  const list = node("ul", undefined, "chart-rows");
  knownRows.forEach(([label, amount]) => {
    const row = node("li", undefined, "chart-row");
    const part = 100 * amount / sum;
    const track = node("div", undefined, "track");
    const bar = node("span");
    bar.style.width = part + "%";
    track.setAttribute("aria-hidden", "true");
    track.append(bar);
    row.append(node("span", label), node("strong", usd(amount) + " · " + part.toFixed(1) + "%"), track);
    list.append(row);
  });
  target.replaceChildren(list);
  if (partial) target.prepend(node("p", "Breakdown of entered costs only.", "muted help"));
}

function calculateBreakEven(read) {
  const revenue = read("revenue", 100);
  const variable = read("variable", 100);
  const fixed = read("fixed", 100);
  const days = read("days");
  const margin = revenue === null || variable === null ? null : revenue - variable;
  const monthly = margin > 0 && fixed !== null ? Math.ceil(fixed / margin) : null;
  return { revenue, variable, fixed, days, margin, monthly };
}

function breakEven() {
  const { revenue, variable, fixed, days, margin, monthly } = calculateBreakEven(number);
  const daily = monthly !== null && days > 0 ? Math.ceil(monthly / days) : null;
  const breakRevenue = monthly === null ? null : BigInt(monthly) * BigInt(revenue);
  const revenueLabel = breakRevenue === null ? "—" :
    "$" + whole.format(breakRevenue / 100n) + "." + String(breakRevenue % 100n).padStart(2, "0");
  const rows = [
    ["Contribution margin per customer", usd(margin)], ["Monthly break-even customers", formatCount(monthly)],
    ["Daily break-even customers", formatCount(daily)], ["Monthly break-even revenue", revenueLabel]
  ];
  const target = $("break-results");
  target.replaceChildren(metrics(rows));
  if ([revenue, variable, fixed, days].includes(null)) target.append(notice("Enter valid amounts and an operating schedule of 1 to 31 whole days.", true));
  if (margin !== null && margin <= 0) target.append(notice("Break-even cannot be achieved under these assumptions. Each sale must earn more than its variable cost to contribute toward fixed expenses.", true));
  if (daily > 300) target.append(notice("This estimate requires more than 300 customers per day. Compare the target with your actual service capacity."));
  drawBreakEven({ revenue, variable, fixed, margin, monthly });
  return { rows, revenue, variable, fixed, days, margin, monthly, daily, breakRevenue };
}

function drawBreakEven({ revenue, variable, fixed, margin, monthly }) {
  const target = $("break-chart");
  target.replaceChildren(node("h4", "Monthly revenue vs. total costs"));
  if ([revenue, variable, fixed].includes(null)) {
    target.append(node("p", "Enter revenue, variable cost, and fixed expenses to see the chart.", "muted"));
    return;
  }
  const maxCustomers = margin > 0 ? Math.max(10, Math.ceil(monthly * 1.25)) : 100;
  const maxCents = Math.max(1, maxCustomers * revenue, fixed + maxCustomers * variable);
  const y = value => 169 - 135 * value / maxCents;
  const x = customers => 42 + 315 * customers / maxCustomers;
  const crossing = margin > 0 ? fixed / margin : null;
  const marker = crossing === null ? "" : '<circle cx="' + x(crossing) + '" cy="' + y(crossing * revenue) + '" r="4" fill="#242824"/>';
  const figure = node("div");
  // All interpolated SVG attributes come from bounded numeric calculations.
  figure.innerHTML = '<svg class="chart" viewBox="0 0 380 211" role="img" aria-label="Revenue and total monthly cost by customer volume">' +
    '<path d="M42 34H357 M42 101.5H357" stroke="#d5dcd2" fill="none"/><path d="M42 24V169H357" stroke="#777f74" fill="none"/>' +
    '<text x="8" y="21" font-size="11" fill="#555f54">USD</text><text x="42" y="185" font-size="10" fill="#555f54">0</text>' +
    '<text x="357" y="185" text-anchor="end" font-size="10" fill="#555f54">' + maxCustomers.toLocaleString("en-US") + '</text>' +
    '<text x="200" y="204" text-anchor="middle" font-size="11" fill="#555f54">Customers per month</text>' +
    '<path d="M42 169 L357 ' + y(revenue * maxCustomers) + '" stroke="#344d3b" stroke-width="2.5" fill="none"/>' +
    '<path d="M42 ' + y(fixed) + ' L357 ' + y(fixed + variable * maxCustomers) + '" stroke="#986064" stroke-dasharray="6 4" stroke-width="2.5" fill="none"/>' + marker + '</svg>';
  const legend = node("div", undefined, "chart-legend");
  legend.innerHTML = '<span><i class="swatch"></i>Revenue</span><span><i class="swatch cost"></i>Total costs (dashed)</span>';
  let description = "No positive contribution margin.";
  if (crossing !== null) description = "The lines meet at " + crossing.toLocaleString("en-US", { maximumFractionDigits: 2 }) + " customers. The monthly target rounds up to a whole customer.";
  target.append(figure, legend, node("p", description, "muted help"));
}

function divide(total, weights) {
  const sum = weights.reduce((subtotal, weight) => subtotal + weight, 0);
  const shares = weights.map((weight, index) => ({
    index, floor: Math.floor(total * weight / sum), remainder: total * weight % sum
  }));
  const left = total - shares.reduce((subtotal, share) => subtotal + share.floor, 0);
  [...shares].sort((a, b) => b.remainder - a.remainder || a.index - b.index)
    .slice(0, left).forEach(share => { share.floor += 1; });
  return shares.map(share => share.floor);
}

function marketing(fields, resetDraft) {
  const type = fields.type || "Other";
  const budget = number("adBudget", 100);
  const recommended = [...typeWeights[type]];
  const preferred = audienceChannel[audiences.indexOf(fields.audience)];
  if (preferred !== undefined) recommended[preferred] += 12;
  if (budget !== null && budget < 20000) recommended[2] += 10;
  const suggestion = divide(100, recommended);
  const weights = customWeights ?? suggestion;
  const percentages = divide(100, weights);
  const amounts = budget === null ? channels.map(() => null) : divide(budget, percentages);
  const location = fields.location.trim();
  const target = fields.target.trim();
  const context = [
    fields.type || "Any business type",
    location || "Location pending",
    fields.audience || target || "Audience pending",
    budget === null ? "Marketing budget pending" : usd(budget) + " launch budget"
  ].join(" · ");
  $("marketing-context").textContent = context;
  const recommendations = [...tactics[type]];
  if (fields.audience) recommendations.unshift(audienceIdeas[fields.audience]);
  if (location) recommendations.push("Choose one partner serving " + location + " and ask how they share local opening announcements.");
  if (target && target.toLowerCase() !== fields.audience.toLowerCase()) recommendations.push("Show the offer to a few people in your intended group (“" + target + "”) and ask where they would expect to hear about it.");
  if (fields.model === "Online Store") recommendations.push("Use online bookings, shipping, or pickup options for any in-person ideas you adopt.");
  const selectedRule = purposeRules[purposes.indexOf(fields.purpose)];
  const purposeRule = selectedRule ?? purposeRules.find(([pattern]) => pattern.test(fields.purposeNote));
  if (purposeRule) recommendations.unshift(type === "Flower & Coffee Shop" && purposeRule[2] ? purposeRule[2] : purposeRule[1]);
  else if (fields.purposeNote.trim()) recommendations.unshift("Test one opening offer that expresses your stated purpose. Ask participants which part of the experience delivered it.");
  if (budget !== null && budget < 20000) recommendations.unshift("Start with partner mentions and organic posts. Choose an offer you can deliver within your current budget.");
  $("recommendations").replaceChildren(...recommendations.map(tip => node("li", tip)));
  channels.forEach((channel, index) => {
    if (resetDraft) {
      weightInputs[index].value = String(weights[index]);
      weightInputs[index].setAttribute("aria-invalid", "false");
    }
    allocations[index].replaceChildren(node("strong", percentages[index] + "%"), node("span", usd(amounts[index])));
  });
  allocationTotal.textContent = "Total allocated: 100% · " + usd(budget);
  if (budget === null) allocationTotal.textContent += " · Enter a valid launch marketing budget.";
  return { budget, recommendations, percentages, amounts, context, acquisition: customerAcquisition(budget, fields, recommendations) };
}

function customerAcquisition(budget, fields, recommendations) {
  const goal = number("customerGoal");
  const conversion = number("conversion", 100);
  const spend = number("actualSpend", 100);
  const actualCustomers = number("actualCustomers");
  const targetCpa = goal > 0 && budget !== null ? Math.round(budget / goal) : null;
  const reach = goal > 0 && conversion > 0 ? Math.ceil(goal * 10000 / conversion) : null;
  const actualCpa = actualCustomers > 0 && spend !== null ? Math.round(spend / actualCustomers) : null;
  const goals = [
    ["New customer goal", formatCount(goal)], ["Target cost per acquisition", usd(targetCpa)],
    ["Required reach", formatCount(reach)]
  ];
  const actuals = [
    ["Actual campaign spending", usd(spend)], ["Actual new customers", formatCount(actualCustomers)],
    ["Actual cost per acquisition", usd(actualCpa)]
  ];
  const comparison = actualCpa !== null && targetCpa !== null
    ? actualCpa === targetCpa ? "Actual CPA matches your target."
      : "Actual CPA is " + usd(Math.abs(actualCpa - targetCpa)) + (actualCpa > targetCpa ? " above" : " below") + " your target."
    : "";
  $("goal-results").replaceChildren(metrics(goals));
  if (!(goal > 0) || !(conversion > 0)) $("goal-results").append(notice("Enter a positive customer goal and a conversion assumption above 0% to estimate required reach."));
  if (budget === null) $("goal-results").append(node("p", "Enter a launch budget to calculate your target cost per acquisition.", "muted help"));
  $("actual-results").replaceChildren(metrics(actuals));
  if (comparison) $("actual-results").append(node("p", comparison, "help"));
  else if (actualCustomers === 0) $("actual-results").append(node("p", "Actual CPA is unavailable until the campaign has acquired at least one customer.", "help"));
  const plan = [
    "Week 1 · Define one opening offer for " + (fields.audience || fields.target.trim() || "your chosen audience") + ". Set up a sign-up link or a simple campaign code.",
    "Week 2 · Test a message with a small group. " + recommendations[0],
    "Week 3 · Share the best-performing message through your preferred channels. Track reach, spend, and first purchases.",
    "Week 4 · Follow up with customers who opted in. Compare actual CPA with your target and decide what to repeat."
  ];
  $("customer-weeks").replaceChildren(...plan.map(item => node("li", item)));
  return { goal, conversion, spend, actualCustomers, targetCpa, reach, actualCpa, goals, actuals, comparison, plan };
}

function progress() {
  const checked = tasks.filter(task => task.checked).length;
  const percent = Math.round(100 * checked / tasks.length);
  $("launch-progress").value = percent;
  $("launch-progress").textContent = percent + "%";
  const text = percent + "% complete · " + checked + " of " + tasks.length + " tasks";
  $("progress-label").textContent = text;
  return text;
}

function roadmapSummary() {
  let position = 0;
  return weeks.map(([title, items], index) => {
    const group = node("div", undefined, "summary-week");
    const list = node("ul", undefined, "summary-list");
    items.forEach(item => list.append(node("li", (tasks[position++].checked ? "Complete · " : "To do · ") + item)));
    group.append(node("strong", "Week " + (index + 1) + " · " + title), list);
    return group;
  });
}

function renderScenarios(activeBudget, activeBreak) {
  $("active-plan").textContent = "Editing business option: " + scenarios[activeScenario].name;
  scenarioSelect.replaceChildren(...scenarios.map((entry, i) => new Option(entry.name, String(i))));
  scenarioSelect.value = String(activeScenario);
  $("add-scenario").disabled = scenarios.length >= 3;
  $("duplicate-scenario").disabled = scenarios.length >= 3;
  $("delete-scenario").disabled = scenarios.length <= 1;
  const comparisons = scenarios.map((entry, i) => {
    if (i === activeScenario) return { budget: activeBudget, breakEven: activeBreak, illustrative: isExample };
    const fields = entry.plan.fields ?? {};
    const read = scenarioReader(fields);
    const months = Number(fields.months);
    return { budget: calculateBudget(read, months >= 1 && months <= 12 ? months : 3),
      breakEven: calculateBreakEven(read), illustrative: entry.plan.isExample };
  });
  const table = node("table", undefined, "comparison-table");
  table.append(node("caption", "Estimated costs and funding by business option"));
  const head = table.createTHead().insertRow();
  head.append(node("th", "Metric"), ...scenarios.map((entry, i) => {
    const heading = node("th", entry.name + (i === activeScenario ? " (editing)" : ""));
    heading.scope = "col";
    return heading;
  }));
  const estimate = (total, known) => total === null && known !== null ? usd(known) + " (partial)" : usd(total);
  const tableRows = [
    ["Cost source", x => x.illustrative ? "Includes illustrative assumptions" : "Your entries"],
    ["One-time costs", x => estimate(x.budget.startup.sum, x.budget.startup.known)],
    ["Monthly operating expenses", x => estimate(x.budget.monthly.sum, x.budget.monthly.known)],
    ["Operating reserve", x => estimate(x.budget.reserve, x.budget.knownReserve)],
    ["Contingency fund", x => estimate(x.budget.contingency, x.budget.knownContingency)],
    ["Startup capital", x => estimate(x.budget.total, x.budget.knownCapital)], ["Available budget", x => usd(x.budget.available)],
    ["Remaining budget or shortfall", x => x.budget.balance === null ? "—" :
      usd(Math.abs(x.budget.balance)) + (x.budget.balance < 0 ? " shortfall" : " remaining")],
    ["Monthly break-even customers", x => formatCount(x.breakEven.monthly)]
  ];
  const body = table.createTBody();
  tableRows.forEach(([label, prepare]) => {
    const row = body.insertRow();
    const heading = node("th", label);
    heading.scope = "row";
    row.append(heading, ...comparisons.map(entry => node("td", prepare(entry))));
  });
  const scroll = node("div", undefined, "comparison-scroll");
  scroll.tabIndex = 0;
  scroll.setAttribute("role", "region");
  scroll.setAttribute("aria-label", "Scrollable business options comparison");
  scroll.append(table);
  const chart = node("div", undefined, "chart-box");
  chart.append(node("h4", "Startup capital by option"));
  const max = Math.max(...comparisons.map(x => x.budget.knownCapital ?? 0), 1);
  const bars = node("ul", undefined, "chart-rows");
  comparisons.forEach(({ budget: { total, knownCapital } }, i) => {
    const row = node("li", undefined, "chart-row");
    row.append(node("span", scenarios[i].name), node("strong", knownCapital === null ? "Estimate incomplete" : estimate(total, knownCapital)));
    if (knownCapital !== null) {
      const track = node("div", undefined, "track");
      track.setAttribute("aria-hidden", "true");
      const bar = node("span");
      bar.style.width = (100 * knownCapital / max) + "%";
      track.append(bar);
      row.append(track);
    }
    bars.append(row);
  });
  chart.append(bars);
  $("scenario-comparison").replaceChildren(scroll, chart, node("p", "Partial totals include entered costs only. A dash means the result is unavailable.", "muted help"));
}

function validateOpeningDate(value) {
  const date = new Date(value + "T00:00:00Z");
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(value) && !value.startsWith("0000") &&
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
  const invalid = value !== "" && !valid;
  $("opening").setAttribute("aria-invalid", String(invalid));
  const hint = $("opening-help");
  const message = invalid ? "Enter a valid date in YYYY-MM-DD format." : "Use YYYY-MM-DD.";
  if (hint.textContent !== message) hint.textContent = message;
  return valid ? value : "";
}

function summary(fields, finances, breakData, campaign, launch) {
  const target = $("plan-summary");
  const profile = [
    fields.name || "Unnamed business", fields.type, fields.location.trim(), fields.model,
    fields.target.trim() && "Customers: " + fields.target.trim(),
    fields.opening && "Opening: " + fields.opening
  ].filter(Boolean).join(" · ");
  const strategy = node("ol", undefined, "summary-list");
  const allocation = node("ul", undefined, "summary-list");
  const acquisition = campaign.acquisition;
  const weekly = node("ol", undefined, "summary-list");
  acquisition.plan.forEach(item => weekly.append(node("li", item)));
  campaign.recommendations.forEach(tip => strategy.append(node("li", tip)));
  channels.forEach((channel, i) => allocation.append(node("li", channel + " · " + campaign.percentages[i] + "% · " + usd(campaign.amounts[i]))));
  const openSections = new Set([...target.querySelectorAll("details[open] > summary")].map(heading => heading.textContent));
  function detail(heading, ...content) {
    const group = node("details", undefined, "disclosure");
    group.open = openSections.has(heading);
    group.append(node("summary", heading), ...content);
    return group;
  }
  const incomplete = budgetCompletion(finances);
  target.replaceChildren(
    node("p", profile, "lede"),
    node("p", "Selected business option: " + scenarios[activeScenario].name, "help"),
    ...(fields.purpose || fields.purposeNote.trim() ? [node("p", "Business purpose: " + [fields.purpose, fields.purposeNote.trim()].filter(Boolean).join(" · "), "help")] : []),
    ...(isExample ? [notice("This scenario started with illustrative assumptions. Replace sample costs with quotes before using it to make decisions.")] : []),
    node("h4", "Finances"),
    metrics(finances.primaryRows, true),
    ...(incomplete ? [node("p", incomplete, "muted help")] : []),
    detail("Budget breakdown and break-even", metrics(finances.detailRows), node("h4", "Break-even estimates"),
      metrics(breakData.rows), ...(breakData.margin !== null && breakData.margin <= 0
        ? [node("p", "Break-even is unavailable at this contribution margin.")] : [])),
    node("h4", "Customer acquisition targets"), metrics(acquisition.goals),
    detail("Marketing strategy, allocation, and weekly plan", node("p", campaign.context, "muted"), strategy,
      node("h4", "Marketing budget allocation"), allocation, node("h4", "Weekly customer plan"), weekly),
    ...(acquisition.spend !== null || acquisition.actualCustomers !== null
      ? [node("h4", "Recorded marketing performance"), metrics(acquisition.actuals), ...(acquisition.comparison ? [node("p", acquisition.comparison)] : [])] : []),
    detail("30-day launch roadmap", node("p", launch), ...roadmapSummary())
  );
}

function render(resetDraft = false) {
  const fields = values();
  fields.opening = validateOpeningDate(fields.opening);
  const title = fields.name.trim();
  $("context").textContent = title ? "Planning the launch of " + title + "." :
    "Estimate your startup costs and plan how you’ll reach your first customers.";
  const finances = budget();
  drawExpenses(finances);
  const breakData = breakEven();
  const campaign = marketing(fields, resetDraft);
  const launch = progress();
  summary(fields, finances, breakData, campaign, launch);
  renderScenarios(finances, breakData);
  state = { fields, finances, breakData, campaign, launch };
}

function csvCell(value) {
  if (value === null || value === undefined) return '""';
  let string = String(value);
  if (typeof value === "string" && /^[\s\uFEFF]*[=+\-@\t\r\n]/.test(string)) string = "'" + string;
  return '"' + string.replaceAll('"', '""') + '"';
}

function csvMoney(cents) {
  if (cents === null) return null;
  if (typeof cents === "bigint") return String(cents / 100n) + "." + String(cents % 100n).padStart(2, "0");
  return cents / 100;
}

function downloadCsv() {
  const { fields, finances: b, breakData: e, campaign: m } = state;
  const rows = [
    ["Metric", "Value", "Unit"],
    ["Business name", fields.name, ""], ["Business type", fields.type, ""],
    ["Business option", scenarios[activeScenario].name, ""],
    ["Business purpose", [fields.purpose, fields.purposeNote.trim()].filter(Boolean).join(" · "), ""],
    ["Illustrative example loaded", isExample ? "Yes" : "No", ""],
    ["Available budget", csvMoney(b.available), "USD"], ["One-time costs", csvMoney(b.startup.sum), "USD"],
    ["Monthly operating costs", csvMoney(b.monthly.sum), "USD"], ["Reserve months", b.months, "months"],
    ["Operating reserve", csvMoney(b.reserve), "USD"], ["Contingency", csvMoney(b.contingency), "USD"],
    ["Required startup capital", csvMoney(b.total), "USD"], ["Budget balance", csvMoney(b.balance), "USD"],
    ["Budget used", b.available > 0 && b.total !== null ? 100 * b.total / b.available : null, "%"],
    ["Revenue per customer", csvMoney(e.revenue), "USD"], ["Variable cost per customer", csvMoney(e.variable), "USD"],
    ["Monthly fixed expenses", csvMoney(e.fixed), "USD"], ["Operating days per month", e.days, "days"],
    ["Contribution margin", csvMoney(e.margin), "USD"], ["Monthly break-even customers", e.monthly, "customers"],
    ["Daily break-even customers", e.daily, "customers"], ["Monthly break-even revenue", csvMoney(e.breakRevenue), "USD"],
    ["Launch marketing budget", csvMoney(m.budget), "USD"]
  ];
  if (b.total === null) rows.push(
    ["Budget estimate status", "Partial", ""], ["Costs blank or invalid", b.missing, "items"],
    ["One-time costs entered", csvMoney(b.startup.known), "USD"], ["Monthly costs entered", csvMoney(b.monthly.known), "USD"],
    ["Reserve on entered costs", csvMoney(b.knownReserve), "USD"], ["Contingency on entered costs", csvMoney(b.knownContingency), "USD"],
    ["Capital subtotal from entered costs", csvMoney(b.knownCapital), "USD"]
  );
  channels.forEach((channel, i) => {
    rows.push([channel, m.percentages[i], "%"], [channel, csvMoney(m.amounts[i]), "USD"]);
  });
  const a = m.acquisition;
  rows.push(["New customer goal", a.goal, "customers"], ["Assumed conversion", a.conversion === null ? null : a.conversion / 100, "%"],
    ["Target CPA", csvMoney(a.targetCpa), "USD"], ["Required reach", a.reach, "people"],
    ["Actual campaign spending", csvMoney(a.spend), "USD"], ["Actual new customers", a.actualCustomers, "customers"],
    ["Actual CPA", csvMoney(a.actualCpa), "USD"], ["Launch roadmap progress", state.launch, ""]);
  const csv = "\uFEFF" + rows.map(row => row.map(csvCell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = node("a");
  link.href = url;
  link.download = "firstbloom-financial-summary.csv";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  $("action-status").textContent = "Financial CSV downloaded.";
}

$("planner").addEventListener("input", event => {
  const id = event.target.id;
  if (event.target === scenarioSelect) return;
  if (event.target === scenarioName) {
    scenarios[activeScenario].name = scenarioName.value.trim() || "Option " + (activeScenario + 1);
  }
  if (id === "campaign" || id === "adBudget") {
    $(id === "campaign" ? "adBudget" : "campaign").value = event.target.value;
  }
  if (weightInputs.includes(event.target)) {
    number(event.target.id);
    $("allocation-status").textContent = "Apply custom allocation to update the plan.";
    return;
  }
  const refreshWeights = ["type", "audience", "adBudget", "campaign"].includes(id);
  render(refreshWeights);
  if (refreshWeights) $("allocation-status").textContent = "";
  storePlan();
});
document.querySelectorAll("[data-chart]").forEach(button => button.addEventListener("click", () => {
  chartMode = button.dataset.chart;
  drawExpenses(state.finances);
}));
$("apply-allocation").addEventListener("click", () => {
  const weights = weightInputs.map(input => number(input.id));
  if (weights.includes(null) || !weights.some(Boolean)) {
    $("allocation-status").textContent = "Enter four whole-number weights from 0 to 100. At least one weight must be greater than 0.";
    return;
  }
  customWeights = weights;
  render(true);
  storePlan();
  $("allocation-status").textContent = "Custom allocation applied.";
});
$("use-suggested").addEventListener("click", () => {
  customWeights = null;
  render(true);
  storePlan();
  $("allocation-status").textContent = "Suggested allocation restored.";
});
$("example").addEventListener("click", () => {
  const hasPlan = fieldIds.some(id => !["months", "customerGoal"].includes(id) && $(id).value) || $("months").value !== "3" ||
    $("customerGoal").value !== "100" ||
    tasks.some(task => task.checked) || customWeights !== null;
  if (hasPlan && !window.confirm("Replace the current option with example data?")) return;
  loadPlan({ fields: example, isExample: true });
  storePlan();
  window.location.hash = "example-banner";
});
function reset() {
  if (!window.confirm("Clear all FirstBloom options, inputs, and checklist progress?")) return;
  scenarios = [{ name: "My business", plan: {} }];
  activeScenario = 0;
  scenarioName.value = scenarios[0].name;
  loadPlan({});
  const saved = storePlan();
  $("action-status").textContent = saved ? "Project reset." : "Project reset for this session.";
  window.location.hash = "profile";
}
$("clear-example").addEventListener("click", () => {
  if (!window.confirm("Clear the current example option?")) return;
  loadPlan({});
  storePlan();
  moveToStep(0);
});
$("reset").addEventListener("click", reset);
$("save").addEventListener("click", () => {
  $("action-status").textContent = storePlan() ? "Project saved in this browser." : "Unable to save. Browser storage is unavailable.";
});
$("csv").addEventListener("click", downloadCsv);
$("print").addEventListener("click", () => window.print());
let openedForPrint = [];
window.addEventListener("beforeprint", () => {
  openedForPrint = [...$("plan-summary").querySelectorAll("details:not([open])")];
  openedForPrint.forEach(group => { group.open = true; });
});
window.addEventListener("afterprint", () => {
  openedForPrint.forEach(group => { group.open = false; });
  openedForPrint = [];
});

const modelBudget = {
  "Pop-up Shop": [0.3, 0.25, 0.35, 0.4],
  "Online Store": [0.15, 0.22, 0.1, 0.25],
  "Small Physical Store": [0.7, 0.75, 0.65, 0.7],
  "Large Physical Store": [1.55, 1.4, 1.5, 1.55],
  "Physical Store": [1, 1, 1, 1],
  "Hybrid": [0.8, 0.9, 0.7, 0.8]
};
const conceptBudget = { "Flower Shop": 0.65, "Coffee Shop": 0.8, "Flower & Coffee Shop": 1, "Other": 0.72 };

$("load-budget-example").addEventListener("click", () => {
  const type = $("type").value;
  const model = $("model").value;
  if (!type || !model) {
    $("preset-status").textContent = "Choose a business type and model in Your Business Idea first.";
    return;
  }
  const costFields = [...startupFields, ...monthlyFields];
  if (costFields.some(([id]) => $(id).value) && !window.confirm("Replace the expense estimates in this option with illustrative amounts?")) return;
  const [space, setup, rent, staffing] = modelBudget[model];
  const factors = { deposit: space, renovation: space, rent, wages: staffing, utilities: rent };
  costFields.forEach(([id]) => {
    const amount = Number(example[id]) * conceptBudget[type] * (factors[id] ?? setup);
    $(id).value = String(Math.round(amount / 10) * 10);
  });
  $("adBudget").value = $("campaign").value;
  $("contingency").value = "10";
  isExample = true;
  $("example-banner").hidden = false;
  $("preset-status").textContent = "Illustrative costs loaded. Compare quotes before relying on them.";
  render(true);
  storePlan();
});

$("import-fixed").addEventListener("click", () => {
  const selected = fixedChoices.filter(choice => choice.check.checked);
  const amounts = selected.map(choice => number(choice.id, 100));
  const total = amounts.reduce((sum, value) => sum + (value ?? 0), 0);
  if (!selected.length || amounts.includes(null) || total > Number($("fixed").max) * 100) {
    $("fixed-status").textContent = "Select at least one fixed cost and fill in valid amounts in the monthly budget. The total must be within the fixed-expense field limit.";
    return;
  }
  $("fixed").value = String(total / 100);
  $("fixed-status").textContent = usd(total) + " copied to monthly fixed expenses. Copy again if the underlying estimates change.";
  render();
  storePlan();
});

scenarioSelect.addEventListener("change", () => {
  scenarios[activeScenario].plan = snapshot();
  activeScenario = Number(scenarioSelect.value);
  loadPlan(scenarios[activeScenario].plan);
  $("scenario-status").textContent = "Editing " + scenarios[activeScenario].name + ".";
  storePlan();
});

function addScenario(duplicate) {
  if (scenarios.length >= 3) return;
  const current = scenarios[activeScenario];
  current.plan = snapshot();
  const name = duplicate ? (current.name.slice(0, 93) + " (copy)") : "Option " + (scenarios.length + 1);
  scenarios.push({ name, plan: duplicate ? snapshot() : {} });
  activeScenario = scenarios.length - 1;
  loadPlan(scenarios[activeScenario].plan);
  $("scenario-status").textContent = (duplicate ? "Duplicated as " : "Created ") + name + ". Choose another planning step to edit this option.";
  storePlan();
  scenarioName.focus();
}
$("add-scenario").addEventListener("click", () => addScenario(false));
$("duplicate-scenario").addEventListener("click", () => addScenario(true));
$("delete-scenario").addEventListener("click", () => {
  if (scenarios.length <= 1 || !window.confirm("Remove " + scenarios[activeScenario].name + " and its saved plan?")) return;
  scenarios.splice(activeScenario, 1);
  activeScenario = Math.min(activeScenario, scenarios.length - 1);
  loadPlan(scenarios[activeScenario].plan);
  $("scenario-status").textContent = "Option removed. Editing " + scenarios[activeScenario].name + ".";
  storePlan();
  scenarioName.focus();
});

let disclosureMode;
function updateNavigation() {
  const hash = window.location.hash;
  const step = stepIds.indexOf(hash.slice(1));
  if (step >= 0) currentStep = step;
  if (hash === "#break-even") currentStep = 1;
  if (hash === "#example-banner") currentStep = 0;
  const beginner = planningMode === "beginner";
  if (disclosureMode !== planningMode) {
    document.querySelectorAll("[data-expand-custom]").forEach(group => {
      group.open = !beginner || group.id === "startup-costs";
    });
    disclosureMode = planningMode;
  }
  if (hash === "#break-even") $("break-details").open = true;
  document.querySelectorAll("[data-step]").forEach(panel => {
    panel.hidden = beginner && Number(panel.dataset.step) !== currentStep;
  });
  document.querySelectorAll("[data-beginner]").forEach(item => { item.hidden = !beginner; });
  document.querySelectorAll("[data-mode]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.mode === planningMode));
  });
  $("mode-help").textContent = beginner ? "Work through one step at a time with example budgets and help finding real costs." :
    "All six steps are visible. Edit any expense or assumption directly.";
  document.querySelectorAll(".rail a").forEach(link => {
    if (link.hash === "#" + stepIds[currentStep]) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
  const titles = document.querySelectorAll(".rail a");
  const title = titles[currentStep].textContent.trim().replace(/^\d+\s+/, "");
  $("step-label").textContent = "Step " + (currentStep + 1) + " of 6 · " + title;
  $("step-progress").value = currentStep + 1;
  $("step-back").disabled = currentStep === 0;
  $("step-next").disabled = currentStep === stepIds.length - 1;
}

function moveToStep(index) {
  if (index < 0 || index >= stepIds.length) return;
  window.location.hash = stepIds[index];
  updateNavigation();
  $(stepIds[index]).scrollIntoView();
  $(stepIds[index]).tabIndex = -1;
  $(stepIds[index]).focus({ preventScroll: true });
  storePlan();
}

$("step-back").addEventListener("click", () => moveToStep(currentStep - 1));
$("step-next").addEventListener("click", () => moveToStep(currentStep + 1));
document.querySelectorAll("[data-mode]").forEach(button => button.addEventListener("click", () => {
  planningMode = button.dataset.mode;
  updateNavigation();
  storePlan();
}));
document.querySelectorAll('a[href^="#"]').forEach(link => {
  const index = stepIds.indexOf(link.hash.slice(1));
  if (index < 0) return;
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    moveToStep(index);
  });
});
window.addEventListener("hashchange", () => {
  updateNavigation();
  storePlan();
});

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "{}") ?? {};
  if (Array.isArray(saved.scenarios) && saved.scenarios.length > 0) {
    scenarios = saved.scenarios.slice(0, 3).map((entry, index) => ({
      name: typeof entry?.name === "string" && entry.name.trim() ? entry.name.slice(0, 100) : "Option " + (index + 1),
      plan: entry?.plan ?? {}
    }));
    activeScenario = Number.isInteger(saved.activeScenario) && saved.activeScenario >= 0 &&
      saved.activeScenario < scenarios.length ? saved.activeScenario : 0;
  } else {
    scenarios[0].plan = saved;
  }
  if (saved.planningMode === "custom") planningMode = "custom";
  if (Number.isInteger(saved.currentStep) && saved.currentStep >= 0 && saved.currentStep < stepIds.length) currentStep = saved.currentStep;
  loadPlan(scenarios[activeScenario].plan);
  if (!saved.budgetSynced && saved.fields?.campaign && saved.fields?.adBudget && saved.fields.campaign !== saved.fields.adBudget) {
    $("migration-status").textContent = "Your saved plan had two launch budgets. FirstBloom kept the startup budget amount (" +
      usd(number("campaign", 100)) + "). The two planners now use that same amount. Check it before proceeding.";
    $("migration-status").hidden = false;
  }
} catch {
  loadPlan({});
  $("storage").textContent = "Saved progress could not be loaded. New entries will start a new plan.";
}
updateNavigation();
