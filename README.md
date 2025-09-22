# 🏥 Reto Frontend – Seguro Salud Flexible

Este proyecto fue desarrollado como parte del **reto técnico Frontend** para implementar un flujo de cotización de seguros de salud. Incluye las pantallas de **Home, Planes y Resumen**, conectadas a una API mock con datos de usuario y planes.
Cumple criterios: HTML semántico, Git, Clean Code, Performance, React, Responsive, Pruebas unitarias, Manejo de estados, Consumo de APIs, Manejo de estilos (Sass + BEM), Validación de formularios, Estructura de carpetas.

---

## 🚀 Tecnologías utilizadas

- **React + Vite** → Framework ligero para aplicaciones rápidas.  
- **TypeScript** → Tipado estático para mayor seguridad en el código.  
- **React Router DOM** → Manejo de rutas entre pantallas (`/`, `/planes`, `/resumen`).  
- **React Hook Form + Zod** → Manejo de formularios con validación declarativa y schema.  
- **Axios** → Cliente HTTP para consumir las APIs.  
- **Sass (SCSS)** → Preprocesador CSS con soporte para variables, mixins y metodología **BEM**.  
- **FontAwesome** → Iconos reutilizables para las opciones de selección en planes.  

> Estas librerías fueron seleccionadas porque permiten construir un flujo confiable, mantenible y con estilos organizados, siguiendo buenas prácticas modernas de Frontend.


## Requisitos
Node 18+

## Instalación
```bash
npm i
npm run dev
```

## Tests
```bash
npm test
```

##  Estructura del proyecto

src/
├── components/ # Componentes reutilizables (Header, Footer, PlanCard, LeadForm, etc.)
├── context/ # Manejo del estado global (QuoteContext)
├── pages/ # Páginas principales (Home, Plans, Summary)
├── services/ # Conexión a APIs (api.ts)
├── styles/ # Estilos globales y tokens
└── App.tsx # Configuración de rutas y layout principal


---

##  División de tareas

Para completar el reto se dividió el trabajo en fases:

1. **Setup inicial**: configuración de Vite + React + TypeScript + SCSS.  
2. **Home**: construcción del Hero con el formulario de lead.  
3. **API / Context**: integración con `/user` y `/plans`, y creación del contexto global.  
4. **Planes**: pantalla con opciones "Para mí" y "Para alguien más", mostrando planes dinámicos.  
5. **Resumen**: pantalla de confirmación mostrando datos del usuario y plan elegido.  
6. **Estilos globales**: aplicación de grid system, metodología BEM y responsive design.  
7. **Validaciones**: uso de React Hook Form + Zod para formularios.  

---

##  Cómo levantar el proyecto

1. Clonar el repositorio  
   ```bash
   git clone https://github.com/tu-usuario/seguro-salud-flexible.git
   cd seguro-salud-flexible


## APIs utilizadas

GET /user → Información del usuario (nombre, apellido, cumpleaños).

GET /plans → Listado de planes disponibles, con nombre, precio, descripción y edad máxima.

## Notas
- Rutas: `/` → Lead, `/planes` → planes, `/resumen` → resumen.
- MSW mockea `/api/identity`, `/api/plans`, `/api/quote` en desarrollo.
- Estilos con Sass y metodología BEM.
- Validación con react-hook-form + zod.
- Estado global con Context + Reducer.
Se respetó la metodología BEM en los estilos (.plan-card__title, .plans__grid, etc.).

Se siguió un Grid System Layout para mantener consistencia en el diseño.

Se aplicaron buenas prácticas de accesibilidad: labels, roles ARIA en opciones, etc.

El proyecto es responsive: se adapta a móviles, tablets y desktop.
