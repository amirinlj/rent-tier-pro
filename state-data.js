const nationalMedian = 1672;

const statePrefill = [
  {
    name: "Alabama",
    median: 1375,
    sentiment: "Stable Value Momentum",
    insight: "Infill yields around Birmingham and Huntsville stay steady after recent rehabs.",
    cities: ["Birmingham", "Montgomery", "Mobile"]
  },
  {
    name: "Alaska",
    median: 1650,
    sentiment: "Northern Resilience",
    insight: "Anchorage and Fairbanks rent stability mirrors steady public-sector hiring.",
    cities: ["Anchorage", "Fairbanks", "Juneau"]
  },
  {
    name: "Arizona",
    median: 1850,
    sentiment: "Sun Belt Pressure",
    insight: "Phoenix and Tucson continue to absorb remote-worker demand, keeping pressure on rents.",
    cities: ["Phoenix", "Tucson", "Scottsdale"]
  },
  {
    name: "Arkansas",
    median: 1250,
    sentiment: "Value-Add Bias",
    insight: "Little Rock and Fayetteville deliver steady occupancy with ripe upside.",
    cities: ["Little Rock", "Fayetteville", "Hot Springs"]
  },
  {
    name: "California",
    median: 2450,
    sentiment: "Premium Coastal Momentum",
    insight: "Coastal markets keep commanding premiums even as migration rebalances inland.",
    cities: ["Los Angeles", "San Francisco", "San Diego"]
  },
  {
    name: "Colorado",
    median: 2100,
    sentiment: "Mountain Momentum",
    insight: "Denver and Boulder continue to benefit from tech relocation and outdoor demand.",
    cities: ["Denver", "Boulder", "Colorado Springs"]
  },
  {
    name: "Connecticut",
    median: 2100,
    sentiment: "Coastal Stability",
    insight: "Shoreline markets and New Haven maintain steady demand from commuters.",
    cities: ["Hartford", "Stamford", "New Haven"]
  },
  {
    name: "Delaware",
    median: 1920,
    sentiment: "Delmarva Balance",
    insight: "Wilmington and Dover stay resilient with logistics and government renters.",
    cities: ["Wilmington", "Dover", "Rehoboth Beach"]
  },
  {
    name: "Florida",
    median: 2050,
    sentiment: "Sun Belt Growth",
    insight: "Miami, Tampa, and Orlando keep absorbing inbound demand despite seasonality.",
    cities: ["Miami", "Tampa", "Orlando"]
  },
  {
    name: "Georgia",
    median: 1700,
    sentiment: "Gateway Growth",
    insight: "Atlanta and Savannah stay anchored by logistics and film-sector expansions.",
    cities: ["Atlanta", "Savannah", "Augusta"]
  },
  {
    name: "Hawaii",
    median: 2500,
    sentiment: "Island Premium",
    insight: "Tourism and remote-friendly relocations keep Hawaiian rents high.",
    cities: ["Honolulu", "Hilo", "Kailua"]
  },
  {
    name: "Idaho",
    median: 1880,
    sentiment: "Exurban Momentum",
    insight: "Boise and Coeur d'Alene continue to stretch with newcomers priced out of other Western metros.",
    cities: ["Boise", "Coeur d'Alene", "Sun Valley"]
  },
  {
    name: "Illinois",
    median: 1650,
    sentiment: "Metro Resilience",
    insight: "Chicago's urban core and suburban nodes keep rents steady as employment rebounds.",
    cities: ["Chicago", "Springfield", "Naperville"]
  },
  {
    name: "Indiana",
    median: 1370,
    sentiment: "Industrial Resilience",
    insight: "Indianapolis and Fort Wayne benefit from durable manufacturing demand.",
    cities: ["Indianapolis", "Fort Wayne", "Bloomington"]
  },
  {
    name: "Iowa",
    median: 1475,
    sentiment: "Midwest Balance",
    insight: "Des Moines and Iowa City provide stable fundamentals for workforce assets.",
    cities: ["Des Moines", "Cedar Rapids", "Iowa City"]
  },
  {
    name: "Kansas",
    median: 1420,
    sentiment: "Heartland Balance",
    insight: "Wichita and Kansas City suburbs offer budget-friendly rent floors with solid occupancy.",
    cities: ["Wichita", "Topeka", "Overland Park"]
  },
  {
    name: "Kentucky",
    median: 1350,
    sentiment: "Riverfront Yield",
    insight: "Louisville and Lexington keep yield-focused investors busy with renovation plays.",
    cities: ["Louisville", "Lexington", "Bowling Green"]
  },
  {
    name: "Louisiana",
    median: 1365,
    sentiment: "Crescent City Bounce",
    insight: "New Orleans' cultural rebound and Baton Rouge's state work create mixed demand.",
    cities: ["New Orleans", "Baton Rouge", "Lafayette"]
  },
  {
    name: "Maine",
    median: 1650,
    sentiment: "Seasonal Strength",
    insight: "Portland and the coast balance year-round renters with seasonal tourists.",
    cities: ["Portland", "Augusta", "Bangor"]
  },
  {
    name: "Maryland",
    median: 2200,
    sentiment: "Government Anchored Growth",
    insight: "Annapolis-to-Silver Spring corridor stays supported by federal demand.",
    cities: ["Baltimore", "Annapolis", "Silver Spring"]
  },
  {
    name: "Massachusetts",
    median: 2300,
    sentiment: "Innovation Corridor Momentum",
    insight: "Boston, Cambridge, and Worcester keep tech and education renters engaged.",
    cities: ["Boston", "Cambridge", "Worcester"]
  },
  {
    name: "Michigan",
    median: 1550,
    sentiment: "Automotive Rebound",
    insight: "Detroit and Grand Rapids rebuild while Ann Arbor keeps premium demand.",
    cities: ["Detroit", "Grand Rapids", "Ann Arbor"]
  },
  {
    name: "Minnesota",
    median: 1750,
    sentiment: "Twin Cities Balance",
    insight: "Minneapolis-St. Paul ensemble keeps strong rent growth with corporate tenants.",
    cities: ["Minneapolis", "St. Paul", "Duluth"]
  },
  {
    name: "Mississippi",
    median: 1210,
    sentiment: "Yield Focus Value-Add",
    insight: "Jackson and Gulfport trade at attractive yields, drawing value-add capital.",
    cities: ["Jackson", "Gulfport", "Hattiesburg"]
  },
  {
    name: "Missouri",
    median: 1425,
    sentiment: "Gateway Normal",
    insight: "St. Louis and Kansas City deliver stable Midwest fundamentals.",
    cities: ["St. Louis", "Kansas City", "Springfield"]
  },
  {
    name: "Montana",
    median: 1720,
    sentiment: "Lifestyle Demand",
    insight: "Bozeman and Missoula stay strong as lifestyle buyers push rents higher.",
    cities: ["Billings", "Missoula", "Bozeman"]
  },
  {
    name: "Nebraska",
    median: 1450,
    sentiment: "Pioneer Stability",
    insight: "Omaha and Lincoln keep public and university tenants engaged.",
    cities: ["Omaha", "Lincoln", "Kearney"]
  },
  {
    name: "Nevada",
    median: 1800,
    sentiment: "Tourism Bounce",
    insight: "Las Vegas and Reno keep steady traffic even as new supply lands.",
    cities: ["Las Vegas", "Reno", "Henderson"]
  },
  {
    name: "New Hampshire",
    median: 1900,
    sentiment: "Granite Stability",
    insight: "Manchester and Nashua act as resilient New England anchors.",
    cities: ["Manchester", "Nashua", "Portsmouth"]
  },
  {
    name: "New Jersey",
    median: 2400,
    sentiment: "Tri-State Premium",
    insight: "Suburban hubs feed commuters to NYC, keeping premiums firm.",
    cities: ["Newark", "Jersey City", "Princeton"]
  },
  {
    name: "New Mexico",
    median: 1460,
    sentiment: "Desert Revival",
    insight: "Albuquerque and Santa Fe balance affordability with creative demand.",
    cities: ["Albuquerque", "Santa Fe", "Las Cruces"]
  },
  {
    name: "New York",
    median: 2100,
    sentiment: "Metro Premium Mix",
    insight: "Manhattan, Brooklyn, and the upstate corridor blend premium and value renters.",
    cities: ["New York City", "Buffalo", "Rochester"]
  },
  {
    name: "North Carolina",
    median: 1750,
    sentiment: "Research Triangle Balance",
    insight: "Charlotte and Raleigh anchor corporate users and innovation hires.",
    cities: ["Charlotte", "Raleigh", "Durham"]
  },
  {
    name: "North Dakota",
    median: 1325,
    sentiment: "Energy Reset",
    insight: "Fargo and Bismarck tweak supply after the energy pullback.",
    cities: ["Fargo", "Bismarck", "Minot"]
  },
  {
    name: "Ohio",
    median: 1400,
    sentiment: "Rust Belt Reset",
    insight: "Columbus and Cincinnati keep modernizing infill stock for renters.",
    cities: ["Columbus", "Cleveland", "Cincinnati"]
  },
  {
    name: "Oklahoma",
    median: 1300,
    sentiment: "Energy Rebalance",
    insight: "Oklahoma City and Tulsa ride energy shifts while keeping rent floors low.",
    cities: ["Oklahoma City", "Tulsa", "Norman"]
  },
  {
    name: "Oregon",
    median: 2150,
    sentiment: "Portland Rebound",
    insight: "Portland and Bend hold premium demand tied to tech and outdoors.",
    cities: ["Portland", "Eugene", "Bend"]
  },
  {
    name: "Pennsylvania",
    median: 1650,
    sentiment: "Central Corridor Stability",
    insight: "Philadelphia and Pittsburgh anchor long-term fundamentals with stable payrolls.",
    cities: ["Philadelphia", "Pittsburgh", "Harrisburg"]
  },
  {
    name: "Rhode Island",
    median: 1950,
    sentiment: "Harbor Resilience",
    insight: "Providence and Newport blend education renters with coastal premium demand.",
    cities: ["Providence", "Newport", "Warwick"]
  },
  {
    name: "South Carolina",
    median: 1690,
    sentiment: "Coastal-Inland Momentum",
    insight: "Charleston and Greenville keep attracting relocations for lifestyle and manufacturing.",
    cities: ["Charleston", "Columbia", "Greenville"]
  },
  {
    name: "South Dakota",
    median: 1355,
    sentiment: "Prairie Efficiency",
    insight: "Sioux Falls and Rapid City trade at conservative rent multiples with consistent occupancy.",
    cities: ["Sioux Falls", "Rapid City", "Pierre"]
  },
  {
    name: "Tennessee",
    median: 1600,
    sentiment: "Music City Heat",
    insight: "Nashville and Chattanooga keep rents rising as live music and tech demand persists.",
    cities: ["Nashville", "Memphis", "Knoxville"]
  },
  {
    name: "Texas",
    median: 1775,
    sentiment: "Sun Belt Corridor",
    insight: "Austin, Dallas, and Houston each lean into corporate relocations while balancing new supply.",
    cities: ["Austin", "Dallas", "Houston"]
  },
  {
    name: "Utah",
    median: 1980,
    sentiment: "Tech & Outdoors Growth",
    insight: "Salt Lake City and Provo keep attracting tech workers while outdoor lifestyles boost demand.",
    cities: ["Salt Lake City", "Provo", "St. George"]
  },
  {
    name: "Vermont",
    median: 1870,
    sentiment: "Seasonal Strength",
    insight: "Seasonal peaks lift northern Vermont rents despite tight supply.",
    cities: ["Burlington", "Montpelier", "Rutland"],
    manualTiers: true,
    tiers: {
      low: { label: "Low / Workforce", max: 1200, range: "<$1,200" },
      mid: { label: "Mid-Tier", min: 1200, max: 2000, range: "$1,200 - $2,000" },
      high: { label: "High / Luxury", min: 2000, range: ">$2,000" }
    }
  },
  {
    name: "Virginia",
    median: 1985,
    sentiment: "Hyper-Stable",
    insight: "A mix of government and tech demand keeps rents leveled.",
    cities: ["Richmond", "Norfolk", "Alexandria"],
    manualTiers: true,
    tiers: {
      low: { label: "Low / Workforce", max: 1350, range: "<$1,350" },
      mid: { label: "Mid-Tier", min: 1350, max: 2100, range: "$1,350 - $2,100" },
      high: { label: "High / Luxury", min: 2100, range: ">$2,100" }
    }
  },
  {
    name: "Washington",
    median: 2045,
    sentiment: "Renter Concessions",
    insight: "Concessions persist while tech demand rebalances north of Seattle.",
    cities: ["Seattle", "Spokane", "Tacoma"],
    manualTiers: true,
    tiers: {
      low: { label: "Low / Workforce", max: 1450, range: "<$1,450" },
      mid: { label: "Mid-Tier", min: 1450, max: 2250, range: "$1,450 - $2,250" },
      high: { label: "High / Luxury", min: 2250, range: ">$2,250" }
    }
  },
  {
    name: "West Virginia",
    median: 1280,
    sentiment: "High Yield / Value-Add",
    insight: "Legacy Appalachia assets trade above 8% cap rates with steady demand.",
    cities: ["Charleston", "Morgantown", "Wheeling"],
    manualTiers: true,
    tiers: {
      low: { label: "Low / Workforce", max: 900, range: "<$900" },
      mid: { label: "Mid-Tier", min: 900, max: 1350, range: "$900 - $1,350" },
      high: { label: "High / Luxury", min: 1350, range: ">$1,350" }
    }
  },
  {
    name: "Wisconsin",
    median: 1575,
    sentiment: "Renter-Friendly",
    insight: "Midwestern affordability is attracting institutional yield.",
    cities: ["Milwaukee", "Madison", "Green Bay"],
    manualTiers: true,
    tiers: {
      low: { label: "Low / Workforce", max: 1000, range: "<$1,000" },
      mid: { label: "Mid-Tier", min: 1000, max: 1700, range: "$1,000 - $1,700" },
      high: { label: "High / Luxury", min: 1700, range: ">$1,700" }
    }
  },
  {
    name: "Wyoming",
    median: 1485,
    sentiment: "Supply Shock",
    insight: "Outdoor and energy demand strain existing stock, lifting rents.",
    cities: ["Cheyenne", "Casper", "Jackson"],
    manualTiers: true,
    tiers: {
      low: { label: "Low / Workforce", max: 1100, range: "<$1,100" },
      mid: { label: "Mid-Tier", min: 1100, max: 1600, range: "$1,100 - $1,600" },
      high: { label: "High / Luxury", min: 1600, range: ">$1,600" }
    }
  }
];

