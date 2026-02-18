import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { shuffleArray } from "../utils/mockData";
import { useEffect, useState } from "react";

const initialData = [
  { name: "Your Hotel", price: 150, rating: 3.8 },
  { name: "Comp A", price: 125, rating: 4.2 },
  { name: "Comp B", price: 200, rating: 4.0 },
  { name: "Comp C", price: 250, rating: 4.5 },
  { name: "Comp D", price: 12, rating: 3.9 },
];

export default function QuadrantChart({ currentWeek }) {
  const [data, setData] = useState(initialData);
  const [yourHotel, setYourHotel] = useState([]);
  const [competitorsData, setCompetitorsData] = useState([]);

  useEffect(() => {
    setData(shuffleArray(initialData));
  }, [currentWeek]);

  useEffect(() => {
    setYourHotel(data.filter((d) => d.name === "Your Hotel"));
    setCompetitorsData(data.filter((d) => d.name !== "Your Hotel"));
  }, [data]);

  const priceMid = 150;
  const ratingMid = 2.5;

  return (
    <ResponsiveContainer width="100%" height={400}>
      <ScatterChart>
        <CartesianGrid />

        <XAxis type="number" dataKey="price" name="Price" domain={[0, 300]} />

        <YAxis type="number" dataKey="rating" name="Rating" domain={[0, 5]} />

        <Tooltip cursor={{ strokeDasharray: "3 3" }} />

        <ReferenceLine x={priceMid} stroke="black" />
        <ReferenceLine y={ratingMid} stroke="black" />

        <Scatter data={competitorsData} fill="#8884d8" />
        <Scatter data={yourHotel} fill="red" />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
