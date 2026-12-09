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
const profileFields = [
  ["name", "Business name", "text"], ["type", "Business type", types],
  ["location", "Business location", "text"], ["available", "Available startup budget (USD)", "money"],
  ["target", "Target customer group", "text"],
  ["model", "Business model", ["Physical Store", "Online Store", "Pop-up Shop", "Hybrid"]],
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
  "startup-fields": startupFields,
  "monthly-fields": monthlyFields,
  "reserve-fields": [["months", "Months of operating reserve", integerRange(1, 12)],
    ["contingency", "Contingency (%)", "percent"]],
  "break-fields": breakFields,
  "marketing-fields": [["audience", "Primary audience", audiences], ["adBudget", "Launch marketing budget (USD)", "money"]]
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
    input = node("input");
    const isNumeric = ["money", "percent", "days", "weight"].includes(kind);
    input.type = isNumeric ? "number" : kind === "date" ? "text" : kind;
    if (kind === "text") input.maxLength = 100;
    if (isNumeric) {
      input.min = kind === "days" ? "1" : "0";
      input.max = { money: "100000000", percent: "100", days: "31", weight: "100" }[kind];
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
  parent.append(wrapper);
  return input;
}

Object.entries(sections).forEach(([id, fields]) => fields.forEach(field => addField(...field, $(id))));
const fieldIds = Object.values(sections).flat().map(([id]) => id);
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

function values() {
  return Object.fromEntries(fieldIds.map(id => [id, $(id).value]));
}

function storePlan() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      fields: values(), checked: tasks.map(task => task.checked), isExample, customWeights
    }));
    $("storage").textContent = "Progress is saved in this browser.";
    return true;
  } catch {
    $("storage").textContent = "Browser storage is unavailable. Export your plan before closing this page.";
    return false;
  }
}