const citySuffixes = {
  low: ["Legacy Core", "Workforce"],
  mid: ["Midtown", "Corridor"],
  high: ["Premium Corridor", "Skyline"]
};

const toLocaleWhole = (value) => value.toLocaleString("en-US", { maximumFractionDigits: 0 });

const createTiers = (median) => {
  const lowMax = Math.round(median * 0.65);
  const midMax = Math.round(median * 1.2);
  return {
    low: { label: "Low / Workforce", max: lowMax, range: `<$${toLocaleWhole(lowMax)}` },
    mid: {
      label: "Mid-Tier",
      min: lowMax,
      max: midMax,
      range: `$${toLocaleWhole(lowMax)} - $${toLocaleWhole(midMax)}`
    },
    high: { label: "High / Luxury", min: midMax, range: `>$${toLocaleWhole(midMax)}` }
  };
};

const stateData = {};
statePrefill.forEach((entry) => {
  const [lowCity, midCity, highCity] = entry.cities;
  const builtCities = {
    low: [`${lowCity} - ${citySuffixes.low[0]}`, `${entry.name} - ${citySuffixes.low[1]}`],
    mid: [`${midCity} - ${citySuffixes.mid[0]}`, `${entry.name} - ${citySuffixes.mid[1]}`],
    high: [`${highCity} - ${citySuffixes.high[0]}`, `${entry.name} - ${citySuffixes.high[1]}`]
  };
  stateData[entry.name] = {
    ...entry,
    cities: builtCities,
    tiers: entry.manualTiers ? entry.tiers : createTiers(entry.median)
  };
});

