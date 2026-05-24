"use client";

import { DollarSign, ShoppingBag, TrendingUp, Users } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { salesData } from "@/lib/mockData";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/StoreContext";

function StatCard({ title, value, change, icon: Icon, trend }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-500">{title}</h3>
        <div className={cn(
          "p-2 rounded-lg",
          trend === 'up' ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        <span className={cn(
          "text-sm font-medium",
          trend === 'up' ? "text-emerald-600" : "text-rose-600"
        )}>
          {change}
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { orders } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
        <div className="flex gap-3">
          <select className="bg-white border border-slate-200 text-sm rounded-lg px-3 py-2 text-slate-700 outline-none focus:ring-2 focus:ring-blue-500/50">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="₹3,618,551" change="+20.1%" icon={DollarSign} trend="up" />
        <StatCard title="Total Sales" value="1,234" change="+15% from last month" icon={ShoppingBag} trend="up" />
        <StatCard title="Active Customers" value="8,921" change="+4.3%" icon={Users} trend="up" />
        <StatCard title="Conversion Rate" value="3.24%" change="-0.4%" icon={TrendingUp} trend="down" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-6">Revenue Overview</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-slate-900">Recent Orders</h2>
            <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</button>
          </div>
          <div className="space-y-5">
            {orders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900">{order.customer}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{order.id} • {order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-900">{order.total}</p>
                  <span className={cn(
                    "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium mt-1",
                    order.status === 'Completed' ? "bg-emerald-100 text-emerald-700" :
                    order.status === 'Processing' ? "bg-blue-100 text-blue-700" :
                    "bg-amber-100 text-amber-700"
                  )}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
