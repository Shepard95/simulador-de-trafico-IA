# Sistema de Semáforos Inteligentes - Prototipo

## Descripción

Este proyecto implementa un prototipo funcional del Sistema de Semáforos Inteligentes basado en Inteligencia Artificial para optimizar la gestión del tráfico vehicular en la ciudad de Copiapó. El prototipo representa la implementación del primer sprint de desarrollo, demostrando las capacidades fundamentales del sistema propuesto.

## Características Principales

- **Visualización en Tiempo Real**: Interfaz web interactiva que muestra el estado de intersecciones simuladas
- **Control de Simulación**: Capacidad para iniciar, detener y configurar diferentes escenarios de tráfico
- **Métricas de Desempeño**: Monitoreo de indicadores clave como tiempo de espera promedio y nivel de congestión
- **Seguridad Robusta**: Implementación de controles de seguridad basados en OWASP Top 10
- **Arquitectura Escalable**: Diseño modular preparado para escalamiento futuro

## Arquitectura

### Frontend
- **Tecnología**: React con JavaScript
- **Características**: Interfaz responsiva, componentes modulares, actualización en tiempo real
- **Puerto**: 5173 (desarrollo)

### Backend
- **Tecnología**: Flask (Python)
- **Características**: API RESTful, autenticación basada en sesiones, validación de entrada
- **Puerto**: 5001

### Base de Datos
- **Tecnología**: SQLite (para prototipo)
- **Uso**: Gestión de usuarios y persistencia de configuraciones

## Instalación y Ejecución

### Prerrequisitos
- Python 3.11+
- Node.js 22+
- pnpm

### Backend
```bash
cd semaforos_inteligentes_backend
source venv/bin/activate
pip install -r requirements.txt
python src/main.py
```

### Frontend
```bash
cd semaforos_inteligentes_frontend
pnpm install
pnpm run dev --host
```

## Uso del Sistema

### Credenciales de Acceso
- **Administrador**: usuario `admin`, contraseña `admin123`
- **Operador**: usuario `operator`, contraseña `operator123`

### Funcionalidades Disponibles
1. **Autenticación**: Acceso seguro al sistema con roles diferenciados
2. **Visualización de Intersección**: Vista gráfica del estado de semáforos y flujo vehicular
3. **Control de Simulación**: Botones para iniciar/detener la simulación
4. **Cambio de Escenarios**: Selector para alternar entre tráfico ligero, medio y pesado
5. **Métricas en Tiempo Real**: Panel con indicadores de desempeño actualizados

## Seguridad

El sistema implementa múltiples capas de seguridad:

- **Autenticación**: Sistema basado en sesiones con hash seguro de contraseñas
- **Validación de Entrada**: Sanitización exhaustiva para prevenir inyecciones
- **Control de Acceso**: Roles diferenciados con permisos específicos
- **CORS Configurado**: Restricción de orígenes autorizados
- **Manejo Seguro de Errores**: Prevención de filtración de información sensible

## Testing

### Casos de Prueba Implementados
- CP001: Autenticación exitosa
- CP002: Autenticación fallida
- CP003: Inicio de simulación
- CP004: Cambio de escenario
- CP005: Validación de entrada
- CP006: Visualización de métricas

### Ejecución de Pruebas
```bash
# Pruebas de API
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'

# Pruebas de seguridad
curl -X POST http://localhost:5001/api/simulation/scenario \
  -H "Content-Type: application/json" \
  -d '{"scenario": "<script>alert(\"xss\")</script>"}'
```

## Documentación

- **Informe Técnico**: `informe_tecnico_prototipo.pdf`
- **Plan de Pruebas**: `test_plan.md`
- **Resultados de Testing**: `test_results.md`
- **Análisis de Seguridad**: `security_analysis.md`
- **Diagramas UML**: `*.png`

## Estructura del Proyecto

```
semaforos_inteligentes_proyecto/
├── semaforos_inteligentes_backend/     # Código del backend Flask
├── semaforos_inteligentes_frontend/    # Código del frontend React
├── informe_tecnico_prototipo.pdf       # Informe técnico completo
├── test_plan.md                        # Plan de pruebas
├── test_results.md                     # Resultados de testing
├── security_analysis.md                # Análisis de seguridad
├── *.png                              # Diagramas UML
└── README.md                          # Este archivo
```

## Cumplimiento Normativo

El sistema cumple con:
- **OWASP Top 10 2021**: Controles de seguridad implementados
- **ISO/IEC 27000**: Alineamiento con estándares de seguridad
- **Ley de Delitos Informáticos (Chile)**: Controles preventivos implementados

## Autores

- Eduardo Espinoza - Coordinador Técnico y Backend
- Matías Riquelme - Especialista en IA y Simulación  
- Bryan Aguirre - Arquitecto de Software y UML

## Licencia

Este proyecto es desarrollado con fines académicos para la asignatura de Ingeniería de Software.

## Contacto

Para consultas sobre el proyecto, contactar a través de los canales oficiales de la asignatura.

