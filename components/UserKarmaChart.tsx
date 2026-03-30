"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { KarmaTrendPoint } from "@/types";

type UserKarmaChartProps = {
  points: KarmaTrendPoint[];
};

export default function UserKarmaChart({
  points,
}: Readonly<UserKarmaChartProps>) {
  if (points.length === 0) {
    return (
      <section className="space-y-3">
        <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
          Karma trends
        </h2>
        <div className="panel motion-enter rounded-xl p-6 text-center">
          <p className="text-sm text-[#586272]">
            Not enough recent activity to calculate karma trends.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-3">
      <h2 className="font-display text-lg font-semibold text-[#1a1a1b]">
        Karma trends
      </h2>
      <div className="panel motion-enter h-72 rounded-2xl p-3">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={points}
            margin={{ top: 12, right: 8, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5ebf2" />
            <XAxis
              dataKey="label"
              stroke="#6b6f74"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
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
              dataKey="karma"
              stroke="#ff4500"
              strokeWidth={3}
              dot={{ r: 3, fill: "#ff4500" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
