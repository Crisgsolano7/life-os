# ⚡ LIFE OS — Personal Dashboard

> Tu sistema operativo personal: tareas, calendario, proyectos, objetivos, hábitos, notas y películas en una sola web, sin tener que abrir cinco apps distintas.

🔗 **Demo online:** https://life-os-phi-jet-66.vercel.app/

![Inicio](![alt text](image.png))

## Capturas

| Calendario | Proyectos |
| --- | --- |
| ![Calendario](![alt text](image-1.png)) | ![Proyectos](![alt text](image-2.png)) |

| Objetivos | Notas |
| --- | --- |
| ![Objetivos](![alt text](image-3.png)) | ![Notas](![alt text](image-4.png)) |

<img src="![alt text](image-5.png)" alt="Versión móvil" width="300" />

## Funcionalidades

- **Inicio:** saludo personalizado, fecha, tareas con prioridad, próximos eventos, proyectos activos y hábitos del día.
- **Calendario:** vista mensual construida a mano, con eventos por categoría y panel de cada día.
- **Proyectos:** estados, lista de tareas y barra de progreso.
- **Objetivos:** metas a corto, mediano y largo plazo, divididas en pasos.
- **Hábitos:** seguimiento diario con rachas.
- **Notas:** editor con guardado automático, etiquetas y buscador.
- **Watchlist:** películas y series con estado y puntaje.
- **Búsqueda global:** `Ctrl + K` busca en todos los módulos (ignora tildes y mayúsculas).
- **Configuración:** nombre de usuario y exportar/importar un backup en JSON.
- **Diseño:** modo oscuro, animaciones suaves y versión responsive para celular.

## Tecnologías

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/)
- [date-fns](https://date-fns.org/)
- [Lucide](https://lucide.dev/) (íconos)
- CSS puro, sin frameworks de estilos
- LocalStorage para guardar los datos en el navegador

## Cómo correrlo en tu computadora

```bash
git clone https://github.com/TU-USUARIO/life-os.git
cd life-os
npm install
npm run dev
```

Después abrí `http://localhost:5173`.

## Estructura del proyecto

```
src/
├── components/   componentes reutilizables (Sidebar, tarjetas, buscador...)
├── pages/        una página por módulo
├── hooks/        lógica de datos (useLocalStorage, useNotes, useProjects...)
├── utils/        funciones auxiliares (fechas, rachas, progreso, backup)
└── styles/       variables, estilos globales y responsive
```

## Decisiones técnicas

- **Hooks propios por módulo:** cada sección tiene su hook, así la lógica de datos queda separada de la interfaz y se puede reemplazar por una API.
- **Calendario sin librerías:** la grilla se arma con `date-fns` para practicar la lógica de fechas.
- **Datos locales:** se guardan en el navegador, por eso incluye exportar e importar backups.

## Próximos pasos

- [ ] API REST propia (Node + Express) con base de datos
- [ ] Login y sincronización entre dispositivos
- [ ] Asistente con IA que conozca tu agenda y tus tareas

## Autor

Hecho por **Cristian** — [GitHub](https://github.com/Crisgsolano7)