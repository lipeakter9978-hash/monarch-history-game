"use client";

import { FormEvent, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock3,
  FlaskConical,
  Info,
  RotateCcw,
  Sparkles,
  Users,
} from "lucide-react";

type LiftType = "relative" | "absolute";

type Inputs = {
  baseline: string;
  lift: string;
  liftType: LiftType;
  confidence: string;
  power: string;
  totalGroups: string;
  controlGroups: string;
  dailyTraffic: string;
};

type Calculation = {
  perGroup: number;
  controlTotal: number;
  variantTotal: number;
  total: number;
  totalGroups: number;
  controlGroups: number;
  variantGroups: number;
  comparisons: number;
  adjustedConfidence: number;
  targetRate: number;
  absoluteLift: number;
  days: number | null;
};

const initialInputs: Inputs = {
  baseline: "8",
  lift: "10",
  liftType: "relative",
  confidence: "95",
  power: "80",
  totalGroups: "4",
  controlGroups: "2",
  dailyTraffic: "10000",
};

const confidenceOptions = ["90", "95", "99"];
const powerOptions = ["80", "85", "90"];

function inverseNormalCDF(probability: number) {
  // Peter J. Acklam 近似法：将概率转为标准正态分布的 Z 值。
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const low = 0.02425;
  const high = 1 - low;

  if (probability < low) {
    const q = Math.sqrt(-2 * Math.log(probability));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }

  if (probability > high) {
    const q = Math.sqrt(-2 * Math.log(1 - probability));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }

  const q = probability - 0.5;
  const r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q /
    (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

function calculateSampleSize(inputs: Inputs): Calculation {
  const baseline = Number(inputs.baseline) / 100;
  const lift = Number(inputs.lift) / 100;
  const totalGroups = Number(inputs.totalGroups);
  const controlGroups = Number(inputs.controlGroups);
  const variantGroups = totalGroups - controlGroups;
  const targetRate = inputs.liftType === "relative" ? baseline * (1 + lift) : baseline + lift;
  const difference = targetRate - baseline;

  if (
    !Number.isFinite(baseline) ||
    !Number.isFinite(lift) ||
    baseline <= 0 ||
    baseline >= 1 ||
    lift <= 0 ||
    targetRate >= 1 ||
    !Number.isInteger(totalGroups) ||
    !Number.isInteger(controlGroups) ||
    totalGroups < 2 ||
    totalGroups > 10 ||
    controlGroups < 1 ||
    controlGroups >= totalGroups
  ) {
    throw new Error("请输入有效参数：总组数为 2–10，且至少保留 1 个实验组。");
  }

  const familywiseAlpha = 1 - Number(inputs.confidence) / 100;
  // 每个实验组都与合并对照组比较，用 Bonferroni 控制整体误报率。
  const comparisonAlpha = familywiseAlpha / variantGroups;
  const beta = 1 - Number(inputs.power) / 100;
  const zAlpha = inverseNormalCDF(1 - comparisonAlpha / 2);
  const zBeta = inverseNormalCDF(1 - beta);
  const pooledRate = (controlGroups * baseline + targetRate) / (controlGroups + 1);
  // n 代表单组样本量；对照组合并后共有 controlGroups * n 个样本。
  const nullVariance = pooledRate * (1 - pooledRate) * (1 / controlGroups + 1);
  const alternativeVariance =
    baseline * (1 - baseline) / controlGroups + targetRate * (1 - targetRate);
  const perGroup = Math.ceil(
    Math.pow(zAlpha * Math.sqrt(nullVariance) + zBeta * Math.sqrt(alternativeVariance), 2) /
      Math.pow(difference, 2),
  );
  const controlTotal = perGroup * controlGroups;
  const variantTotal = perGroup * variantGroups;
  const total = perGroup * totalGroups;
  const dailyTraffic = Number(inputs.dailyTraffic);

  return {
    perGroup,
    controlTotal,
    variantTotal,
    total,
    totalGroups,
    controlGroups,
    variantGroups,
    comparisons: variantGroups,
    adjustedConfidence: (1 - comparisonAlpha) * 100,
    targetRate,
    absoluteLift: difference,
    days: Number.isFinite(dailyTraffic) && dailyTraffic > 0 ? Math.ceil(total / dailyTraffic) : null,
  };
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("zh-CN").format(value);
}

function FieldLabel({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-3">
      <label className="text-[13px] font-semibold text-slate-700">{children}</label>
      {hint && <span className="text-xs text-slate-400">{hint}</span>}
    </div>
  );
}

function SegmentedControl({
  options,
  value,
  onChange,
  suffix = "%",
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  suffix?: string;
}) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-xl bg-slate-100 p-1">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`h-10 rounded-lg text-sm font-semibold transition ${
            value === option
              ? "bg-white text-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.08)]"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {option}{suffix}
        </button>
      ))}
    </div>
  );
}

