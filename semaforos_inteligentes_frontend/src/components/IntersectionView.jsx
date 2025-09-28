import React from 'react';
import TrafficLight from './TrafficLight';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const IntersectionView = ({ intersectionState, trafficData }) => {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Vista de Intersección</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden">
          {/* Calles */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Calle horizontal */}
            <div className="absolute w-full h-16 bg-gray-400 border-t-2 border-b-2 border-yellow-400"></div>
            {/* Calle vertical */}
            <div className="absolute h-full w-16 bg-gray-400 border-l-2 border-r-2 border-yellow-400"></div>
          </div>
          
          {/* Semáforos */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
            <TrafficLight direction="Norte" state={intersectionState.north_south} />
          </div>
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
            <TrafficLight direction="Sur" state={intersectionState.north_south} />
          </div>
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
            <TrafficLight direction="Oeste" state={intersectionState.east_west} />
          </div>
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
            <TrafficLight direction="Este" state={intersectionState.east_west} />
          </div>
          
          {/* Contadores de vehículos */}
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs">
            {trafficData.north_approach} veh.
          </div>
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded text-xs">
            {trafficData.south_approach} veh.
          </div>
          <div className="absolute left-16 top-1/2 transform -translate-y-1/2 bg-white px-2 py-1 rounded text-xs">
            {trafficData.west_approach} veh.
          </div>
          <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-white px-2 py-1 rounded text-xs">
            {trafficData.east_approach} veh.
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default IntersectionView;

