# Multi-Site Reverse Engineering Engine

Audita marketing público con Playwright y Chromium. Un orquestador limita la concurrencia por sitio y guarda un checkpoint por captura. Descubrimiento combina enlaces renderizados, robots y sitemap. Captura registra el DOM, estilos, medios, movimiento y estados interactivos observables. Cobertura contrasta los registros con archivos de evidencia y conserva las brechas.

## Ejecutar

```sh
cd tools/web-experience-audit
npm ci
npx playwright install chromium
npm test
npm run audit -- site calendly --max-pages 1 --output artifacts/pilot
npm run audit -- all --output artifacts/full --reduced-motion --video
```

La ejecución normal tiene un presupuesto explícito de diez páginas por sitio y ocho viewports. Consulta los límites con `npm run audit -- all --help`. Para reanudar, usa `npm run audit -- resume --output artifacts/full` con los mismos viewports y un presupuesto de páginas igual o mayor. `report`, `coverage`, `status` y `gaps` regeneran la cobertura a partir de los checkpoints. Los resultados viven en `<output>/<sitio>/` y `<output>/global/`.

## Evidencias y límites

- Cada vista tiene un manifiesto JSON con SHA-256, capturas de estados y el inventario detallado de observaciones. El video de navegación es opcional y se guarda por contexto.
- La traza de Playwright conserva los tipos de acción y sus tiempos. Se eliminan cuerpos, cabeceras, parámetros, recursos y snapshots de esa traza. DOM y capturas se guardan por separado.
- La auditoría registra enlaces públicos y acciones locales. Las pruebas de controles se restringen a acciones reversibles, bloqueando navegación y solicitudes de escritura mientras se accionan. Los formularios se inspeccionan sin completar transacciones ni enviar datos.
- Un viewport capturado cuenta como evidencia observable. La cobertura completa requiere verificar además los estados, las interacciones y los casos marcados como pendientes.