const positiveKeywords = /(friendly|stable|strength|steady|momentum|growth|premium|balanced|resilience|resilient|rebound)/;
const alertKeywords = /(shock|shortage|concessions|value-add|tight|pressure|risk|volatile|decline|stress)/;

const tierKeys = ["low", "mid", "high"];

const stateSelect = document.getElementById("stateSelect");
const stateTitle = document.getElementById("stateTitle");
const stateInsight = document.getElementById("stateInsight");
const stateSentiment = document.getElementById("stateSentiment");
const metricMedian = document.getElementById("metricMedian");
const metricGap = document.getElementById("metricGap");
const metricTierFocus = document.getElementById("metricTierFocus");
const rentInput = document.getElementById("rentInput");
const tierLabel = document.getElementById("tierLabel");
const tierVerdict = document.getElementById("tierVerdict");
const underwriteRentInput = document.getElementById("underwriteRent");
const underwriteRange = document.getElementById("underwriteRange");
const underwriteFloor = document.getElementById("underwriteFloor");
const underwriteRangeHint = document.getElementById("underwriteRangeHint");
const underwriteTierInfo = document.getElementById("underwriteTierInfo");
const underwriteSignal = document.getElementById("underwriteSignal");
const underwriteTierLabel = document.getElementById("underwriteTierLabel");
const underwriteTierVerdict = document.getElementById("underwriteTierVerdict");
const tableBody = document.getElementById("targetCities");
const stateBar = document.getElementById("stateBarFill");
const nationalBar = document.getElementById("nationalBarFill");
const benchmarkStateValue = document.getElementById("benchmarkStateValue");
const benchmarkGap = document.getElementById("benchmarkGap");
const badgesContainer = document.getElementById("stateBadges");
const stateFilter = document.getElementById("stateFilter");
const mapPoints = document.querySelectorAll(".map-point");
const scenarioChips = document.querySelectorAll(".scenario-chip");
const navLinks = document.querySelectorAll(".nav-link[data-view]");
const viewSections = document.querySelectorAll(".view-section");
const toggleButtons = document.querySelectorAll(".toggle-button");
const keyMarketButtons = document.getElementById("keyMarketButtons");
const keyMarkets = [
  "Wisconsin",
  "Washington",
  "Virginia",
  "West Virginia",
  "Vermont",
  "Wyoming"
];

