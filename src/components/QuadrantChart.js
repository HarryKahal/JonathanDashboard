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
  { name: "Jeff & Jonathan", price: 150, rating: 3.8 },
  { name: "Hotel A", price: 125, rating: 4.2 },
  { name: "Hotel B", price: 200, rating: 4.0 },
  { name: "Hotel C", price: 250, rating: 4.5 },
  { name: "Hotel D", price: 12, rating: 3.9 },
];

export default function QuadrantChart({ currentWeek }) {
  const [data, setData] = useState(initialData);
  const [yourHotel, setYourHotel] = useState([]);
  const [competitorsData, setCompetitorsData] = useState([]);

  useEffect(() => {
    setData(shuffleArray(initialData));
  }, [currentWeek]);

  useEffect(() => {
    setYourHotel(data.filter((d) => d.name === "Jeff & Jonathan"));
    setCompetitorsData(data.filter((d) => d.name !== "Jeff & Jonathan"));
  }, [data]);

  const priceMid = 150;
  const ratingMid = 2.5;

  return (
    <ResponsiveContainer width="100%" height={400}>
      <ScatterChart>
        <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
        <XAxis type="number" dataKey="price" name="Price" stroke="#555" />
        <YAxis type="number" dataKey="rating" name="Rating" stroke="#555" />
        <Tooltip
          cursor={{ strokeDasharray: "3 3" }}
          formatter={(value, name, props) => {
            const { name: hotelName } = props.payload;
            return [`${hotelName} [${name}: ${value}]`];
          }}
        />
        <ReferenceLine x={priceMid} stroke="red" />
        <ReferenceLine y={ratingMid} stroke="red" />
        <Scatter
          name="Jeff & Jonathan"
          data={yourHotel}
          fill="blue"
          shape="star"
        />
        <Scatter
          name="Competitors"
          data={competitorsData}
          fill="green"
        />
      </ScatterChart>
    </ResponsiveContainer>
  );
}
