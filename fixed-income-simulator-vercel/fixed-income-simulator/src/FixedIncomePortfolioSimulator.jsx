import React, { useMemo, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  Area,
} from "recharts";

const TOTAL_TO_INVEST = 100000;
const FGC_LIMIT_PER_ISSUER = 250000;
const YEARS = [2026, 2027, 2028, 2029];

const COLORS = {
  green: "#183620",
  yellow: "#EEC60B",
  lightGreen: "#EEF5EF",
  paleYellow: "#FFF8D8",
  gray: "#64748B",
};

const defaultMacro = {
  cdi: { 2026: 10.5, 2027: 9.5, 2028: 9.0, 2029: 8.5 },
  ipca: { 2026: 4.5, 2027: 4.0, 2028: 3.8, 2029: 3.6 },
};

const assets = [
  {
    id: "tesouro-fixed-rate-2027",
    name: "Tesouro Fixed Rate 2027",
    issuer: "Brazilian Federal Government",
    classType: "Government Bond",
    strategy: "Fixed Rate",
    maturity: "01/01/2027",
    maturityYear: 2027,
    rateLabel: "11.10% per year",
    rateType: "fixed",
    fixedRate: 11.1,
    semiannualCoupon: false,
    risk: "Low",
    description:
      "Government bond with a fixed rate agreed at the beginning. Useful for investors who want to know the yearly return in advance.",
  },
  {
    id: "tesouro-fixed-rate-2031-coupon",
    name: "Tesouro Fixed Rate 2031 with Semiannual Coupons",
    issuer: "Brazilian Federal Government",
    classType: "Government Bond",
    strategy: "Fixed Rate",
    maturity: "01/01/2031",
    maturityYear: 2031,
    rateLabel: "11.45% per year",
    rateType: "fixed",
    fixedRate: 11.45,
    semiannualCoupon: true,
    risk: "Low",
    description:
      "Government bond that pays part of the interest every six months. Suitable for investors who want periodic cash flow.",
  },
  {
    id: "tesouro-selic-2029",
    name: "Tesouro Selic 2029",
    issuer: "Brazilian Federal Government",
    classType: "Government Bond",
    strategy: "Floating Rate",
    maturity: "01/03/2029",
    maturityYear: 2029,
    rateLabel: "CDI + 0.10% per year",
    rateType: "cdiPlus",
    spread: 0.1,
    semiannualCoupon: false,
    risk: "Low",
    description:
      "Government bond that follows interest rates in the economy. Usually chosen for more conservative goals.",
  },
  {
    id: "tesouro-ipca-2029",
    name: "Tesouro IPCA+ 2029",
    issuer: "Brazilian Federal Government",
    classType: "Government Bond",
    strategy: "Inflation / Hybrid",
    maturity: "15/05/2029",
    maturityYear: 2029,
    rateLabel: "IPCA + 5.60% per year",
    rateType: "ipcaPlus",
    spread: 5.6,
    semiannualCoupon: false,
    risk: "Low",
    description:
      "Bond designed to protect purchasing power against inflation while paying an additional fixed spread.",
  },
  {
    id: "tesouro-ipca-2035-coupon",
    name: "Tesouro IPCA+ 2035 with Semiannual Coupons",
    issuer: "Brazilian Federal Government",
    classType: "Government Bond",
    strategy: "Inflation / Hybrid",
    maturity: "15/05/2035",
    maturityYear: 2035,
    rateLabel: "IPCA + 5.85% per year",
    rateType: "ipcaPlus",
    spread: 5.85,
    semiannualCoupon: true,
    risk: "Low",
    description:
      "Longer-term bond with inflation protection and semiannual coupon payments.",
  },
  {
    id: "cdb-bank-atlas-2028",
    name: "CDB Bank Atlas 2028",
    issuer: "Bank Atlas",
    classType: "Bank",
    strategy: "Floating Rate",
    maturity: "20/08/2028",
    maturityYear: 2028,
    rateLabel: "112% of CDI",
    rateType: "cdiPercent",
    cdiPercent: 112,
    semiannualCoupon: false,
    risk: "Medium",
    description:
      "Fictional bank focused on lending to small businesses. Returns move together with CDI interest rates.",
  },
  {
    id: "cdb-bank-solaris-2030",
    name: "CDB Bank Solaris 2030",
    issuer: "Bank Solaris",
    classType: "Bank",
    strategy: "Fixed Rate",
    maturity: "10/02/2030",
    maturityYear: 2030,
    rateLabel: "12.40% per year",
    rateType: "fixed",
    fixedRate: 12.4,
    semiannualCoupon: false,
    risk: "Medium",
    description:
      "Fictional bank connected to the solar energy industry. Pays a fixed rate defined at the time of investment.",
  },
  {
    id: "cdb-bank-nova-ipca-2032-coupon",
    name: "CDB Bank Nova IPCA+ 2032 with Semiannual Coupons",
    issuer: "Bank Nova",
    classType: "Bank",
    strategy: "Inflation / Hybrid",
    maturity: "18/09/2032",
    maturityYear: 2032,
    rateLabel: "IPCA + 6.20% per year",
    rateType: "ipcaPlus",
    spread: 6.2,
    semiannualCoupon: true,
    risk: "Medium",
    description:
      "Fictional digital bank focused on financial technology. Offers inflation protection and semiannual coupon payments.",
  },
  {
    id: "lci-bank-verde-2027",
    name: "LCI Bank Verde 2027",
    issuer: "Bank Verde",
    classType: "Bank",
    strategy: "Floating Rate",
    maturity: "30/11/2027",
    maturityYear: 2027,
    rateLabel: "94% of CDI",
    rateType: "cdiPercent",
    cdiPercent: 94,
    semiannualCoupon: false,
    risk: "Medium",
    description:
      "Fictional bank that finances sustainable real estate projects. Returns follow a percentage of CDI.",
  },
  {
    id: "debenture-via-aurora-2031-coupon",
    name: "Debênture Via Aurora 2031 with Semiannual Coupons",
    issuer: "Via Aurora Energy",
    classType: "Company",
    strategy: "Inflation / Hybrid",
    maturity: "15/06/2031",
    maturityYear: 2031,
    rateLabel: "IPCA + 7.10% per year",
    rateType: "ipcaPlus",
    spread: 7.1,
    semiannualCoupon: true,
    risk: "High",
    description:
      "Fictional renewable energy company. Since it is corporate credit, it may pay higher returns but also carries higher risk.",
  },
  {
    id: "debenture-nexo-2030",
    name: "Debênture Nexo Sanitation 2030",
    issuer: "Nexo Sanitation",
    classType: "Company",
    strategy: "Fixed Rate",
    maturity: "05/12/2030",
    maturityYear: 2030,
    rateLabel: "13.20% per year",
    rateType: "fixed",
    fixedRate: 13.2,
    semiannualCoupon: false,
    risk: "High",
    description:
      "Fictional water and sanitation company. Pays a higher fixed rate because corporate credit is riskier than government bonds.",
  },
  {
    id: "cri-morada-2029",
    name: "CRI Morada Prime 2029",
    issuer: "Morada Prime",
    classType: "Company",
    strategy: "Floating Rate",
    maturity: "22/04/2029",
    maturityYear: 2029,
    rateLabel: "CDI + 2.00% per year",
    rateType: "cdiPlus",
    spread: 2,
    semiannualCoupon: false,
    risk: "High",
    description:
      "Fictional real estate company. Returns follow CDI plus an extra spread for taking additional risk.",
  },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "BRL",
});