const stateNames = Object.keys(stateData).sort((a, b) => a.localeCompare(b));

function formatCurrency(value) {
  return `$${value.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

function formatPercent(value) {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(1)}%`;
}

function sentimentClass(sentiment) {
  const lower = sentiment.toLowerCase();
  if (positiveKeywords.test(lower)) return "positive";
  if (alertKeywords.test(lower)) return "alert";
  return "neutral";
}

function buildBadges() {
  badgesContainer.innerHTML = "";
  stateNames.forEach((stateName) => {
    const data = stateData[stateName];
    const badge = document.createElement("button");
    badge.type = "button";
    badge.className = `state-badge ${sentimentClass(data.sentiment)}`;
    badge.dataset.state = stateName;
    badge.innerHTML = `<strong>${stateName}</strong><span>${data.sentiment}</span>`;
    badge.addEventListener("click", () => updateState(stateName));
    badgesContainer.appendChild(badge);
  });
}

function buildKeyMarketButtons() {
  if (!keyMarketButtons) return;
  keyMarketButtons.innerHTML = "";
  keyMarkets.forEach((stateName) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "key-market-button";
    button.dataset.state = stateName;
    button.textContent = stateName;
    button.addEventListener("click", () => updateState(stateName));
    keyMarketButtons.appendChild(button);
  });
}

