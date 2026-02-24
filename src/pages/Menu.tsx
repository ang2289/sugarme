import React from "react";
export default function Menu() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-extrabold text-gray-900">甜點／菜單</h1>
        <p className="mt-2 text-gray-700">
          目前主打：<span className="font-semibold text-orange-700">超大葡式蛋塔（原味）</span>。
          其它甜點依當日供應為準，請先私訊詢問。
        </p>
        <div className="mt-4 rounded-2xl border bg-white p-4 text-sm text-gray-700">
          營業時間以公告／私訊為準，來店前請先 LINE 或 IG 詢問確認。
        </div>
      </header>

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-orange-700">主打商品</div>
          <h2 className="mt-2 text-xl font-extrabold text-gray-900">超大葡式蛋塔（原味）</h2>
          <p className="mt-3 text-sm text-gray-700">
            外皮香酥、內餡濃郁滑順。口味目前僅提供原味，專注把一款做到最好。
          </p>

          <ul className="mt-4 space-y-2 text-sm text-gray-700">
            <li>• 口味：原味</li>
            <li>• 取貨／配送：依當下公告或私訊確認</li>
            <li>• 建議：可先預訂，避免撲空</li>
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 transition"
              href={`https://line.me/R/ti/p/${encodeURIComponent("@937plvkq")}`}
              target="_blank"
              rel="noreferrer"
            >
              LINE 詢問價格／預訂
            </a>
            <a
              className="rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-700 hover:bg-orange-50 transition"
              href="https://www.instagram.com/SUGARME_DESSERT/"
              target="_blank"
              rel="noreferrer"
            >
              IG 私訊詢問
            </a>
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <div className="text-sm font-semibold text-gray-900">當日供應說明</div>
          <p className="mt-3 text-sm text-gray-700">
            由於目前開店狀態較彈性，網站不提供固定營業時間與固定品項表。
            建議以 IG / LINE 最新公告為準，或直接私訊詢問今日甜點與可取貨時間。
          </p>

          <div className="mt-4 rounded-2xl bg-orange-50 p-4 text-sm text-orange-900">
            小提醒：若要大量訂購／團購／聚會需求，請提早私訊，方便安排製作與取貨。
          </div>
        </div>
      </section>
    </div>
  );
}