const percent = new Intl.NumberFormat("en-US", {
  style: "percent",
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

const chartColors = [COLORS.green, COLORS.yellow, "#6EA36F", "#D9B507", "#8BAF8D", "#BFA008"];

function Card({ children, className = "", style = {} }) {
  return (
    <div className={`rounded-3xl border bg-white shadow-sm ${className}`} style={style}>
      {children}
    </div>
  );
}

function CardContent({ children, className = "" }) {
  return <div className={className}>{children}</div>;
}

function Button({ children, onClick, className = "", style = {} }) {
  return (
    <button onClick={onClick} className={`px-4 py-2 font-semibold transition hover:opacity-90 ${className}`} style={style}>
      {children}
    </button>
  );
}

function decimal(value) {
  return Number(value || 0) / 100;
}

function getYearRate(asset, macro, year) {
  const cdi = Number(macro.cdi[year] || 0);
  const ipca = Number(macro.ipca[year] || 0);

  if (asset.rateType === "fixed") return decimal(asset.fixedRate);
  if (asset.rateType === "cdiPercent") return decimal(cdi * (asset.cdiPercent / 100));
  if (asset.rateType === "cdiPlus") return decimal(cdi + asset.spread);
  if (asset.rateType === "ipcaPlus") return (1 + decimal(ipca)) * (1 + decimal(asset.spread)) - 1;
  return 0;
}

function calculateAssetValueUntilYear(amount, asset, macro, targetYear) {
  let value = amount;
  YEARS.forEach((year) => {
    if (year <= targetYear && year <= asset.maturityYear) {
      value *= 1 + getYearRate(asset, macro, year);
    }
  });
  return value;
}

function calculateBenchmarkValue(amount, macro, targetYear, type) {
  let value = amount;
  YEARS.forEach((year) => {
    if (year <= targetYear) {
      const rate = type === "cdi" ? decimal(macro.cdi[year]) : decimal(macro.ipca[year]);
      value *= 1 + rate;
    }
  });
  return value;
}

function groupBy(items, key) {
  return items.reduce((acc, item) => {
    const label = item[key];
    acc[label] = (acc[label] || 0) + item.amount;
    return acc;
  }, {});
}

function toChartData(grouped) {
  return Object.entries(grouped).map(([name, value]) => ({ name, value }));
}

function getApproxDuration(asset) {
  const yearsToMaturity = Math.max(asset.maturityYear - 2026 + 0.5, 0.5);
  return asset.semiannualCoupon ? yearsToMaturity * 0.85 : yearsToMaturity;
}

function getFgcCoverage(selectedAssets) {
  const bankTotalsByIssuer = selectedAssets
    .filter((asset) => asset.classType === "Bank")
    .reduce((acc, asset) => {
      acc[asset.issuer] = (acc[asset.issuer] || 0) + asset.amount;
      return acc;
    }, {});

  return Object.values(bankTotalsByIssuer).reduce((sum, value) => {
    return sum + Math.min(value, FGC_LIMIT_PER_ISSUER);
  }, 0);
}

function LegendKey({ data }) {
  if (!data.length) return <p className="mt-3 text-xs text-slate-500">Select assets to see the legend.</p>;

  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="mt-3 grid gap-2 text-xs">
      {data.map((item, index) => (
        <div
          key={item.name}
          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2"
          style={{ backgroundColor: index % 2 === 0 ? COLORS.lightGreen : COLORS.paleYellow }}
        >
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
            <span className="font-medium" style={{ color: COLORS.green }}>{item.name}</span>
          </div>
          <span className="text-right text-slate-600">
            {currency.format(item.value)}
            <br />
            <span className="text-[11px]">{percent.format(total > 0 ? item.value / total : 0)}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-2xl border bg-white p-3 text-xs shadow-lg" style={{ borderColor: COLORS.green }}>
      <p className="mb-2 font-bold" style={{ color: COLORS.green }}>{label}</p>
      {payload.map((item) => (
        <div key={item.name} className="flex items-center justify-between gap-6 py-1">
          <span>{item.name}</span>
          <strong>{currency.format(item.value)}</strong>
        </div>
      ))}
    </div>
  );
}

export default function FixedIncomePortfolioSimulator() {
  const [allocations, setAllocations] = useState({});
  const [macro, setMacro] = useState(defaultMacro);

  const selectedAssets = useMemo(() => {
    return assets
      .map((asset) => {
        const amount = Number(allocations[asset.id] || 0);
        const futureValue = calculateAssetValueUntilYear(amount, asset, macro, 2029);
        return { ...asset, amount, futureValue };
      })
      .filter((asset) => asset.amount > 0);
  }, [allocations, macro]);

  const invested = selectedAssets.reduce((sum, asset) => sum + asset.amount, 0);
  const remaining = TOTAL_TO_INVEST - invested;
  const projectedValue = selectedAssets.reduce((sum, asset) => sum + asset.futureValue, 0);
  const projectedGain = projectedValue - invested;
  const fgcCoveredValue = getFgcCoverage(selectedAssets);
  const fgcCoveragePercent = invested > 0 ? fgcCoveredValue / invested : 0;
  const averageDuration = invested > 0
    ? selectedAssets.reduce((sum, asset) => sum + getApproxDuration(asset) * (asset.amount / invested), 0)
    : 0;

  const strategyData = toChartData(groupBy(selectedAssets, "strategy"));
  const classData = toChartData(groupBy(selectedAssets, "classType"));

  const lineData = [
    {
      year: "Today",
      portfolio: invested,
      cdi: invested,
      inflation: invested,
    },
    ...YEARS.map((year) => {
      const portfolioValue = selectedAssets.reduce((sum, asset) => {
        return sum + calculateAssetValueUntilYear(asset.amount, asset, macro, year);
      }, 0);

      return {
        year: String(year),
        portfolio: Math.round(portfolioValue),
        cdi: Math.round(calculateBenchmarkValue(invested, macro, year, "cdi")),
        inflation: Math.round(calculateBenchmarkValue(invested, macro, year, "ipca")),
      };
    }),
  ];

  function updateAllocation(assetId, value) {
    const numericValue = Math.max(0, Number(value || 0));
    setAllocations((current) => ({ ...current, [assetId]: numericValue }));
  }

  function updateMacro(type, year, value) {
    setMacro((current) => ({
      ...current,
      [type]: {
        ...current[type],
        [year]: value,
      },
    }));
  }

  function addAmount(assetId, amountToAdd) {
    setAllocations((current) => {
      const currentValue = Number(current[assetId] || 0);
      const newValue = Math.max(0, currentValue + amountToAdd);
      return { ...current, [assetId]: newValue };
    });
  }

  function resetPortfolio() {
    setAllocations({});
  }

  return (
    <div className="min-h-screen bg-white p-6 text-slate-900">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="rounded-3xl p-8 text-white shadow-sm" style={{ backgroundColor: COLORS.green }}>
          <p className="text-sm uppercase tracking-[0.25em]" style={{ color: COLORS.yellow }}>Financial Education Activity</p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <h1 className="text-4xl font-bold">Build your fixed income portfolio</h1>
            <div className="max-w-sm rounded-2xl px-4 py-3 text-xs leading-relaxed text-white" style={{ backgroundColor: "rgba(238, 198, 11, 0.16)", border: `1px solid ${COLORS.yellow}` }}>
              Educational simulation. Assets, banks and companies are fictional. This is not investment advice.
            </div>
          </div>
          <p className="mt-3 max-w-3xl text-base text-white/80">
            You have R$100,000.00 to invest. Choose assets with different strategies, maturities and issuers. Then test different CDI and inflation scenarios.
          </p>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1fr_1fr_1fr]">
          <Card style={{ borderColor: COLORS.paleYellow }}>
            <CardContent className="p-5">
              <p className="text-sm text-slate-500">Available amount</p>
              <p className="mt-1 text-2xl font-bold" style={{ color: COLORS.green }}>{currency.format(TOTAL_TO_INVEST)}</p>
            </CardContent>
          </Card>
          <Card style={{ borderColor: COLORS.paleYellow }}>
            <CardContent className="p-5">
              <p className="text-sm text-slate-500">Amount invested</p>
              <p className="mt-1 text-2xl font-bold" style={{ color: COLORS.green }}>{currency.format(invested)}</p>
            </CardContent>
          </Card>
          <Card style={{ borderColor: COLORS.paleYellow }}>
            <CardContent className="p-5">
              <p className="text-sm text-slate-500">Remaining balance</p>
              <p className="mt-1 text-2xl font-bold" style={{ color: remaining < 0 ? "#DC2626" : COLORS.green }}>{currency.format(remaining)}</p>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-1" style={{ borderColor: COLORS.paleYellow }}>
            <CardContent className="p-5">
              <p className="text-sm text-slate-500">Projected amount in 2029</p>
              <p className="mt-1 text-2xl font-bold" style={{ color: COLORS.green }}>{currency.format(projectedValue)}</p>
              <p className="mt-2 text-xs text-slate-500">Projection uses the scenarios entered on the side.</p>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2" style={{ borderColor: COLORS.paleYellow }}>
            <CardContent className="p-5">
              <h2 className="text-lg font-bold" style={{ color: COLORS.green }}>CDI and inflation scenarios</h2>
              <p className="mt-1 text-xs text-slate-500">Enter yearly projections in % per year. These values affect floating rate assets, inflation-linked assets and the comparison chart.</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl p-4" style={{ backgroundColor: COLORS.lightGreen }}>
                  <p className="mb-3 text-sm font-bold" style={{ color: COLORS.green }}>Projected CDI</p>
                  <div className="grid grid-cols-4 gap-2">
                    {YEARS.map((year) => (
                      <label key={`cdi-${year}`} className="text-xs text-slate-600">
                        {year}
                        <input
                          type="number"
                          step="0.1"
                          value={macro.cdi[year]}
                          onChange={(event) => updateMacro("cdi", year, event.target.value)}
                          className="mt-1 w-full rounded-xl border px-2 py-2 text-center text-sm font-semibold outline-none"
                          style={{ borderColor: COLORS.green }}
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl p-4" style={{ backgroundColor: COLORS.paleYellow }}>
                  <p className="mb-3 text-sm font-bold" style={{ color: COLORS.green }}>Projected IPCA</p>
                  <div className="grid grid-cols-4 gap-2">
                    {YEARS.map((year) => (
                      <label key={`ipca-${year}`} className="text-xs text-slate-600">
                        {year}
                        <input
                          type="number"
                          step="0.1"
                          value={macro.ipca[year]}
                          onChange={(event) => updateMacro("ipca", year, event.target.value)}
                          className="mt-1 w-full rounded-xl border px-2 py-2 text-center text-sm font-semibold outline-none"
                          style={{ borderColor: COLORS.yellow }}
                        />
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {remaining < 0 && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            Warning: the portfolio exceeded R$100,000.00. Reduce an allocation to stay within the budget.
          </div>
        )}

        <main className="space-y-6">
          <section className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold" style={{ color: COLORS.green }}>Available assets</h2>
              <Button onClick={resetPortfolio} className="rounded-2xl text-white" style={{ backgroundColor: COLORS.green }}>Reset portfolio</Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {assets.map((asset) => (
                <Card key={asset.id} className="transition hover:-translate-y-1 hover:shadow-md" style={{ borderColor: COLORS.paleYellow }}>
                  <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ backgroundColor: COLORS.green }}>{asset.strategy}</span>
                        <span className="rounded-full px-3 py-1 text-xs font-semibold" style={{ backgroundColor: COLORS.paleYellow, color: COLORS.green }}>{asset.classType}</span>
                      </div>
                      <h3 className="mt-3 text-base font-bold leading-tight" style={{ color: COLORS.green }}>{asset.name}</h3>
                      <p className="mt-2 min-h-[60px] text-xs leading-relaxed text-slate-600">{asset.description}</p>
                      {asset.classType === "Bank" && (
                        <p className="mt-3 rounded-2xl px-3 py-2 text-xs font-semibold" style={{ backgroundColor: COLORS.lightGreen, color: COLORS.green }}>
                          Simulation note: this asset counts toward FGC coverage calculations.
                        </p>
                      )}
                      <div className="mt-3 space-y-1 text-sm text-slate-600">
                        <p><strong>Issuer:</strong> {asset.issuer}</p>
                        <p><strong>Yield:</strong> {asset.rateLabel}</p>
                        <p><strong>Maturity:</strong> {asset.maturity}</p>
                        <p><strong>Risk:</strong> {asset.risk}</p>
                      </div>
                      {asset.semiannualCoupon && (
                        <p className="mt-3 rounded-2xl px-3 py-2 text-xs font-semibold" style={{ backgroundColor: COLORS.paleYellow, color: COLORS.green }}>Pays semiannual coupons</p>
                      )}
                    </div>

                    <div className="space-y-3 border-t pt-4" style={{ borderColor: COLORS.paleYellow }}>
                      <label className="text-sm font-medium text-slate-600">Selected amount</label>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={allocations[asset.id] || ""}
                        onChange={(event) => updateAllocation(asset.id, event.target.value)}
                        placeholder="R$"
                        className="w-full rounded-2xl border px-4 py-2 text-right text-sm outline-none"
                        style={{ borderColor: COLORS.green }}
                      />
                      <div className="grid grid-cols-3 gap-2">
                        {[5000, 10000, 20000].map((amount) => (
                          <button
                            key={amount}
                            onClick={() => addAmount(asset.id, amount)}
                            className="rounded-xl px-2 py-2 text-xs font-semibold transition hover:opacity-80"
                            style={{ backgroundColor: COLORS.lightGreen, color: COLORS.green }}
                          >
                            +{amount / 1000}k
                          </button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <Card style={{ borderColor: COLORS.paleYellow }}>
                <CardContent className="p-5">
                  <h2 className="text-xl font-bold" style={{ color: COLORS.green }}>Portfolio summary</h2>
                  <div className="mt-4 space-y-3 text-sm">
                    <div className="flex justify-between"><span>Invested</span><strong>{currency.format(invested)}</strong></div>
                    <div className="flex justify-between"><span>Projected gain until 2029</span><strong>{currency.format(projectedGain)}</strong></div>
                    <div className="flex justify-between"><span>Projected return</span><strong>{invested > 0 ? percent.format(projectedGain / invested) : "0.0%"}</strong></div>
                    <div className="flex justify-between"><span>Protected by FGC</span><strong>{currency.format(fgcCoveredValue)}</strong></div>
                    <div className="flex justify-between"><span>% of portfolio covered by FGC</span><strong>{percent.format(fgcCoveragePercent)}</strong></div>
                  </div>
                  <p className="mt-4 rounded-2xl p-3 text-xs text-slate-600" style={{ backgroundColor: COLORS.lightGreen }}>
                    Simplified educational projection. Fixed rate assets use the fixed rate shown on the card. Floating rate assets use the CDI entered above. IPCA+ assets use projected inflation plus the fixed spread shown on the card. Does not consider taxes, fees, mark-to-market pricing, coupon reinvestment or changes after 2029.
                  </p>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
                <Card style={{ borderColor: COLORS.paleYellow }}>
                  <CardContent className="p-5">
                    <h3 className="text-lg font-bold" style={{ color: COLORS.green }}>Allocation by strategy</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={strategyData} dataKey="value" nameKey="name" outerRadius={85} label>
                            {strategyData.map((entry, index) => <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />)}
                          </Pie>
                          <Tooltip formatter={(value) => currency.format(value)} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <LegendKey data={strategyData} />
                  </CardContent>
                </Card>

                <Card style={{ borderColor: COLORS.paleYellow }}>
                  <CardContent className="p-5">
                    <h3 className="text-lg font-bold" style={{ color: COLORS.green }}>Allocation by asset class</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={classData} dataKey="value" nameKey="name" outerRadius={85} label>
                            {classData.map((entry, index) => <Cell key={entry.name} fill={chartColors[index % chartColors.length]} />)}
                          </Pie>
                          <Tooltip formatter={(value) => currency.format(value)} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <LegendKey data={classData} />
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-4">
              <Card style={{ borderColor: COLORS.paleYellow }}>
                <CardContent className="p-5">
                  <h2 className="text-xl font-bold" style={{ color: COLORS.green }}>Portfolio comparison</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Annual portfolio evolution versus a hypothetical 100% CDI investment and accumulated inflation.
                  </p>
                  <div className="mt-4 h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={lineData} margin={{ top: 16, right: 24, left: 10, bottom: 20 }}>
                        <defs>
                          <linearGradient id="portfolioGlow" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={COLORS.green} stopOpacity={0.18} />
                            <stop offset="95%" stopColor={COLORS.green} stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="4 4" stroke="#E5E7EB" vertical={false} />
                        <XAxis dataKey="year" tickLine={false} axisLine={false} tick={{ fill: COLORS.gray, fontSize: 12 }} />
                        <YAxis tickFormatter={(value) => `${value / 1000}k`} tickLine={false} axisLine={false} tick={{ fill: COLORS.gray, fontSize: 12 }} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: 12 }} />
                        <Area type="monotone" dataKey="portfolio" fill="url(#portfolioGlow)" stroke="none" legendType="none" />
                        <Line type="monotone" dataKey="portfolio" name="Portfolio" stroke={COLORS.green} strokeWidth={4} dot={{ r: 4, fill: COLORS.green }} activeDot={{ r: 7 }} />
                        <Line type="monotone" dataKey="cdi" name="CDI" stroke={COLORS.yellow} strokeWidth={3} strokeDasharray="8 4" dot={{ r: 4, fill: COLORS.yellow }} />
                        <Line type="monotone" dataKey="inflation" name="Inflation" stroke="#8BAF8D" strokeWidth={3} strokeDasharray="3 5" dot={{ r: 4, fill: "#8BAF8D" }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-4 grid gap-3 rounded-2xl p-4 md:grid-cols-3" style={{ backgroundColor: COLORS.lightGreen }}>
                    <div>
                      <p className="text-xs text-slate-500">Estimated average duration</p>
                      <p className="text-lg font-bold" style={{ color: COLORS.green }}>{averageDuration.toFixed(1)} years</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Portfolio protected by FGC</p>
                      <p className="text-lg font-bold" style={{ color: COLORS.green }}>{currency.format(fgcCoveredValue)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">FGC coverage percentage</p>
                      <p className="text-lg font-bold" style={{ color: COLORS.green }}>{percent.format(fgcCoveragePercent)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card style={{ borderColor: COLORS.paleYellow }}>
                <CardContent className="p-5">
                  <h2 className="text-xl font-bold" style={{ color: COLORS.green }}>Selected assets</h2>
                  {selectedAssets.length === 0 ? (
                    <p className="mt-4 text-sm text-slate-500">No assets selected yet. Your portfolio is waiting for its first building blocks.</p>
                  ) : (
                    <div className="mt-4 overflow-hidden rounded-2xl border" style={{ borderColor: COLORS.paleYellow }}>
                      <table className="w-full text-left text-sm">
                        <thead style={{ backgroundColor: COLORS.lightGreen, color: COLORS.green }}>
                          <tr>
                            <th className="p-3">Asset</th>
                            <th className="p-3">Strategy</th>
                            <th className="p-3 text-right">Amount</th>
                            <th className="p-3 text-right">2029 projection</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedAssets.map((asset) => (
                            <tr key={asset.id} className="border-t" style={{ borderColor: COLORS.paleYellow }}>
                              <td className="p-3 font-medium">{asset.name}</td>
                              <td className="p-3">{asset.strategy}</td>
                              <td className="p-3 text-right">{currency.format(asset.amount)}</td>
                              <td className="p-3 text-right">{currency.format(asset.futureValue)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
