import React from 'react';

const TrafficLight = ({ direction, state }) => {
  const getColor = (lightType) => {
    if (state === 'green' && lightType === 'green') return 'bg-green-500';
    if (state === 'yellow' && lightType === 'yellow') return 'bg-yellow-500';
    if (state === 'red' && lightType === 'red') return 'bg-red-500';
    return 'bg-gray-300';
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className="text-sm font-medium text-gray-700">{direction}</div>
      <div className="bg-black p-2 rounded-lg">
        <div className={`w-6 h-6 rounded-full mb-1 ${getColor('red')}`}></div>
        <div className={`w-6 h-6 rounded-full mb-1 ${getColor('yellow')}`}></div>
        <div className={`w-6 h-6 rounded-full ${getColor('green')}`}></div>
      </div>
    </div>
  );
};

export default TrafficLight;

