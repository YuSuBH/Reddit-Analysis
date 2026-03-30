"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { TrendPoint } from "@/types";

type ChartsProps = {
  points: TrendPoint[];
};

export default function Charts({ points }: Readonly<ChartsProps>) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-semibold text-[#1a1a1b]">Post Trend</h2>
      <div className="h-70 rounded-2xl border border-[#ccc] bg-white p-3 shadow-[0_4px_14px_rgba(26,26,27,0.06)]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={points}
            margin={{ top: 12, right: 8, left: -20, bottom: 0 }}
          >
            <XAxis
              dataKey="label"
              stroke="#6b6f74"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              allowDecimals={false}
              stroke="#6b6f74"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{
                borderRadius: 12,
                borderColor: "#ccc",
                backgroundColor: "#fff",
              }}
              labelStyle={{ color: "#1a1a1b", fontWeight: 700 }}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#ff4500"
              strokeWidth={3}
              dot={{ r: 3, fill: "#ff4500" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
