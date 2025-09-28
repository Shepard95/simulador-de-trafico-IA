
import React, { useState, useEffect } from 'react';
import IntersectionView from './components/IntersectionView';
import MetricsPanel from './components/MetricsPanel';
import ControlPanel from './components/ControlPanel';
import Login from './components/Login';
import './App.css';

const API_BASE_URL = 'http://localhost:5001/api';

function App() {
  const [simulationData, setSimulationData] = useState({
    is_running: false,
    scenario: 'light_traffic',
    intersection_state: {
      north_south: 'green',
      east_west: 'red'
    },
    metrics: {
      vehicles_processed: 0,
      average_wait_time: 0.0,
      congestion_level: 'low'
    },
    traffic_data: {
      north_approach: 0,
      south_approach: 0,
      east_approach: 0,
      west_approach: 0
    }
  });
  const [user, setUser] = useState(null); // {name, role}
  const [authChecked, setAuthChecked] = useState(false);
  const [error, setError] = useState('');
  // Verificar sesión activa al cargar
  useEffect(() => {
    fetch(`${API_BASE_URL}/auth/status`, {
      credentials: 'include',
    })
      .then(res => res.json())
      .then(data => {
        if (data.authenticated) {
          setUser({ name: data.user, role: data.role });
        }
        setAuthChecked(true);
      })
      .catch(() => setAuthChecked(true));
  }, []);

  // Cerrar sesión
  const handleLogout = async () => {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    setUser(null);
    setError('');
  };

  // Al iniciar sesión
  const handleLogin = (name, role) => {
    setUser({ name, role });
    setError('');
  };

  // Función para obtener el estado de la simulación
  const fetchSimulationStatus = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/simulation/status`);
      if (response.ok) {
        const data = await response.json();
        setSimulationData(data);
      }
    } catch (error) {
      console.error('Error fetching simulation status:', error);
    }
  };

  // Función para iniciar la simulación
  const startSimulation = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/simulation/start`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        fetchSimulationStatus();
      }
    } catch (error) {
      console.error('Error starting simulation:', error);
    }
  };

  // Función para detener la simulación
  const stopSimulation = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/simulation/stop`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.ok) {
        fetchSimulationStatus();
      }
    } catch (error) {
      console.error('Error stopping simulation:', error);
    }
  };

  // Función para cambiar el escenario
  const changeScenario = async (scenario) => {
    try {
      const response = await fetch(`${API_BASE_URL}/simulation/scenario`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ scenario }),
      });
      if (response.ok) {
        fetchSimulationStatus();
      }
    } catch (error) {
      console.error('Error changing scenario:', error);
    }
  };

  // Efecto para actualizar el estado cada 2 segundos cuando la simulación está corriendo
  useEffect(() => {
    if (!user) return;
    const interval = setInterval(() => {
      if (simulationData.is_running) {
        fetchSimulationStatus();
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [simulationData.is_running, user]);

  // Cargar estado inicial solo si autenticado
  useEffect(() => {
    if (user) fetchSimulationStatus();
  }, [user]);

  if (!authChecked) {
    return <div className="text-center p-8">Cargando...</div>;
  }

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-gray-900 to-blue-900">
      <header className="w-full py-8 flex flex-col items-center bg-black bg-opacity-80 shadow-lg">
        <h1 className="text-3xl font-bold text-blue-400 tracking-wide mb-1">Sistema de Semáforos Inteligentes</h1>
        <span className="text-gray-300 text-sm">Prototipo de simulación con control adaptativo basado en IA</span>
        <div className="flex gap-4 items-center mt-4">
          <span className="text-sm text-blue-200 font-semibold bg-gray-800 bg-opacity-80 px-3 py-1 rounded shadow">
            {user.role === 'administrator' ? 'Administrador' : 'Operador'}: {user.name}
          </span>
          <button onClick={handleLogout} className="px-3 py-1 rounded bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold shadow transition">Cerrar sesión</button>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 space-y-8 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-xl bg-gray-900 bg-opacity-80 shadow-xl p-6">
              <IntersectionView 
                intersectionState={simulationData.intersection_state}
                trafficData={simulationData.traffic_data}
              />
            </div>
            <div className="rounded-xl bg-gray-900 bg-opacity-80 shadow-xl p-6">
              <MetricsPanel metrics={simulationData.metrics} />
            </div>
          </div>
          <div>
            <div className="rounded-xl bg-gray-900 bg-opacity-90 shadow-2xl p-6 max-w-xl w-full mx-auto">
              <ControlPanel
                isRunning={simulationData.is_running}
                scenario={simulationData.scenario}
                onStartSimulation={startSimulation}
                onStopSimulation={stopSimulation}
                onChangeScenario={changeScenario}
                userRole={user.role}
              />
            </div>
          </div>
        </div>
      </main>
      <footer className="w-full py-4 text-center text-gray-500 text-xs bg-black bg-opacity-70 border-t border-gray-800 mt-8">
        &copy; {new Date().getFullYear()} Semáforos Inteligentes. Todos los derechos reservados.
      </footer>
    </div>
  );
}

export default App;