export function ABTestCalculator() {
  const [inputs, setInputs] = useState(initialInputs);
  const [result, setResult] = useState<Calculation>(() => calculateSampleSize(initialInputs));
  const [error, setError] = useState("");

  const updateInput = <K extends keyof Inputs>(key: K, value: Inputs[K]) => {
    setInputs((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      setResult(calculateSampleSize(inputs));
      setError("");
    } catch (calculationError) {
      setError(calculationError instanceof Error ? calculationError.message : "计算失败，请检查输入。");
    }
  };

  const reset = () => {
    setInputs(initialInputs);
    setResult(calculateSampleSize(initialInputs));
    setError("");
  };

  const previewTotalGroups = Math.min(10, Math.max(2, Math.trunc(Number(inputs.totalGroups) || 2)));
  const previewControlGroups = Math.min(
    previewTotalGroups - 1,
    Math.max(1, Math.trunc(Number(inputs.controlGroups) || 1)),
  );
  const previewVariantGroups = previewTotalGroups - previewControlGroups;

  return (
    <main className="min-h-screen overflow-hidden bg-[#f6f8fb] text-slate-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(circle_at_20%_0%,rgba(37,99,235,0.12),transparent_36%),radial-gradient(circle_at_80%_10%,rgba(14,165,233,0.11),transparent_32%)]" />

      <header className="relative border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between px-5 sm:px-8">
          <a href="/ab-test-calculator" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-blue-600 text-white shadow-[0_8px_20px_rgba(37,99,235,0.25)]">
              <FlaskConical size={18} strokeWidth={2.4} />
            </span>
            <span>AB Lab</span>
          </a>
          <div className="hidden items-center gap-2 text-xs font-medium text-slate-500 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            多组实验 · Bonferroni 校正
          </div>
        </div>
      </header>

      <section className="relative mx-auto max-w-[1180px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16">
        <div className="mb-9 max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <Sparkles size={13} /> 先算样本，再开实验
          </div>
          <h1 className="text-4xl font-bold tracking-[-0.035em] text-slate-950 sm:text-5xl">
            AB/n 实验样本量计算器
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-500">
            支持多对照、多实验组。对照组合并参与效果计算，并自动控制多重比较的整体误报率。
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(360px,0.92fr)]">
          <form onSubmit={handleSubmit} className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_60px_rgba(15,23,42,0.06)] sm:p-8">
            <div className="mb-7 flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-lg font-bold">实验参数</h2>
                <p className="mt-1 text-sm text-slate-400">填写你的业务指标</p>
              </div>
              <button type="button" onClick={reset} className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 transition hover:text-blue-600">
                <RotateCcw size={14} /> 恢复默认
              </button>
            </div>

            <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
              <div>
                <FieldLabel hint="A 版本当前表现">基准转化率</FieldLabel>
                <div className="relative">
                  <input
                    aria-label="基准转化率"
                    type="number"
                    min="0.01"
                    max="99.99"
                    step="0.01"
                    value={inputs.baseline}
                    onChange={(event) => updateInput("baseline", event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-11 text-[15px] font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">%</span>
                </div>
              </div>

              <div>
                <FieldLabel hint="最小可检测效应">期望提升</FieldLabel>
                <div className="relative">
                  <input
                    aria-label="期望提升"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={inputs.lift}
                    onChange={(event) => updateInput("lift", event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-11 text-[15px] font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">%</span>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
                  {(["relative", "absolute"] as LiftType[]).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateInput("liftType", type)}
                      className={`rounded-md py-1.5 text-xs font-semibold transition ${inputs.liftType === type ? "bg-white text-slate-900 shadow-sm" : "text-slate-400"}`}
                    >
                      {type === "relative" ? "相对提升" : "绝对提升"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <FieldLabel hint="显著性水平">置信水平</FieldLabel>
                <SegmentedControl options={confidenceOptions} value={inputs.confidence} onChange={(value) => updateInput("confidence", value)} />
              </div>

              <div>
                <FieldLabel hint="1 - 二类错误">统计功效</FieldLabel>
                <SegmentedControl options={powerOptions} value={inputs.power} onChange={(value) => updateInput("power", value)} />
              </div>

              <div>
                <FieldLabel hint="2–10 组">实验总组数 N</FieldLabel>
                <div className="relative">
                  <input
                    aria-label="实验总组数"
                    type="number"
                    min="2"
                    max="10"
                    step="1"
                    value={inputs.totalGroups}
                    onChange={(event) => updateInput("totalGroups", event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-11 text-[15px] font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">组</span>
                </div>
              </div>

              <div>
                <FieldLabel hint={`剩余 ${previewVariantGroups} 个实验组`}>对照组数量</FieldLabel>
                <div className="relative">
                  <input
                    aria-label="对照组数量"
                    type="number"
                    min="1"
                    max={Math.max(1, previewTotalGroups - 1)}
                    step="1"
                    value={inputs.controlGroups}
                    onChange={(event) => updateInput("controlGroups", event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-11 text-[15px] font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">组</span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel hint="默认等流量">分组结构</FieldLabel>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-wrap gap-2">
                    {Array.from({ length: previewControlGroups }, (_, index) => (
                      <span key={`control-${index}`} className="inline-flex items-center gap-1.5 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-sky-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-500" /> 对照 {index + 1}
                      </span>
                    ))}
                    {Array.from({ length: previewVariantGroups }, (_, index) => (
                      <span key={`variant-${index}`} className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-500" /> 实验 {index + 1}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-5 text-slate-500">多个对照组用于 A/A 一致性检查；正式效果计算时会将它们合并。</p>
                </div>
              </div>

              <div className="sm:col-span-2">
                <FieldLabel hint="可选，用于估算实验周期">每日可用流量</FieldLabel>
                <div className="relative">
                  <input
                    aria-label="每日可用流量"
                    type="number"
                    min="0"
                    step="1"
                    value={inputs.dailyTraffic}
                    onChange={(event) => updateInput("dailyTraffic", event.target.value)}
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 pr-20 text-[15px] font-semibold outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">人 / 天</span>
                </div>
              </div>
            </div>

            {error && <div role="alert" className="mt-5 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-600">{error}</div>}

            <button type="submit" className="mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-bold text-white shadow-[0_10px_24px_rgba(37,99,235,0.26)] transition hover:bg-blue-700 hover:shadow-[0_12px_28px_rgba(37,99,235,0.32)] active:translate-y-px">
              计算所需样本量 <ArrowRight size={17} />
            </button>
          </form>

          <aside className="overflow-hidden rounded-[24px] border border-blue-900/10 bg-[#102a56] text-white shadow-[0_24px_70px_rgba(15,42,86,0.18)] lg:sticky lg:top-6">
            <div className="border-b border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-blue-200">估算结果</div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  <Check size={12} strokeWidth={3} /> 参数有效
                </span>
              </div>
              <div className="mt-7 text-sm text-blue-200/80">实验总样本量</div>
              <div className="mt-1 text-[44px] font-bold leading-none tracking-[-0.04em] sm:text-[54px]">{formatNumber(result.total)}</div>
              <div className="mt-3 text-xs text-blue-200/65">{result.totalGroups} 组等流量，每组 {formatNumber(result.perGroup)} 人</div>
            </div>

            <div className="grid grid-cols-2 gap-px bg-white/10">
              <div className="bg-[#102a56] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-blue-200/70"><span className="h-2 w-2 rounded-full bg-sky-400" /> 合并对照样本</div>
                <div className="mt-2 text-2xl font-bold">{formatNumber(result.controlTotal)}</div>
                <div className="mt-1 text-[11px] text-blue-200/45">{result.controlGroups} 个对照组</div>
              </div>
              <div className="bg-[#102a56] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs text-blue-200/70"><span className="h-2 w-2 rounded-full bg-violet-400" /> 实验组总样本</div>
                <div className="mt-2 text-2xl font-bold">{formatNumber(result.variantTotal)}</div>
                <div className="mt-1 text-[11px] text-blue-200/45">{result.variantGroups} 个实验组</div>
              </div>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                <div className="mb-3 flex items-center justify-between text-xs font-medium text-blue-200/65">
                  <span>分组样本计划</span>
                  <span>单组 {formatNumber(result.perGroup)}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: result.controlGroups }, (_, index) => (
                    <span key={`result-control-${index}`} className="rounded-md bg-sky-400/12 px-2 py-1 text-[11px] font-semibold text-sky-200">C{index + 1}</span>
                  ))}
                  {Array.from({ length: result.variantGroups }, (_, index) => (
                    <span key={`result-variant-${index}`} className="rounded-md bg-violet-400/12 px-2 py-1 text-[11px] font-semibold text-violet-200">T{index + 1}</span>
                  ))}
                </div>
                <div className="mt-3 border-t border-white/10 pt-3 text-[11px] leading-5 text-blue-200/55">
                  {result.comparisons} 次主要比较 · 单次校正后置信水平 {result.adjustedConfidence.toFixed(2)}%
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium text-blue-200/65"><BarChart3 size={15} /> 转化率目标</div>
                <div className="flex items-end justify-between gap-4">
                  <div><span className="text-xs text-blue-200/60">当前</span><div className="mt-1 text-xl font-bold">{Number(inputs.baseline).toFixed(2)}%</div></div>
                  <ArrowRight className="mb-1 text-blue-300/50" size={18} />
                  <div className="text-right"><span className="text-xs text-blue-200/60">目标</span><div className="mt-1 text-xl font-bold text-emerald-300">{(result.targetRate * 100).toFixed(2)}%</div></div>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400" style={{ width: `${Math.min(100, (result.targetRate / Math.max(result.targetRate, Number(inputs.baseline) / 100)) * 82)}%` }} /></div>
                <div className="mt-2 text-[11px] text-blue-200/55">绝对提升 +{(result.absoluteLift * 100).toFixed(2)} 个百分点</div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.055] p-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-400/10 text-blue-200"><Clock3 size={18} /></span>
                  <div><div className="text-xs text-blue-200/60">预计实验周期</div><div className="mt-0.5 text-sm font-semibold">{result.days ? `约 ${result.days} 天` : "未填写每日流量"}</div></div>
                </div>
                {result.days && <div className="text-right text-xs text-blue-200/45">{result.days >= 14 ? `${(result.days / 7).toFixed(1)} 周` : "不满 2 周"}</div>}
              </div>

              <div className="flex gap-3 rounded-2xl bg-blue-400/10 p-4 text-xs leading-5 text-blue-100/70">
                <Info size={16} className="mt-0.5 shrink-0 text-blue-300" />
                <p>多对照组可用于检查分流稳定性，但不能替代分层随机。如果人群差异明显，应先按地域、端、新老用户等核心特征分层。</p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icon: Users, title: "按用户去重", text: "同一用户应始终进入同一实验组。" },
            { icon: Clock3, title: "优先分层随机", text: "先分层再随机，比增加对照组更能平衡人群。" },
            { icon: BarChart3, title: "提前定义指标", text: "实验开始后不再临时更换核心指标。" },
          ].map((tip) => (
            <div key={tip.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><tip.icon size={17} /></span>
              <div><h3 className="text-sm font-bold">{tip.title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{tip.text}</p></div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
