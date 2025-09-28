# Plan de Pruebas - Sistema de Semáforos Inteligentes

## 1. Objetivos del Testing

El plan de pruebas tiene como objetivo verificar que el prototipo del sistema de semáforos inteligentes cumple con los requerimientos funcionales y no funcionales establecidos, así como validar la implementación de controles de seguridad.

## 2. Alcance de las Pruebas

### Funcionalidades a Probar:
- Autenticación de usuarios
- Visualización del estado de intersección
- Monitoreo de métricas de desempeño
- Control de simulación (iniciar/detener)
- Cambio de escenarios de tráfico
- Validación de entrada y controles de seguridad

### Fuera del Alcance:
- Integración real con SUMO
- Algoritmos de IA complejos
- Rendimiento bajo carga alta

## 3. Casos de Prueba

### CP001: Autenticación Exitosa
**Objetivo**: Verificar que un usuario puede autenticarse correctamente
**Precondiciones**: Sistema iniciado, usuario no autenticado
**Pasos**:
1. Acceder a la aplicación
2. Ingresar credenciales válidas (admin/admin123)
3. Hacer clic en login
**Resultado Esperado**: Usuario autenticado, acceso a funcionalidades
**Criterio de Aceptación**: Sesión creada, interfaz principal visible

### CP002: Autenticación Fallida
**Objetivo**: Verificar manejo de credenciales inválidas
**Precondiciones**: Sistema iniciado
**Pasos**:
1. Ingresar credenciales inválidas
2. Intentar login
**Resultado Esperado**: Error de autenticación, acceso denegado
**Criterio de Aceptación**: Mensaje de error mostrado, sin acceso

### CP003: Inicio de Simulación
**Objetivo**: Verificar que la simulación puede iniciarse
**Precondiciones**: Usuario autenticado
**Pasos**:
1. Hacer clic en "Iniciar Simulación"
2. Verificar cambio de estado
**Resultado Esperado**: Simulación en ejecución, métricas actualizándose
**Criterio de Aceptación**: Estado "En ejecución", datos dinámicos

### CP004: Cambio de Escenario
**Objetivo**: Verificar cambio entre escenarios de tráfico
**Precondiciones**: Simulación iniciada
**Pasos**:
1. Seleccionar "Tráfico Pesado"
2. Verificar cambios en métricas
**Resultado Esperado**: Escenario cambiado, métricas reflejan nuevo escenario
**Criterio de Aceptación**: Congestión "High", tiempos de espera mayores

### CP005: Validación de Entrada
**Objetivo**: Verificar controles de seguridad en entrada de datos
**Precondiciones**: Acceso a API
**Pasos**:
1. Enviar datos con caracteres peligrosos
2. Verificar respuesta del sistema
**Resultado Esperado**: Entrada rechazada, error de validación
**Criterio de Aceptación**: Error 400, mensaje de validación

### CP006: Visualización de Métricas
**Objetivo**: Verificar que las métricas se muestran correctamente
**Precondiciones**: Simulación en ejecución
**Pasos**:
1. Observar panel de métricas
2. Verificar actualización automática
**Resultado Esperado**: Métricas visibles y actualizándose
**Criterio de Aceptación**: Valores numéricos coherentes, actualización cada 2s

## 4. Matriz de Trazabilidad

| Requerimiento | Caso de Prueba | Estado |
|---------------|----------------|--------|
| RF5 - Interfaz de simulación | CP003, CP006 | Pendiente |
| RF6 - Visualización de métricas | CP006 | Pendiente |
| RNF5 - Seguridad | CP001, CP002, CP005 | Pendiente |
| RNF3 - Usabilidad | CP003, CP004 | Pendiente |

## 5. Criterios de Aceptación

### Funcionales:
- Todas las funcionalidades principales operativas
- Interfaz responsiva y usable
- Datos de simulación coherentes

### No Funcionales:
- Tiempo de respuesta < 2 segundos
- Controles de seguridad funcionando
- Manejo adecuado de errores

## 6. Herramientas de Testing

- **Testing Manual**: Navegador web para pruebas de interfaz
- **Testing de API**: curl para verificar endpoints
- **Testing de Seguridad**: Intentos de inyección manual

## 7. Ambiente de Pruebas

- **Frontend**: React en localhost:5173
- **Backend**: Flask en localhost:5001
- **Base de Datos**: SQLite local
- **Navegador**: Chrome/Firefox actualizado

