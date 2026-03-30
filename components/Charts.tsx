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
      <h2 className="text-lg font-semibold text-zinc-900">Post Trend</h2>
      <div className="h-70 rounded-xl border border-zinc-200 bg-white p-3 shadow-sm">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={points}
            margin={{ top: 12, right: 8, left: -20, bottom: 0 }}
          >
            <XAxis
              dataKey="label"
              stroke="#52525b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              allowDecimals={false}
              stroke="#52525b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              contentStyle={{ borderRadius: 10, borderColor: "#d4d4d8" }}
              labelStyle={{ color: "#09090b", fontWeight: 600 }}
            />
            <Line
              type="monotone"
              dataKey="count"
              stroke="#18181b"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
