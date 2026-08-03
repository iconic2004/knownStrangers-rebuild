"use client";

import { useState } from "react";

export default function ProductTabs({
  description = "",
  details = [],
  washcare = [],
  shipping = [],
  sizeChart = [],
  sizeChartImage = "/images/size-chart.jpg",
  isOversized = false,
}) {
  const tabs = [
    {
      id: "description",
      label: "Description",
    },
    {
      id: "details",
      label: "Details",
    },
    {
      id: "sizeChart",
      label: "Size Chart",
    },
    {
      id: "shipping",
      label: "Shipping",
    },
  ];

  const [activeTab, setActiveTab] = useState("description");

  return (
    <section className="mt-10 rounded-[15px] border border-neutral-200 bg-black/6 p-6 overflow-hidden">

      {/* Tabs */}

      <div className="flex gap-8 border-b border-neutral-200">

        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              relative
              pb-4
              text-[15px]
              font-medium
              transition-colors
              duration-300

              ${
                activeTab === tab.id
                  ? "text-black"
                  : "text-neutral-500 hover:text-black"
              }
            `}
          >
            {tab.label}

            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-black" />
            )}
          </button>
        ))}

      </div>

      {/* Content */}

      <div className="pt-6">

        {activeTab === "description" && (
          <p className="max-w-xl text-[12px] text-black leading-8 ">
            {description}
          </p>
        )}

        {activeTab === "details" && (
          <ul className="space-y-3">

            {details.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-[12px] text-black "
              >
                <span className="h-1.5 w-1.5 rounded-full bg-black" />

                {item}
              </li>
            ))}

            <div className="mt-8 border-t border-neutral-200 pt-6">

              <h4 className="mb-4 text-[12px] text-black font-semibold tracking-[-0.03em]">
                Wash Care
              </h4>

              <ul className="space-y-3">

                {washcare.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-[12px] text-black "
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-black" />

                    {item}
                  </li>
                ))}

              </ul>

            </div>

          </ul>
        )}

        {activeTab === "shipping" && (
          <ul className="space-y-3">

            {shipping.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-[12px] text-black"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-black" />

                {item}
              </li>
            ))}

          </ul>
        )}

        {activeTab === "sizeChart" && (
          <div>
            {sizeChartImage ? (
              <div className="space-y-3">
                <img
                  src={sizeChartImage}
                  alt="Size chart"
                  className="max-w-full h-auto rounded-md"
                />

                {isOversized && (
                  <p className="text-sm text-neutral-600">
                    Order one size smaller than your regular size
                  </p>
                )}
              </div>
            ) : (
              <ul className="space-y-3">
                {sizeChart.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-[15px] text-neutral-600"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-black" />

                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

      </div>

    </section>
  );
}
