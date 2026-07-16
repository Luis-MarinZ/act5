# CineVault · Funciones de la página

**Actividad 5 — Funcionalidad con JavaScript**

Autores: Carlos Daniel Alvarez Zea · Oriana Sofia Rodriguez Noriega · Luis Eduardo Marin Zabala · Jan Antonio Velasquez Tablero

En la Actividad 4 la página era "estática": HTML para la estructura y CSS para el estilo. En esta versión agregamos **JavaScript**, que es el lenguaje que le da **funcionalidad** a una página web: reaccionar a los clics del usuario, guardar información, filtrar contenido y cambiar lo que se ve en pantalla sin recargar. Estas son las 5 funciones principales:

---

## 1. Inicio de sesión con cuentas locales

**Qué hace:** al entrar a la página aparece una pantalla de login. Puedes crear una cuenta (usuario y contraseña) o entrar con una que ya exista. Cada usuario tiene sus propias favoritas y su propio historial, y la sesión se recuerda: si cierras la página y vuelves, sigues conectado.

**Cómo funciona por dentro:** las cuentas se guardan con `localStorage`, una pequeña memoria que el navegador le presta a cada página web. JavaScript valida el usuario y la contraseña, muestra mensajes de error si algo falla y oculta el login para mostrar la aplicación.

> Nota: es una simulación educativa. Los datos nunca salen de tu navegador, por eso no debe usarse una contraseña real.

**En el código:** funciones `crearCuenta()`, `iniciarSesion()`, `cerrarSesion()` y `usuarioActual()` en `js/app.js`.

---

## 2. Navegación por pestañas sin recargar (SPA)

**Qué hace:** el menú superior (Inicio, Cartelera, Recomendadas, Mi historial, Contacto) cambia de sección al instante, sin recargar la página. La pestaña activa se resalta en dorado.

**Cómo funciona por dentro:** todas las secciones están en el mismo HTML, pero JavaScript oculta las que no tocan (`hidden`) y muestra solo la elegida. A esto se le llama SPA (*Single Page Application*), el mismo patrón que usan Netflix o YouTube.

**En el código:** función `mostrarSeccion()` y los botones con `data-seccion`.

---

## 3. Cartelera interactiva: buscador, filtros y ficha

**Qué hace:** la cartelera tiene 15 películas clásicas que ya no están escritas a mano en el HTML: JavaScript las "dibuja" desde una lista de datos. Puedes:

- **Buscar por título** mientras escribes (sin presionar Enter).
- **Filtrar por género** con los chips (Drama, Thriller, Noir, Comedia...).
- **Abrir la ficha** de cualquier película haciendo clic en su póster: una ventana con la sinopsis, el año, los géneros y la calificación.

**Cómo funciona por dentro:** el catálogo es un arreglo de objetos (`PELICULAS`). Al escribir en el buscador, JavaScript filtra el arreglo (ignorando mayúsculas y tildes) y vuelve a generar las tarjetas. La ficha usa el elemento `<dialog>` del navegador.

**En el código:** `dibujarCartelera()`, `dibujarChips()`, `tarjetaHTML()` y `abrirFicha()`.

---

## 4. Favoritas e historial con estadísticas

**Qué hace:** cada tarjeta tiene dos botones: **☆ Favorita** y **Ya la vi**. La pestaña "Mi historial" muestra:

- Una tabla de perfil con estadísticas **calculadas en vivo**: películas vistas, favoritas, horas de cine aproximadas y tu género preferido (deducido de tus gustos).
- La lista de tus favoritas.
- Tu historial con **fecha y hora** de cada película, con opción de quitar una o vaciar todo.

**Cómo funciona por dentro:** cada acción se guarda en la cuenta del usuario en `localStorage`. Las estadísticas no están escritas en ningún lado: JavaScript las calcula cada vez contando y comparando los datos (por ejemplo, el género preferido suma puntos por cada favorita y cada vista).

**En el código:** `alternarFavorita()`, `marcarVista()`, `dibujarHistorial()` y `puntosPorGenero()`.

---

## 5. Recomendaciones automáticas según tus gustos

**Qué hace:** la pestaña "Recomendadas" te sugiere hasta 6 películas que **aún no has visto**, elegidas según tus gustos. Cada tarjeta explica el motivo con una etiqueta ("Porque te gusta Drama"). Si eres nuevo y no tienes historial, recomienda las mejor calificadas de la bóveda; a medida que marcas vistas y favoritas, las sugerencias se ajustan solas.

**Cómo funciona por dentro:** es un mini algoritmo de recomendación, como el de las plataformas de streaming pero en pequeñito: cada género que te gusta acumula puntos (favorita = 2 puntos, vista = 1 punto) y cada película pendiente recibe un puntaje según cuánto coinciden sus géneros con los tuyos. Se ordenan de mayor a menor y se muestran las mejores.

**En el código:** `dibujarRecomendadas()` y `puntosPorGenero()`.

---

## Extras que también agrega JavaScript

- **Película de la semana:** la portada del Inicio cambia sola cada semana (se elige con el número de la semana del año).
- **Tendencias:** el top 5 se ordena automáticamente por calificación.
- **Validación del formulario de contacto:** revisa el nombre, el correo y el mensaje antes de "enviar" y explica qué falta.
- **Notificaciones:** al marcar una favorita o una vista aparece un aviso pequeño que desaparece solo.

## Archivos del proyecto

| Archivo | Qué contiene |
|---|---|
| `index.html` | La estructura de la página (HTML semántico) |
| `css/estilos.css` | Todo el estilo visual (dorado de cine + vaporwave) |
| `js/app.js` | Toda la funcionalidad explicada en este documento |
| `imagenes/` | Los 15 pósters locales (funciona sin internet) |
