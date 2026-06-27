"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Eye, EyeOff, LoaderCircle } from "lucide-react";

export function LoginForm({ initialMode, nextPath }: { initialMode: "login" | "register"; nextPath?: string }) {
  const router = useRouter();
  const [mode, setMode] = useState(initialMode);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "demo@storyframe.cn", password: "Demo123!" });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const response = await fetch(`/api/auth/${mode}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(data.error || "操作失败，请稍后再试");
      return;
    }
    router.push(data.role === "ADMIN" ? "/admin" : nextPath || "/create");
    router.refresh();
  }

  function fillDemo(type: "user" | "admin") {
    setMode("login");
    setForm(
      type === "admin"
        ? { name: "", email: "admin@storyframe.cn", password: "Admin123!" }
        : { name: "", email: "demo@storyframe.cn", password: "Demo123!" },
    );
    setError("");
  }

  return (
    <div className="w-full max-w-[440px]">
      <div className="mb-7 flex rounded-full border-2 border-[#1f1d1a] bg-[#f0e8dc] p-1">
        {(["login", "register"] as const).map((item) => (
          <button key={item} onClick={() => setMode(item)} className={`flex-1 cursor-pointer rounded-full px-4 py-2.5 text-sm font-black ${mode === item ? "bg-white shadow-sm" : "text-[#706b64]"}`}>
            {item === "login" ? "登录" : "注册新账号"}
          </button>
        ))}
      </div>

      <h1 className="font-display text-4xl font-black">{mode === "login" ? "欢迎回来，故事家。" : "开始画你的故事。"}</h1>
      <p className="mt-3 text-sm leading-6 text-[#706b64]">{mode === "login" ? "登录后继续创作，所有漫画都会替你保存。" : "注册即送 1 次免费生成，不需要绑定支付方式。"}</p>

      <form onSubmit={submit} className="mt-8 space-y-4">
        {mode === "register" && (
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold">你的昵称</span>
            <input className="field" placeholder="怎么称呼你" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
        )}
        <label className="block">
          <span className="mb-2 block text-sm font-extrabold">邮箱</span>
          <input className="field" type="email" autoComplete="email" placeholder="name@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-extrabold">密码</span>
          <span className="relative block">
            <input className="field pr-12" type={showPassword ? "text" : "password"} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder={mode === "register" ? "至少 8 位" : "输入密码"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[#706b64]">
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </span>
        </label>
        {error && <div className="rounded-xl border border-[#e44a36] bg-[#fff0ed] px-4 py-3 text-sm font-bold text-[#bd3422]">{error}</div>}
        <button disabled={loading} className="btn-primary !mt-6 w-full !py-3.5 disabled:opacity-60">
          {loading ? <LoaderCircle className="animate-spin" size={18} /> : <>{mode === "login" ? "登录并继续" : "创建账号"}<ArrowRight size={17} /></>}
        </button>
      </form>

      <div className="mt-7 rounded-2xl border-2 border-dashed border-[#bbb1a5] bg-white/60 p-4">
        <div className="mb-3 flex items-center gap-2 text-xs font-black text-[#706b64]"><Check size={14} className="text-[#3f9b73]" /> 本地演示账号，可直接试用</div>
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => fillDemo("user")} className="cursor-pointer rounded-xl bg-[#f0e8dc] px-3 py-2.5 text-xs font-extrabold hover:bg-[#ffd75a]">填入用户账号</button>
          <button onClick={() => fillDemo("admin")} className="cursor-pointer rounded-xl bg-[#f0e8dc] px-3 py-2.5 text-xs font-extrabold hover:bg-[#ffd75a]">填入管理员账号</button>
        </div>
      </div>
    </div>
  );
}
