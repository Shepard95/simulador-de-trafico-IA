from flask import Blueprint, jsonify, request
import time
import random
from datetime import datetime
from src.routes.auth import require_auth, validate_input

simulation_bp = Blueprint('simulation', __name__)

# Estado global de la simulación
simulation_state = {
    'is_running': False,
    'scenario': 'light_traffic',
    'intersection_state': {
        'north_south': 'green',
        'east_west': 'red',
        'last_change': time.time()
    },
    'metrics': {
        'vehicles_processed': 0,
        'average_wait_time': 0.0,
        'congestion_level': 'low'
    },
    'traffic_data': {
        'north_approach': 0,
        'south_approach': 0,
        'east_approach': 0,
        'west_approach': 0
    }
}

def update_simulation_state():
    """Actualiza el estado de la simulación basado en el tiempo transcurrido"""
    current_time = time.time()
    time_since_change = current_time - simulation_state['intersection_state']['last_change']
    
    # Cambiar semáforos cada 30 segundos (simulado)
    if time_since_change > 30:
        if simulation_state['intersection_state']['north_south'] == 'green':
            simulation_state['intersection_state']['north_south'] = 'red'
            simulation_state['intersection_state']['east_west'] = 'green'
        else:
            simulation_state['intersection_state']['north_south'] = 'green'
            simulation_state['intersection_state']['east_west'] = 'red'
        
        simulation_state['intersection_state']['last_change'] = current_time
    
    # Simular datos de tráfico basados en el escenario
    if simulation_state['is_running']:
        scenario = simulation_state['scenario']
        if scenario == 'light_traffic':
            base_traffic = 5
            congestion = 'low'
        elif scenario == 'heavy_traffic':
            base_traffic = 20
            congestion = 'high'
        else:
            base_traffic = 10
            congestion = 'medium'
        
        # Generar datos aleatorios de tráfico
        simulation_state['traffic_data'] = {
            'north_approach': random.randint(0, base_traffic),
            'south_approach': random.randint(0, base_traffic),
            'east_approach': random.randint(0, base_traffic),
            'west_approach': random.randint(0, base_traffic)
        }
        
        # Actualizar métricas
        simulation_state['metrics']['vehicles_processed'] += random.randint(1, 5)
        simulation_state['metrics']['average_wait_time'] = random.uniform(10, 60) if scenario == 'heavy_traffic' else random.uniform(5, 20)
        simulation_state['metrics']['congestion_level'] = congestion

@simulation_bp.route('/simulation/status', methods=['GET'])
def get_simulation_status():
    """Obtiene el estado actual de la simulación"""
    update_simulation_state()
    return jsonify(simulation_state)

@simulation_bp.route('/simulation/start', methods=['POST'])
def start_simulation():
    """Inicia la simulación"""
    simulation_state['is_running'] = True
    simulation_state['metrics']['vehicles_processed'] = 0
    return jsonify({'message': 'Simulación iniciada', 'status': 'running'})

@simulation_bp.route('/simulation/stop', methods=['POST'])
def stop_simulation():
    """Detiene la simulación"""
    simulation_state['is_running'] = False
    return jsonify({'message': 'Simulación detenida', 'status': 'stopped'})

@simulation_bp.route('/simulation/scenario', methods=['POST'])
def change_scenario():
    """Cambia el escenario de tráfico"""
    try:
        data = request.json
        
        # Validación de entrada
        is_valid, message = validate_input(data, ['scenario'])
        if not is_valid:
            return jsonify({'error': message}), 400
        
        scenario = data.get('scenario', 'light_traffic')
        
        # Lista blanca de escenarios válidos
        valid_scenarios = ['light_traffic', 'heavy_traffic', 'medium_traffic']
        if scenario not in valid_scenarios:
            return jsonify({'error': 'Escenario no válido'}), 400
        
        simulation_state['scenario'] = scenario
        # Reiniciar métricas al cambiar escenario
        simulation_state['metrics']['vehicles_processed'] = 0
        return jsonify({'message': f'Escenario cambiado a {scenario}', 'scenario': scenario})
        
    except Exception as e:
        print(f"Error en change_scenario: {str(e)}")
        return jsonify({'error': 'Error interno del servidor'}), 500

@simulation_bp.route('/simulation/metrics', methods=['GET'])
def get_metrics():
    """Obtiene las métricas de desempeño actuales"""
    update_simulation_state()
    return jsonify(simulation_state['metrics'])

