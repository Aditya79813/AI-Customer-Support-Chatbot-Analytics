import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { TrendingUp, MessageSquare, ShieldCheck, Activity } from 'lucide-react';
import axios from 'axios';

const COLORS = ['#6366f1', '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e', '#f97316'];

const Dashboard = () => {
    const [data, setData] = useState({ intents: [], sentiments: [], totalQueries: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/analytics');
                setData(response.data);
            } catch (error) {
                console.error('Error fetching analytics:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 5000); // Auto-refresh every 5s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col gap-6">
            <div className="dashboard-grid">
                <div className="glass-card stat-card">
                    <MessageSquare className="mx-auto mb-2 text-primary" size={24} />
                    <div className="stat-value">{data.totalQueries}</div>
                    <div className="stat-label">Total Queries</div>
                </div>
                <div className="glass-card stat-card">
                    <TrendingUp className="mx-auto mb-2 text-pink-500" size={24} />
                    <div className="stat-value">{data.intents.length > 0 ? data.intents[0].name : 'N/A'}</div>
                    <div className="stat-label">Top Paint Point</div>
                </div>
                <div className="glass-card stat-card">
                    <Activity className="mx-auto mb-2 text-green-500" size={24} />
                    <div className="stat-value">Active</div>
                    <div className="stat-label">AI Status</div>
                </div>
            </div>

            <div className="dashboard-grid">
                <div className="glass-card">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Activity size={20} className="text-primary" /> Most Common Issues
                    </h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data.intents}>
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card">
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <ShieldCheck size={20} className="text-pink-500" /> Customer Sentiment
                    </h3>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data.sentiments}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.sentiments.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
