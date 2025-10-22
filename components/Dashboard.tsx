
import React, { useState, useEffect } from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

const StatusWidget: React.FC<{ title: string; value: string; status: 'ok' | 'warning' | 'danger'; children: React.ReactNode }> = ({ title, value, status, children }) => {
    const statusColor = {
        ok: 'text-green-400',
        warning: 'text-yellow-400',
        danger: 'text-red-400',
    }[status];

    return (
        <div className="bg-gray-800/70 p-4 rounded-lg flex items-center">
            <div className={`mr-4 p-2 bg-gray-700 rounded-full ${statusColor}`}>
                {children}
            </div>
            <div>
                <p className="text-sm text-gray-400">{title}</p>
                <p className={`font-bold text-lg ${statusColor}`}>{value}</p>
            </div>
        </div>
    );
};

export const Dashboard: React.FC = () => {
  const [cpuUsage, setCpuUsage] = useState(0);
  const [memoryUsage, setMemoryUsage] = useState(0);

  useEffect(() => {
    const updateUsage = () => {
      setCpuUsage(Math.floor(Math.random() * (25 - 5 + 1) + 5));
      setMemoryUsage(Math.floor(Math.random() * (60 - 30 + 1) + 30));
    };
    updateUsage();
    const intervalId = setInterval(updateUsage, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700">
      <h2 className="text-xl font-semibold mb-4 text-cyan-300">System Status</h2>
      <div className="space-y-4">
        <StatusWidget title="Security" value="Protected" status="ok">
            <ShieldCheckIcon className="w-6 h-6" />
        </StatusWidget>
        <StatusWidget title="CPU Usage" value={`${cpuUsage}%`} status={cpuUsage > 80 ? 'warning' : 'ok'}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V4m0 16v-2M8 8l2-2 2 2 2-2 2 2M12 18.5l-2-2-2 2-2-2-2 2M16 8l-2-2-2 2-2-2-2 2" /></svg>
        </StatusWidget>
        <StatusWidget title="Memory Usage" value={`${memoryUsage}%`} status={memoryUsage > 85 ? 'danger' : 'ok'}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" /></svg>
        </StatusWidget>
      </div>
    </div>
  );
};
