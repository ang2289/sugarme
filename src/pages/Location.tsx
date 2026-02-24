import React from "react";
export default function Location() {
  const address = "基隆市七堵區南興路4號1樓";
  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=%E5%9F%BA%E9%9A%86%E5%B8%82%E4%B8%83%E5%A0%B5%E5%8D%80%E5%8D%97%E8%88%88%E8%B7%AF4%E8%99%9F";

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-extrabold text-gray-900">門市資訊</h1>
        <p className="mt-2 text-gray-700">地址：{address}</p>
        <div className="mt-4 rounded-2xl border bg-white p-4 text-sm text-gray-700">
          營業時間以公告／私訊為準，來店前請先 LINE 或 IG 詢問確認。
        </div>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">聯絡方式</div>
          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>電話：02-24551272</li>
            <li>Email：sugarme.shuguomi@gmail.com</li>
            <li>LINE：@937plvkq</li>
            <li>IG：SUGARME_DESSERT</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 transition"
              href={mapLink}
              target="_blank"
              rel="noreferrer"
            >
              開啟 Google 地圖導航
            </a>
            <a
              className="rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-50 transition"
              href={`https://line.me/R/ti/p/${encodeURIComponent("@937plvkq")}`}
              target="_blank"
              rel="noreferrer"
            >
              LINE 詢問
            </a>
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">地圖</div>
          <p className="mt-3 text-sm text-gray-700">
            點擊下方按鈕開啟地圖後，可直接使用手機導航前往。
          </p>
          <div className="mt-5">
            <a
              className="inline-flex rounded-2xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-900 hover:bg-orange-100 transition"
              href={mapLink}
              target="_blank"
              rel="noreferrer"
            >
              Google Maps：{address}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}