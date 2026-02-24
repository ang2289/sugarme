import React from "react";

const CONTACT = {
  phone: "02-24551272",
  email: "sugarme.shuguomi@gmail.com",
  line: "@937plvkq",
  ig: "SUGARME_DESSERT",
  address: "基隆市七堵區南興路4號1樓",
};

function PrimaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-700 transition"
    >
      {children}
    </a>
  );
}

function SecondaryButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center justify-center rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-50 transition"
    >
      {children}
    </a>
  );
}

export default function Home() {
  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=%E5%9F%BA%E9%9A%86%E5%B8%82%E4%B8%83%E5%A0%B5%E5%8D%80%E5%8D%97%E8%88%88%E8%B7%AF4%E8%99%9F";

  const lineLink = `https://line.me/R/ti/p/${encodeURIComponent(CONTACT.line)}`;
  const igLink = `https://www.instagram.com/${CONTACT.ig}/`;

  return (
    <div className="space-y-10">
      <section className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
            基隆七堵・甜點工作坊
          </div>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            舒菓蜜 SUGAR ME
            <span className="block text-orange-700">超大葡式蛋塔（原味）</span>
          </h1>
          <p className="mt-4 text-gray-700">
            主打超大葡式蛋塔（原味），外酥內嫩、香氣十足。也提供各式甜點（依當日品項）。
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryButton href={lineLink}>LINE 立即詢問</PrimaryButton>
            <SecondaryButton href={igLink}>IG 私訊看今日甜點</SecondaryButton>
            <SecondaryButton href={mapLink}>開啟地圖導航</SecondaryButton>
          </div>

          <div className="mt-6 rounded-2xl border bg-white p-4 text-sm text-gray-700">
            <div className="font-semibold text-gray-900">來店提醒</div>
            <p className="mt-2">
              營業時間以公告／私訊為準，來店前請先 LINE 或 IG 詢問確認。
            </p>
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">快速資訊</div>
          <dl className="mt-4 grid gap-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-gray-600">地址</dt>
              <dd className="text-gray-900">{CONTACT.address}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-600">電話</dt>
              <dd className="text-gray-900">{CONTACT.phone}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-600">Email</dt>
              <dd className="text-gray-900">{CONTACT.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-600">LINE</dt>
              <dd className="text-gray-900">{CONTACT.line}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-gray-600">IG</dt>
              <dd className="text-gray-900">{CONTACT.ig}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { title: "只做原味蛋塔", desc: "蛋塔目前僅提供原味，口味專注、品質穩定。" },
          { title: "可冷凍宅配／自取", desc: "依實際供應方式為準，建議先私訊確認。" },
          { title: "聚會、團購、預訂", desc: "可提前預訂數量，方便安排取貨時間。" },
        ].map((it) => (
          <div key={it.title} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="text-base font-bold text-gray-900">{it.title}</div>
            <p className="mt-2 text-sm text-gray-700">{it.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}