function loadPlan(plan) {
  fieldIds.forEach(id => {
    $(id).value = typeof plan.fields?.[id] === "string" ? plan.fields[id] : id === "months" ? "3" : "";
  });
  if (!$("months").value) $("months").value = "3";
  tasks.forEach((task, i) => { task.checked = plan.checked?.[i] === true; });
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

function number(id, multiplier = 1) {
  const input = $(id);
  const value = input.valueAsNumber;
  const invalid = !input.validity.valid || (input.value !== "" && !Number.isFinite(value));
  input.setAttribute("aria-invalid", String(invalid));
  return invalid || input.value === "" ? null : Math.round(value * multiplier);
}

function costGroup(fields) {
  const rows = fields.map(([id, label]) => [label, number(id, 100)]);
  return { rows, sum: rows.some(([, value]) => value === null) ? null : rows.reduce((sum, [, value]) => sum + value, 0) };
}

function metrics(rows) {
  const list = node("dl", undefined, "metrics");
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

function budget() {
  const startup = costGroup(startupFields);
  const monthly = costGroup(monthlyFields);
  const available = number("available", 100);
  const months = Number($("months").value);
  const rate = number("contingency", 100);
  const reserve = monthly.sum === null ? null : monthly.sum * months;
  const contingency = startup.sum === null || rate === null ? null : Math.round(startup.sum * rate / 10000);
  const total = [startup.sum, reserve, contingency].some(value => value === null) ? null : startup.sum + reserve + contingency;
  const balance = available === null || total === null ? null : available - total;
  const balanceLabel = balance < 0 ? "Funding shortfall" : "Remaining budget";
  const used = available > 0 && total !== null ? (100 * total / available).toLocaleString("en-US", { maximumFractionDigits: 1 }) + "%" : "—";

  const rows = [
    ["Total required startup capital", usd(total)], ["One-time startup costs", usd(startup.sum)],
    ["Monthly operating expenses", usd(monthly.sum)], ["Operating reserve", usd(reserve)],
    ["Contingency fund", usd(contingency)], [balanceLabel, usd(balance === null ? null : Math.abs(balance))],
    ["Budget used", used]
  ];
  const result = $("budget-results");
  result.replaceChildren(metrics(rows));
  if (total === null || available === null) result.append(notice("Complete the budget, cost, and contingency fields with valid nonnegative values. Enter 0 for costs that don’t apply.", true));
  if (balance < 0) result.append(notice("Your estimate exceeds available funds by " + usd(-balance) + ". Review the largest expenses or identify additional funding.", true));
  if (available === 0) result.append(notice("Budget used requires an available budget above $0."));
  if (total === 0) result.append(notice("Your estimate is $0. Check whether any opening or operating expenses are missing.", true));
  if (rate !== null && rate > 5000) result.append(notice("Your contingency exceeds 50% of one-time costs. Check that this is the buffer you intend."));
  return { rows, startup, monthly, reserve, contingency, total, available, balance, months, rate };
}

function drawExpenses(data) {
  const rows = {
    capital: [["One-time costs", data.startup.sum], ["Operating reserve", data.reserve], ["Contingency", data.contingency]],
    startup: data.startup.rows,
    monthly: data.monthly.rows
  }[chartMode];
  document.querySelectorAll("[data-chart]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.chart === chartMode));
  });
  const sum = rows.reduce((total, [, amount]) => total + (amount ?? 0), 0);
  const target = $("expense-chart");
  if (rows.some(([, amount]) => amount === null)) {
    target.replaceChildren(node("p", "Complete the fields for this view to see the breakdown.", "muted"));
    return;
  }
  if (sum === 0) {
    target.replaceChildren(node("p", "There are no expenses in this view.", "muted"));
    return;
  }
  const list = node("ul", undefined, "chart-rows");
  rows.forEach(([label, amount]) => {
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
}

function breakEven() {
  const revenue = number("revenue", 100);
  const variable = number("variable", 100);
  const fixed = number("fixed", 100);
  const days = number("days");
  const margin = revenue === null || variable === null ? null : revenue - variable;
  const monthly = margin > 0 && fixed !== null ? Math.ceil(fixed / margin) : null;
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
  return { budget, recommendations, percentages, amounts, context };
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
  campaign.recommendations.forEach(tip => strategy.append(node("li", tip)));
  channels.forEach((channel, i) => allocation.append(node("li", channel + " · " + campaign.percentages[i] + "% · " + usd(campaign.amounts[i]))));
  target.replaceChildren(
    node("p", profile, "lede"),
    ...(isExample ? [notice("This plan uses illustrative example data.")] : []),
    node("h4", "Finances"),
    metrics([["Available startup budget", usd(finances.available)], ...finances.rows]),
    node("h4", "Break-even estimates"), metrics(breakData.rows),
    ...(breakData.margin !== null && breakData.margin <= 0 ? [node("p", "Break-even is unavailable at this contribution margin.")] : []),
    node("h4", "Recommended marketing strategy"), node("p", campaign.context, "muted"), strategy,
    node("h4", "Marketing budget allocation"), allocation,
    node("h4", "Launch progress"), node("p", launch)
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
  channels.forEach((channel, i) => {
    rows.push([channel, m.percentages[i], "%"], [channel, csvMoney(m.amounts[i]), "USD"]);
  });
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
  if (weightInputs.includes(event.target)) {
    number(event.target.id);
    $("allocation-status").textContent = "Apply custom allocation to update the plan.";
    return;
  }
  render(["type", "audience", "adBudget"].includes(event.target.id));
  if (["type", "audience", "adBudget"].includes(event.target.id)) $("allocation-status").textContent = "";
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
  const hasPlan = fieldIds.some(id => id !== "months" && $(id).value) || $("months").value !== "3" ||
    tasks.some(task => task.checked) || customWeights !== null;
  if (hasPlan && !window.confirm("Replace your current plan with example data?")) return;
  loadPlan({ fields: example, isExample: true });
  storePlan();
  window.location.hash = "example-banner";
});
function reset() {
  if (!window.confirm("Clear all FirstBloom inputs and checklist progress?")) return;
  loadPlan({});
  const saved = storePlan();
  $("action-status").textContent = saved ? "Project reset." : "Project reset for this session.";
  window.location.hash = "profile";
}
$("clear-example").addEventListener("click", reset);
$("reset").addEventListener("click", reset);
$("save").addEventListener("click", () => {
  $("action-status").textContent = storePlan() ? "Project saved in this browser." : "Unable to save. Browser storage is unavailable.";
});
$("csv").addEventListener("click", downloadCsv);
$("print").addEventListener("click", () => window.print());

function updateNavigation() {
  const hash = window.location.hash;
  document.querySelectorAll(".rail a").forEach(link => {
    if (link.hash === hash || (!hash && link.hash === "#profile")) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("hashchange", updateNavigation);
updateNavigation();

try {
  loadPlan(JSON.parse(localStorage.getItem(storageKey) || "{}") ?? {});
} catch {
  loadPlan({});
  $("storage").textContent = "Saved progress could not be loaded. New entries will start a new plan.";
}
