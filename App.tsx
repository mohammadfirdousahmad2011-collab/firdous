
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { AlertsPanel } from './components/AlertsPanel';
import { AssistantChat } from './components/AssistantChat';
import { type Alert, AlertCategory } from './types';

const generateRandomAlert = (): Alert => {
  const isVirus = Math.random() > 0.5;
  const importantApps = ['Photoshop.exe', 'VSCode.exe', 'Chrome.exe', 'Blender.exe', 'Steam.exe'];
  const viruses = ['Trojan.Win32/Wacatac', 'Ransom.Wannacry', 'Adware.Generic.123', 'Spy.ZBot.W'];
  
  if (isVirus) {
    return {
      id: Date.now(),
      category: AlertCategory.Virus,
      title: 'Virus Detected!',
      description: `Threat found: ${viruses[Math.floor(Math.random() * viruses.length)]}. Action required immediately.`,
      timestamp: new Date().toLocaleTimeString(),
    };
  } else {
    return {
      id: Date.now(),
      category: AlertCategory.AppDeletion,
      title: 'Important App Deleted',
      description: `${importantApps[Math.floor(Math.random() * importantApps.length)]} was uninstalled.`,
      timestamp: new Date().toLocaleTimeString(),
    };
  }
};

const App: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      category: AlertCategory.Virus,
      title: 'Initial Scan Complete',
      description: 'System is clean. Real-time protection is active.',
      timestamp: new Date(Date.now() - 60000).toLocaleTimeString(),
    },
  ]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setAlerts(prevAlerts => [generateRandomAlert(), ...prevAlerts.slice(0, 19)]);
    }, 15000); // Add a new simulated alert every 15 seconds

    return () => clearInterval(intervalId);
  }, []);


  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          
          <div className="lg:col-span-1 space-y-6 lg:space-y-8">
            <Dashboard />
            <AlertsPanel alerts={alerts} />
          </div>

          <div className="lg:col-span-2">
            <AssistantChat />
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
