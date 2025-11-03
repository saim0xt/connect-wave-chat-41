import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface PriceChartProps {
  items: any[];
}

export function PriceChart({ items }: PriceChartProps) {
  // Generate sample data for overall price trends
  const data = [
    { date: 'Jan', avgPrice: 45.2 },
    { date: 'Feb', avgPrice: 42.8 },
    { date: 'Mar', avgPrice: 41.5 },
    { date: 'Apr', avgPrice: 39.9 },
    { date: 'May', avgPrice: 38.2 },
    { date: 'Jun', avgPrice: 37.5 },
  ];

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="avgPrice"
          stroke="#2563eb"
          strokeWidth={2}
          name="Average Price"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
