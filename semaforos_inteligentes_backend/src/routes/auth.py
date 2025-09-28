from flask import Blueprint, request, jsonify, session
from functools import wraps
import hashlib

auth_bp = Blueprint('auth', __name__)

# Usuarios simulados para el prototipo (en producción esto estaría en una base de datos)
USERS = {
    'admin': {
        'password_hash': hashlib.sha256('admin123'.encode()).hexdigest(),
        'role': 'administrator'
    },
    'operator': {
        'password_hash': hashlib.sha256('operator123'.encode()).hexdigest(),
        'role': 'operator'
    }
}

def require_auth(f):
    """Decorador para requerir autenticación"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Autenticación requerida'}), 401
        return f(*args, **kwargs)
    return decorated_function

def validate_input(data, required_fields):
    """Validación de entrada para prevenir inyecciones"""
    if not data:
        return False, "No se proporcionaron datos"
    
    for field in required_fields:
        if field not in data:
            return False, f"Campo requerido faltante: {field}"
        
        # Validación básica de longitud
        if len(str(data[field])) > 100:
            return False, f"Campo {field} excede la longitud máxima"
        
        # Validación de caracteres peligrosos
        dangerous_chars = ['<', '>', '"', "'", '&', ';', '(', ')', '|', '`']
        if any(char in str(data[field]) for char in dangerous_chars):
            return False, f"Campo {field} contiene caracteres no permitidos"
    
    return True, "Válido"

@auth_bp.route('/login', methods=['POST'])
def login():
    """Endpoint de autenticación"""
    try:
        data = request.get_json()
        
        # Validación de entrada
        is_valid, message = validate_input(data, ['username', 'password'])
        if not is_valid:
            return jsonify({'error': message}), 400
        
        username = data.get('username', '').strip()
        password = data.get('password', '')
        
        # Verificar credenciales
        if username in USERS:
            password_hash = hashlib.sha256(password.encode()).hexdigest()
            if USERS[username]['password_hash'] == password_hash:
                session['user_id'] = username
                session['role'] = USERS[username]['role']
                return jsonify({
                    'message': 'Autenticación exitosa',
                    'user': username,
                    'role': USERS[username]['role']
                }), 200
        
        return jsonify({'error': 'Credenciales inválidas'}), 401
        
    except Exception as e:
        # Log del error (en producción se usaría un logger apropiado)
        print(f"Error en login: {str(e)}")
        return jsonify({'error': 'Error interno del servidor'}), 500

@auth_bp.route('/logout', methods=['POST'])
def logout():
    """Endpoint para cerrar sesión"""
    session.clear()
    return jsonify({'message': 'Sesión cerrada exitosamente'}), 200

@auth_bp.route('/status', methods=['GET'])
def auth_status():
    """Verificar estado de autenticación"""
    if 'user_id' in session:
        return jsonify({
            'authenticated': True,
            'user': session['user_id'],
            'role': session.get('role', 'unknown')
        }), 200
    else:
        return jsonify({'authenticated': False}), 200

@auth_bp.route('/protected-test', methods=['GET'])
@require_auth
def protected_test():
    """Endpoint de prueba protegido"""
    return jsonify({
        'message': 'Acceso autorizado',
        'user': session['user_id'],
        'role': session['role']
    }), 200