function filterBadges(query) {
  badgesContainer.querySelectorAll(".state-badge").forEach((badge) => {
    const matches = badge.dataset.state.toLowerCase().includes(query);
    badge.style.display = matches ? "inline-flex" : "none";
  });
}

function renderCities(stateName) {
  const state = stateData[stateName];
  tableBody.innerHTML = tierKeys
    .map((tierKey) => {
      const tier = state.tiers[tierKey];
      const cities = state.cities[tierKey].join(", ");
      return `
            <tr>
              <td>${tier.label}</td>
              <td>${tier.range}</td>
              <td>${cities}</td>
            </tr>
          `;
    })
    .join("");
}

function updateBenchmark(stateName) {
  const state = stateData[stateName];
  const maxValue = Math.max(state.median, nationalMedian) * 1.2;
  const stateWidth = Math.min(100, (state.median / maxValue) * 100);
  const nationalWidth = Math.min(100, (nationalMedian / maxValue) * 100);
  stateBar.style.width = `${stateWidth}%`;
  nationalBar.style.width = `${nationalWidth}%`;
  benchmarkStateValue.textContent = formatCurrency(state.median);
  const delta = (state.median - nationalMedian) / nationalMedian;
  const direction = delta >= 0 ? "above" : "below";
  benchmarkGap.textContent = `${stateName} sits ${formatPercent(delta * 100)} ${direction} the national median.`;
}

