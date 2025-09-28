import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, Square } from 'lucide-react';

const ControlPanel = ({ 
  isRunning, 
  scenario, 
  onStartSimulation, 
  onStopSimulation, 
  onChangeScenario, 
  userRole
}) => {
  const scenarios = [
    { value: 'light_traffic', label: 'Tráfico Ligero' },
    { value: 'medium_traffic', label: 'Tráfico Medio' },
    { value: 'heavy_traffic', label: 'Tráfico Pesado' }
  ];

  const isAdmin = userRole === 'administrator';

  return (
    <Card>
      <CardHeader>
        <CardTitle>Panel de Control</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
  <div className="flex flex-wrap gap-2">
          <Button 
            onClick={isAdmin ? onStartSimulation : undefined} 
            disabled={!isAdmin || isRunning}
            className="flex items-center space-x-2"
            title={isAdmin ? '' : 'Solo el administrador puede iniciar la simulación'}
          >
            <Play className="w-4 h-4" />
            <span>Iniciar Simulación</span>
          </Button>
          <Button 
            onClick={isAdmin ? onStopSimulation : undefined} 
            disabled={!isAdmin || !isRunning}
            variant="destructive"
            className="flex items-center space-x-2"
            title={isAdmin ? '' : 'Solo el administrador puede detener la simulación'}
          >
            <Square className="w-4 h-4" />
            <span>Detener Simulación</span>
          </Button>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Escenario de Tráfico:</label>
          <Select value={scenario} onValueChange={isAdmin ? onChangeScenario : undefined} disabled={!isAdmin}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar escenario" />
            </SelectTrigger>
            <SelectContent>
              {scenarios.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!isAdmin && <div className="text-xs text-gray-500">Solo el administrador puede cambiar el escenario.</div>}
        </div>
        <div className="text-sm text-gray-600">
          Estado: <span className={`font-medium ${isRunning ? 'text-green-600' : 'text-red-600'}`}>
            {isRunning ? 'En ejecución' : 'Detenido'}
          </span>
        </div>
      </CardContent>
    </Card>
  );
};

export default ControlPanel;

