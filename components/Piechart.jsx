import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const GRAYS = ["#000000", "#1a1a1a", "#2e2e2e"];

const Piechart = () => {
  //   const data = useMemo(() => TOKEN_ALLOCATION, []);
  const data = [
    { name: "Burn", value: 50 },
    { name: "Presale", value: 33.5 },
    { name: "Lp", value: 16.5 },
  ];
  return (
    <div className="h-[600px] w-full">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={160}
            innerRadius={95}
            color="white"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={GRAYS[index % GRAYS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value}%`, name]}
            labelStyle={{ color: "white" }}
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "8px",
              color: "black",
              fontSize: "14px",
              padding: "12px",
            }}
            itemStyle={{ color: "white" }}
            cursor={{ fill: "rgba(255,255,255,0.1)" }}
          />
          <Legend
            wrapperStyle={{
              color: "white",
              fontSize: "16px",
              fontWeight: "400",
            }}
            iconType="square"
            formatter={(value) => (
              <span className="ml-1" style={{ color: "black" }}>
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Piechart;