function updateUnderwritingInputs(stateName) {
  if (!underwriteRentInput || !underwriteRange) return;
  const state = stateData[stateName];
  const lowMax = state.tiers.low.max;
  const highMin = state.tiers.high.min;
  const minValue = Math.max(0, Math.round(lowMax * 0.6));
  const maxValue = Math.round(highMin * 1.4);
  underwriteRange.min = minValue;
  underwriteRange.max = maxValue;
  underwriteRange.value = state.median;
  underwriteRentInput.value = state.median;
  if (underwriteFloor) {
    underwriteFloor.textContent = `Mid-tier floor ${formatCurrency(state.tiers.mid.min)}`;
  }
  if (underwriteRangeHint) {
    underwriteRangeHint.textContent = `Slider range ${formatCurrency(minValue)} – ${formatCurrency(maxValue)} to stress the assumption.`;
  }
  updateUnderwritingIndicators(state.median, stateName);
}

function updateUnderwritingIndicators(value, stateName) {
  if (!underwriteTierInfo || !underwriteSignal) return;
  const state = stateData[stateName];
  const gapPercent = ((value - state.median) / state.median) * 100;
  underwriteTierInfo.textContent = `${formatPercent(gapPercent)} vs ${stateName} median`;
  const midTier = state.tiers.mid;
  let signal = "Scenario: steady, mid-tier focus";
  if (value <= midTier.min) {
    signal = "Scenario: value-add runway (below Mid-Tier floor)";
  } else if (value <= midTier.max) {
    signal = "Scenario: aligned execution (Mid-Tier range)";
  } else {
    signal = "Scenario: premium stretch, monitor concessions";
  }
  underwriteSignal.textContent = signal;
}

function handleUnderwritingInput(rawValue, stateName) {
  const numericValue = Number(rawValue) || stateData[stateName].median;
  if (underwriteRentInput) underwriteRentInput.value = numericValue;
  if (underwriteRange) underwriteRange.value = numericValue;
  updateUnderwritingIndicators(numericValue, stateName);
  updateTierLabelAndVerdict(numericValue, stateName);
}

function highlightMapPoint(stateName) {
  if (!mapPoints) return;
  mapPoints.forEach((point) => {
    point.classList.toggle("active", point.dataset.state === stateName);
  });
}

