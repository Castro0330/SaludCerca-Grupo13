# SaludCerca · Grupo 13

Proyecto académico de Desarrollo de Aplicaciones Web (ISW-306) de la Universidad Abierta para Adultos (UAPA). SaludCerca presenta los servicios de un centro de salud y permite simular una solicitud de cita. El sitio usa HTML5, CSS3 y JavaScript nativo.

## Cómo abrir el sitio

1. En GitHub, selecciona la rama [fase-2-javascript](https://github.com/Castro0330/SaludCerca-Grupo13/tree/fase-2-javascript) y elige **Code → Download ZIP**.
2. Extrae la carpeta completa y abre `index.html` en un navegador. Conserva las subcarpetas para que carguen los estilos, las imágenes y el script.
3. Desde el menú, abre **Especialidades** para usar el buscador o **Solicitar cita** para abrir el formulario. No necesitas instalar dependencias ni iniciar un servidor.

## Cómo probar la Fase 2

| Prueba | Resultado esperado |
| --- | --- |
| Pulsa **Solicitar cita** con el formulario vacío. | Aparecen avisos en los cinco campos obligatorios y el foco va al nombre. |
| Completa los otros campos obligatorios y escribe solo espacios en el nombre. | Aparece el aviso del nombre. |
| Completa los otros campos obligatorios y prueba el correo `ana@`. | Aparece un aviso de formato junto al correo. |
| Corrige el correo a `ana@example.com` y deja el motivo vacío. | Aparece «Simulación completada. No se envió ninguna solicitud de cita». Al editar un campo, se limpia la confirmación. |
| Escribe `CARDIOLOGÍA` o `cardiologia` en el buscador. | Aparece Cardiología en ambos casos. |
| Escribe `neurología` y luego borra la consulta. | Aparece el aviso de que no hay coincidencias. Al borrar la consulta, vuelven las cinco especialidades. |

Usa datos ficticios en las pruebas. El formulario es una demostración académica y no envía ni almacena información.

Para revisar la vista móvil, prueba ambas páginas a 375 px de ancho. Usa **Tab** para recorrer los enlaces y controles y comprobar que se vea dónde está el foco.

## Funciones reutilizables

- `normalizarTexto(texto)` prepara el texto para que el buscador compare sin distinguir mayúsculas ni tildes.
- `campoTieneValor(valor)` detecta campos vacíos o con solo espacios.
- `mostrarMensaje(elemento, mensaje, tipo)` escribe o limpia avisos y confirmaciones en la página.

## Seguimiento del equipo

Los aportes y las pruebas se registran en el [tablero de la Fase 2 en ClickUp](https://app.clickup.com/1800260000000244/v/b/li/1800260000010247).
