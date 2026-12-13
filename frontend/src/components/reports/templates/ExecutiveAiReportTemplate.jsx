import React from 'react';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import {
  Sparkles,
  Target,
  ShieldAlert,
  TrendingUp,
  Users,
  Lightbulb,
  Zap,
  CheckCircle2,
  Clock
} from 'lucide-react';

const CHART_PALETTE = ['#184C78', '#10B981', '#8B5CF6', '#F59E0B', '#EC4899', '#06B6D4', '#64748B'];

/**
 * ExecutiveAiReportTemplate — A4 HTML/CSS + Recharts operational intelligence report
 * combining verified MySQL baseline comparisons with Google Gemini structured insights
 * and Strategic Decisions.
 *
 * All Recharts series disable animations (isAnimationActive={false}) and use fixed pixel
 * widths/heights so browser Print / Save-as-PDF renders crisp SVGs every single time.
 */
export default function ExecutiveAiReportTemplate({ bundle }) {
  if (!bundle || !bundle.payload || !bundle.aiResponse) return null;

  const { payload, aiResponse } = bundle;
  const curr = payload.currentPeriod || {};
  const prev = payload.previousPeriod || {};
  const trends = payload.trends || {};
  const categories = payload.categoryBreakdown || [];
  const dailyVolume = payload.dailyVolume || [];
  const dailyTatTrend = payload.dailyTatTrend || [];

  const categoryScores = aiResponse.categoryPerformance || [];
  const riskFlags = aiResponse.riskFlags || [];
  const recommendations = aiResponse.recommendations || [];
  const projections = aiResponse.nextWeekProjections || [];
  const decisions = aiResponse.strategicDecisions || {};

  // Chart 1 Dataset: Current vs Previous Period Comparison
  const periodComparisonData = [
    { metric: 'Total Tests', current: curr.totalTests || 0, previous: prev.totalTests || 0 },
    { metric: 'Approved', current: curr.completedTests || 0, previous: prev.completedTests || 0 },
    { metric: 'Pending', current: curr.pendingTests || 0, previous: prev.pendingTests || 0 },
    { metric: 'Avg TAT (m)', current: Math.round(curr.avgTatMinutes || 0), previous: Math.round(prev.avgTatMinutes || 0) }
  ];

  // Chart 3 Dataset: Recent Historical Daily Volume + 7-Day AI Demand Forecast
  const recentHistoryBars = dailyVolume.slice(-7).map((item) => ({
    label: item.date ? item.date.slice(5) : '',
    historical: item.count || 0,
    forecast: null
  }));
  const forecastBars = projections.map((proj) => ({
    label: proj.day ? proj.day.slice(0, 3) : '',
    historical: null,
    forecast: proj.projectedTests || 0
  }));
  const combinedVolumeData = [...recentHistoryBars, ...forecastBars];

  // Chart 4 Dataset: TAT minutes per day
  const tatChartData = dailyTatTrend.map((item) => ({
    label: item.date ? item.date.slice(5) : '',
    avgTatMinutes: item.avgTatMinutes || 0,
    formattedTat: item.formattedTat || ''
  }));

  // Map DB category metrics by lowercase name so score gauges show exact volume & avg TAT
  const categoryMap = {};
  categories.forEach((cm) => {
    if (cm.category) {
      categoryMap[cm.category.trim().toLowerCase()] = cm;
    }
  });

  const ratingBadgeClass = (rating) => {
    switch ((rating || '').toUpperCase()) {
      case 'EXCELLENT':
        return { pill: 'bg-emerald-100 text-emerald-800 border-emerald-300', bar: 'bg-emerald-600' };
      case 'GOOD':
        return { pill: 'bg-blue-100 text-blue-800 border-blue-300', bar: 'bg-blue-600' };
      case 'FAIR':
        return { pill: 'bg-amber-100 text-amber-800 border-amber-300', bar: 'bg-amber-500' };
      default:
        return { pill: 'bg-rose-100 text-rose-800 border-rose-300', bar: 'bg-rose-600' };
    }
  };

  const severityBadgeClass = (sev) => {
    switch ((sev || '').toUpperCase()) {
      case 'CRITICAL':
        return 'bg-rose-50 border-rose-300 text-rose-900';
      case 'WARNING':
        return 'bg-amber-50 border-amber-300 text-amber-900';
      default:
        return 'bg-blue-50 border-blue-300 text-blue-900';
    }
  };

  const priorityBadgeClass = (prio) => {
    switch ((prio || '').toUpperCase()) {
      case 'HIGH':
        return 'bg-rose-100 text-rose-800';
      case 'MEDIUM':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-emerald-100 text-emerald-800';
    }
  };

  return (
    <div className="bg-white text-slate-900 font-sans w-full max-w-[210mm] mx-auto p-6 sm:p-8 space-y-5 leading-snug">
      {/* ================================================================= */}
      {/* LETTERHEAD                                                        */}
      {/* ================================================================= */}
      <header className="border-b-[3px] border-[#184C78] pb-3.5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-800 border border-indigo-200 mb-1.5">
            <Sparkles className="w-3 h-3 text-indigo-600" />
            AI Executive Analytics Report
          </span>
          <h1 className="text-xl font-extrabold text-[#184C78] tracking-tight">
            CITY DIAGNOSTIC LABORATORY
          </h1>
          <p className="text-xs font-medium text-slate-600">
            Operational Performance, Visual Telemetry &amp; Gemini Decision Intelligence
          </p>
        </div>

        <div className="text-[11px] text-slate-600 sm:text-right space-y-0.5">
          <p>
            <strong>Period:</strong> <span className="font-mono text-slate-900">{payload.startDate}</span> to{' '}
            <span className="font-mono text-slate-900">{payload.endDate}</span> ({payload.numberOfDays} days)
          </p>
          <p>
            <strong>Baseline:</strong> <span className="font-mono">{payload.previousStartDate}</span> to{' '}
            <span className="font-mono">{payload.previousEndDate}</span>
          </p>
          <p className="text-[10px] text-slate-400">Generated: {new Date().toLocaleString()}</p>
        </div>
      </header>

      {/* ================================================================= */}
      {/* SECTION 1: EXECUTIVE SUMMARY & KPI STRIP                          */}
      {/* ================================================================= */}
      <section className="space-y-3 break-inside-avoid">
        <div className="bg-slate-50 border border-slate-200 border-l-4 border-l-[#184C78] rounded-md p-3.5">
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#184C78] mb-1">
            1. Executive Summary (AI-Generated)
          </h2>
          <p className="text-xs text-slate-800 leading-relaxed">{aiResponse.executiveSummary}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
          <div className="border border-slate-200 rounded-lg p-2.5 bg-white">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Total Tests</p>
            <p className="text-lg font-extrabold text-slate-900">{curr.totalTests ?? 0}</p>
            <p className="text-[10px] text-blue-700 font-semibold">vs prev: {trends.volumeChangePercent || '0%'}</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-2.5 bg-white">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Completion Rate</p>
            <p className="text-lg font-extrabold text-emerald-700">{curr.completionRatePercent ?? 0}%</p>
            <p className="text-[10px] text-slate-500">
              {curr.completedTests ?? 0} approved / {curr.pendingTests ?? 0} pending
            </p>
          </div>
          <div className="border border-slate-200 rounded-lg p-2.5 bg-white">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Average TAT</p>
            <p className="text-lg font-extrabold text-purple-700">{curr.avgTatFormatted || 'N/A'}</p>
            <p className="text-[10px] text-slate-500">vs prev: {trends.tatChangePercent || '0%'}</p>
          </div>
          <div className="border border-slate-200 rounded-lg p-2.5 bg-white">
            <p className="text-[10px] font-semibold text-slate-400 uppercase">Quality &amp; Panic Flags</p>
            <p className="text-lg font-extrabold text-amber-700">{curr.rejectionRatePercent ?? 0}% Rej</p>
            <p className="text-[10px] text-slate-500">
              {curr.criticalParameterCount ?? 0} Critical / {curr.abnormalParameterCount ?? 0} Abnormal
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2: VISUAL CHARTS ROW 1 (PERIOD COMPARE + CATEGORY DONUT)  */}
      {/* ================================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 break-inside-avoid">
        {/* CHART 1: Period vs Baseline Comparison */}
        <div className="border border-slate-200 rounded-xl p-3.5 bg-white">
          <h3 className="text-xs font-bold text-slate-900 mb-0.5">
            2A. Current vs Previous Period Comparison
          </h3>
          <p className="text-[10px] text-slate-500 mb-2">
            Direct comparison against equal {payload.numberOfDays}-day baseline
          </p>
          <div className="flex justify-center overflow-x-auto">
            <BarChart width={310} height={185} data={periodComparisonData} margin={{ top: 8, right: 8, left: -16, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="metric" tick={{ fontSize: 10, fill: '#475569' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#64748b' }} />
              <Tooltip contentStyle={{ fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '10px' }} />
              <Bar dataKey="current" name="Current" fill="#184C78" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              <Bar dataKey="previous" name="Previous" fill="#94A3B8" radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </div>
        </div>

        {/* CHART 2: Category Distribution Donut */}
        <div className="border border-slate-200 rounded-xl p-3.5 bg-white">
          <h3 className="text-xs font-bold text-slate-900 mb-0.5">
            2B. Diagnostic Test Share by Category
          </h3>
          <p className="text-[10px] text-slate-500 mb-2">
            Fastest: {trends.bestTatCategory || 'N/A'} • Slowest: {trends.worstTatCategory || 'N/A'}
          </p>
          {categories.length > 0 ? (
            <div className="flex items-center justify-center gap-3 overflow-x-auto">
              <PieChart width={175} height={175}>
                <Pie
                  data={categories}
                  dataKey="testCount"
                  nameKey="category"
                  cx="50%"
                  cy="50%"
                  innerRadius={42}
                  outerRadius={70}
                  paddingAngle={2}
                  isAnimationActive={false}
                >
                  {categories.map((entry, idx) => (
                    <Cell key={entry.category} fill={CHART_PALETTE[idx % CHART_PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '11px' }} />
              </PieChart>
              <div className="space-y-1 text-[10px] min-w-[115px]">
                {categories.map((c, idx) => (
                  <div key={c.category} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-slate-700 truncate">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: CHART_PALETTE[idx % CHART_PALETTE.length] }}
                      />
                      {c.category}
                    </span>
                    <span className="font-mono font-bold text-slate-900">{c.sharePercent}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-400 text-center py-14">No category orders in range.</p>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3: VISUAL CHARTS ROW 2 (VOLUME + FORECAST & TAT TREND)    */}
      {/* ================================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 break-inside-avoid">
        {/* CHART 3: Historical Volume + 7-Day AI Demand Forecast */}
        <div className="border border-slate-200 rounded-xl p-3.5 bg-white">
          <h3 className="text-xs font-bold text-slate-900 mb-0.5">
            3A. Historical Volume &amp; 7-Day AI Demand Forecast
          </h3>
          <p className="text-[10px] text-slate-500 mb-2">
            Blue = Recent History • Indigo = Gemini Mon–Sun Prediction
          </p>
          <div className="flex justify-center overflow-x-auto">
            <BarChart width={315} height={185} data={combinedVolumeData} margin={{ top: 8, right: 8, left: -18, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#475569' }} angle={-25} textAnchor="end" />
              <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#64748b' }} />
              <Tooltip contentStyle={{ fontSize: '11px' }} />
              <Legend wrapperStyle={{ fontSize: '10px' }} />
              <Bar dataKey="historical" name="Actual" fill="#2563EB" radius={[3, 3, 0, 0]} isAnimationActive={false} />
              <Bar dataKey="forecast" name="AI Forecast" fill="#7C3AED" radius={[3, 3, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </div>
        </div>

        {/* CHART 4: Daily Turnaround Time (TAT) Trend */}
        <div className="border border-slate-200 rounded-xl p-3.5 bg-white">
          <h3 className="text-xs font-bold text-slate-900 mb-0.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-purple-600" />
            3B. Daily Turnaround Time (TAT) Trend
          </h3>
          <p className="text-[10px] text-slate-500 mb-2">
            Average minutes from Order Registration to Senior Tech Sign-Off
          </p>
          {tatChartData.length > 0 ? (
            <div className="flex justify-center overflow-x-auto">
              <AreaChart width={310} height={185} data={tatChartData} margin={{ top: 8, right: 8, left: -16, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 9, fill: '#475569' }} angle={-20} textAnchor="end" />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} unit="m" />
                <Tooltip contentStyle={{ fontSize: '11px' }} />
                <Area
                  type="monotone"
                  dataKey="avgTatMinutes"
                  name="Avg TAT (mins)"
                  stroke="#7C3AED"
                  strokeWidth={2}
                  fill="#EDE9FE"
                  isAnimationActive={false}
                />
              </AreaChart>
            </div>
          ) : (
            <p className="text-xs text-slate-400 text-center py-14">No approved results to chart TAT.</p>
          )}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4: CATEGORY PERFORMANCE SCORES (VISUAL GAUGE BARS)        */}
      {/* ================================================================= */}
      <section className="border border-slate-200 rounded-xl p-4 bg-white space-y-2.5 break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#184C78] flex items-center gap-1.5">
          <Target className="w-4 h-4" />
          4. Category Performance Scores (AI-Evaluated 0–100)
        </h2>

        <div className="space-y-2.5">
          {categoryScores.map((item, idx) => {
            const matched = categoryMap[(item.category || '').trim().toLowerCase()];
            const style = ratingBadgeClass(item.rating);
            const score = Math.max(0, Math.min(100, Number(item.score) || 0));

            return (
              <div key={idx} className="border border-slate-100 rounded-lg p-2.5 bg-slate-50/70">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{item.category}</span>
                    {matched && (
                      <span className="text-[10px] text-slate-500 font-mono">
                        ({matched.testCount} tests • Avg TAT: {matched.avgTatFormatted})
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{score}/100</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${style.pill}`}>
                      {item.rating}
                    </span>
                  </div>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-1">
                  <div className={`h-full rounded-full ${style.bar}`} style={{ width: `${score}%` }} />
                </div>
                <p className="text-[11px] text-slate-600">{item.note}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5: STRATEGIC DECISION & RESOURCE PLAN (PRODUCTIVE ACTIONS)*/}
      {/* ================================================================= */}
      <section className="border border-indigo-200 rounded-xl p-4 bg-indigo-50/40 space-y-3 break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-indigo-600" />
          5. Strategic Decision &amp; Resource Allocation Plan (Gemini AI)
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-white border border-indigo-100 rounded-lg p-3">
            <p className="font-bold text-indigo-800 uppercase text-[10px] flex items-center gap-1 mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Immediate Priority Action
            </p>
            <p className="text-slate-700">{decisions.immediateAction || '-'}</p>
          </div>
          <div className="bg-white border border-indigo-100 rounded-lg p-3">
            <p className="font-bold text-rose-800 uppercase text-[10px] flex items-center gap-1 mb-1">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" /> Bottleneck Root Cause
            </p>
            <p className="text-slate-700">{decisions.bottleneckRootCause || '-'}</p>
          </div>
          <div className="bg-white border border-indigo-100 rounded-lg p-3">
            <p className="font-bold text-blue-800 uppercase text-[10px] flex items-center gap-1 mb-1">
              <Users className="w-3.5 h-3.5 text-blue-600" /> Staffing &amp; Shift Suggestion
            </p>
            <p className="text-slate-700">{decisions.staffingSuggestion || '-'}</p>
          </div>
          <div className="bg-white border border-indigo-100 rounded-lg p-3">
            <p className="font-bold text-emerald-800 uppercase text-[10px] flex items-center gap-1 mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Expected Operational Impact
            </p>
            <p className="text-slate-700">{decisions.expectedImpact || '-'}</p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6: RISK FLAGS & ACTIONABLE RECOMMENDATIONS                */}
      {/* ================================================================= */}
      <section className="space-y-3 break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#184C78] flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4" />
          6. Risk Alerts &amp; Prioritized Recommendations
        </h2>

        {riskFlags.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {riskFlags.map((flag, idx) => (
              <div key={idx} className={`border rounded-lg p-2.5 ${severityBadgeClass(flag.severity)}`}>
                <div className="font-bold text-[10px] uppercase tracking-wider mb-0.5">
                  [{flag.severity}] • {flag.area}
                </div>
                <p className="text-[11px]">{flag.message}</p>
              </div>
            ))}
          </div>
        )}

        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#E6EEF8] text-slate-800 font-bold uppercase text-[10px] border-b border-slate-200">
                <th className="py-2 px-3">Priority</th>
                <th className="py-2 px-3">Area</th>
                <th className="py-2 px-3">Recommendation</th>
                <th className="py-2 px-3">Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {recommendations.map((rec, idx) => (
                <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="py-2 px-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${priorityBadgeClass(rec.priority)}`}>
                      {rec.priority}
                    </span>
                  </td>
                  <td className="py-2 px-3 font-semibold text-slate-700">{rec.area}</td>
                  <td className="py-2 px-3 font-bold text-slate-900">{rec.title}</td>
                  <td className="py-2 px-3 text-slate-600 text-[11px]">{rec.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 7: NEXT WEEK STAFFING & FORECAST TABLE                    */}
      {/* ================================================================= */}
      <section className="space-y-2 break-inside-avoid">
        <h2 className="text-xs font-bold uppercase tracking-wider text-[#184C78]">
          7. Next Week Daily Demand Forecast Schedule
        </h2>
        <div className="border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#E6EEF8] text-slate-800 font-bold uppercase text-[10px] border-b border-slate-200">
                <th className="py-2 px-3">Day</th>
                <th className="py-2 px-3">Projected Tests</th>
                <th className="py-2 px-3">Top Category</th>
                <th className="py-2 px-3">Staffing &amp; Prep Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {projections.map((proj, idx) => (
                <tr key={idx} className={idx % 2 === 1 ? 'bg-slate-50/70' : 'bg-white'}>
                  <td className="py-1.5 px-3 font-bold text-slate-900">{proj.day}</td>
                  <td className="py-1.5 px-3 font-mono font-bold text-indigo-700">{proj.projectedTests} tests</td>
                  <td className="py-1.5 px-3 text-slate-700">{proj.topCategory}</td>
                  <td className="py-1.5 px-3 text-slate-600 text-[11px]">{proj.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <footer className="pt-3 border-t border-slate-200 text-center text-[10px] text-slate-400 italic">
        Generated by City Diagnostic Lab Management System • Aggregated laboratory metrics analyzed via Google Gemini AI (No patient PII transmitted).
      </footer>
    </div>
  );
}
