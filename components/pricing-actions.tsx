"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";

export function PurchaseButton({ productId, label, primary = false }: { productId: string; label: string; primary?: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function purchase() {
    setLoading(true);
    setError("");
    const response = await fetch("/api/payment/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId }) });
    const data = await response.json();
    if (response.status === 401) {
      router.push("/login?next=/pricing");
      return;
    }
    if (!response.ok) {
      setLoading(false);
      setError(data.error || "创建订单失败");
      return;
    }
    router.push(data.checkoutUrl);
  }
  return <div><button onClick={purchase} disabled={loading} className={`${primary ? "btn-primary" : "btn-secondary"} w-full disabled:opacity-60`}>{loading && <LoaderCircle className="animate-spin" size={16} />}{label}</button>{error && <p className="mt-2 text-center text-xs font-bold text-[#bd3422]">{error}</p>}</div>;
}

