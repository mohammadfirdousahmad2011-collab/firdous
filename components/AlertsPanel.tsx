
import React from 'react';
import { type Alert, AlertCategory } from '../types';
import { ShieldExclamationIcon } from './icons/ShieldExclamationIcon';
import { TrashIcon } from './icons/TrashIcon';

const AlertItem: React.FC<{ alert: Alert }> = ({ alert }) => {
  const isVirus = alert.category === AlertCategory.Virus;
  const iconBgColor = isVirus ? 'bg-red-500/20' : 'bg-orange-500/20';
  const iconColor = isVirus ? 'text-red-400' : 'text-orange-400';
  const titleColor = isVirus ? 'text-red-300' : 'text-orange-300';
  const Icon = isVirus ? ShieldExclamationIcon : TrashIcon;

  return (
    <li className="flex items-start space-x-4 p-3 hover:bg-gray-700/50 rounded-md transition-colors duration-200">
      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${iconBgColor} ${iconColor}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-baseline">
            <h3 className={`font-semibold ${titleColor}`}>{alert.title}</h3>
            <p className="text-xs text-gray-500">{alert.timestamp}</p>
        </div>
        <p className="text-sm text-gray-400 mt-1">{alert.description}</p>
      </div>
    </li>
  );
};

export const AlertsPanel: React.FC<{ alerts: Alert[] }> = ({ alerts }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 shadow-2xl border border-gray-700 h-[32rem] flex flex-col">
      <h2 className="text-xl font-semibold mb-4 text-cyan-300">Real-time Alerts</h2>
      <div className="flex-grow overflow-y-auto pr-2 -mr-2">
        {alerts.length > 0 ? (
          <ul className="space-y-2">
            {alerts.map((alert) => (
              <AlertItem key={alert.id} alert={alert} />
            ))}
          </ul>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No new alerts.</p>
          </div>
        )}
      </div>
    </div>
  );
};