function updateTierLabelAndVerdict(value, stateName) {
  const state = stateData[stateName];
  const numValue = Number(value);
  const midTier = state.tiers.mid;
  let label = state.tiers.low.label;

  if (numValue > state.tiers.low.max && numValue <= midTier.max) {
    label = midTier.label;
  } else if (numValue > midTier.max) {
    label = state.tiers.high.label;
  }

  tierLabel.textContent = label;
  if (underwriteTierLabel) underwriteTierLabel.textContent = label;

  if (numValue <= midTier.min) {
    const percent = ((midTier.min - numValue) / midTier.min) * 100;
    tierVerdict.textContent = `This property is priced ${percent.toFixed(1)}% below the Mid-Tier floor, suggesting a value-add opportunity.`;
    if (underwriteTierVerdict) underwriteTierVerdict.textContent = tierVerdict.textContent;
  } else if (numValue <= midTier.max) {
    tierVerdict.textContent = `Aligned with the Mid-Tier range, matching the stable thesis for ${stateName}.`;
    if (underwriteTierVerdict) underwriteTierVerdict.textContent = tierVerdict.textContent;
  } else {
    const percent = ((numValue - state.tiers.high.min) / state.tiers.high.min) * 100;
    tierVerdict.textContent = `Trading ${percent.toFixed(1)}% above the High/Luxury threshold, signaling premium positioning.`;
    if (underwriteTierVerdict) underwriteTierVerdict.textContent = tierVerdict.textContent;
  }
}

function updateCards(stateName) {
  const state = stateData[stateName];
  stateTitle.textContent = stateName;
  stateInsight.textContent = state.insight;
  stateSentiment.textContent = state.sentiment;
  metricMedian.textContent = formatCurrency(state.median);
  metricTierFocus.textContent = `Mid-tier floor ${formatCurrency(state.tiers.mid.min)}`;
  const gapPercent = ((state.median - nationalMedian) / nationalMedian) * 100;
  metricGap.textContent = formatPercent(gapPercent);
  rentInput.value = state.median;
  renderCities(stateName);
  updateBenchmark(stateName);
  updateUnderwritingInputs(stateName);
  highlightMapPoint(stateName);
  updateTierLabelAndVerdict(state.median, stateName);
}

function highlightBadges(activeState) {
  badgesContainer.querySelectorAll(".state-badge").forEach((node) => {
    node.classList.toggle("active", node.dataset.state === activeState);
  });
}

function highlightKeyMarketButtons(activeState) {
  if (!keyMarketButtons) return;
  keyMarketButtons.querySelectorAll(".key-market-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.state === activeState);
  });
}

function switchView(targetId) {
  viewSections.forEach((section) => {
    section.classList.toggle("active", section.id === targetId);
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.view === targetId);
  });
}

function initNavigationControls() {
  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetView = link.dataset.view;
      if (targetView) {
        switchView(targetView);
      }
    });
  });
}

function initToggleButtons() {
  toggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const isActive = button.classList.toggle("active");
      button.textContent = isActive ? "Enabled" : "Disabled";
    });
  });
}

function initScenarioChips() {
  if (!scenarioChips || !scenarioChips.length) return;
  scenarioChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      scenarioChips.forEach((entry) => entry.classList.remove("active"));
      chip.classList.add("active");
    });
  });
}

function updateState(stateName) {
  stateSelect.value = stateName;
  updateCards(stateName);
  highlightBadges(stateName);
  highlightKeyMarketButtons(stateName);
}

stateSelect.innerHTML = stateNames
  .map((stateName) => `<option value="${stateName}">${stateName}</option>`)
  .join("");

rentInput.addEventListener("input", (event) => {
  const activeState = stateSelect.value;
  const value = event.target.value || stateData[activeState].median;
  updateTierLabelAndVerdict(value, activeState);
});

if (underwriteRentInput) {
  underwriteRentInput.addEventListener("input", (event) => {
    const activeState = stateSelect.value;
    handleUnderwritingInput(event.target.value, activeState);
  });
}

if (underwriteRange) {
  underwriteRange.addEventListener("input", (event) => {
    const activeState = stateSelect.value;
    handleUnderwritingInput(event.target.value, activeState);
  });
}

stateSelect.addEventListener("change", (event) => {
  updateState(event.target.value);
});

stateFilter.addEventListener("input", (event) => {
  filterBadges(event.target.value.trim().toLowerCase());
});

document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  buildBadges();
  buildKeyMarketButtons();
  filterBadges(stateFilter.value.trim().toLowerCase());
  updateState("Wisconsin");
  initNavigationControls();
  initToggleButtons();
  initScenarioChips();
});
