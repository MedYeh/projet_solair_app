
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { FinancingSource } from '../types';

interface PieChartComponentProps {
    data: FinancingSource[];
}

const CustomTooltip: React.FC<any> = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-700 p-2 border border-slate-600 rounded-md shadow-lg">
                <p className="text-white font-semibold">{`${payload[0].name} : ${payload[0].value.toFixed(1)}%`}</p>
            </div>
        );
    }
    return null;
};


const PieChartComponent: React.FC<PieChartComponentProps> = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius="80%"
                    fill="#8884d8"
                    dataKey="percentage"
                    nameKey="name"
                >
                    {data.map((entry) => (
                        <Cell key={`cell-${entry.id}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(value) => <span className="text-slate-300">{value}</span>}/>
            </PieChart>
        </ResponsiveContainer>
    );
};

export default PieChartComponent;
