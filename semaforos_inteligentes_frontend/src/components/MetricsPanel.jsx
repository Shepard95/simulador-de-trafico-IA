import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const MetricsPanel = ({ metrics }) => {
  const getCongestionColor = (level) => {
    switch (level) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Vehículos Procesados</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.vehicles_processed}</div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Tiempo de Espera Promedio</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{metrics.average_wait_time?.toFixed(1)}s</div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Nivel de Congestión</CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`text-2xl font-bold capitalize ${getCongestionColor(metrics.congestion_level)}`}>
            {metrics.congestion_level}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MetricsPanel;

