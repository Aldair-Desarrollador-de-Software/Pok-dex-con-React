# Pokédex con React

Aplicación web para explorar los primeros 151 Pokémon, con búsqueda, filtros y vista de detalle. Construida con React y datos de [PokéAPI](https://pokeapi.co/).

**[Ver demo en vivo](https://m7jtzr.csb.app/)**

<img width="1366" height="768" alt="Captura de la Pokédex" src="https://github.com/user-attachments/assets/1dfeed52-3934-4003-b50e-6322d7f85203" />

## Contenido

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Instalación](#instalación)
- [Cómo usarlo](#cómo-usarlo)
- [Scripts disponibles](#scripts-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Personalización](#personalización)
- [Limitaciones conocidas](#limitaciones-conocidas)
- [Contribuir](#contribuir)
- [Créditos y aviso legal](#créditos-y-aviso-legal)

## Características

- Cuadrícula con imagen, nombre, número y tipos de cada Pokémon.
- Búsqueda por nombre.
- Filtros por tipo y por habilidad, combinables con la búsqueda.
- Vista de detalle con ilustración oficial y estadísticas base.
- Tipos traducidos al español.

## Tecnologías

| Tecnología | Uso |
|---|---|
| React 19 | Interfaz y manejo de estado |
| Create React App (`react-scripts` 5) | Servidor de desarrollo y compilación |
| CSS3 | Estilos |
| [PokéAPI](https://pokeapi.co/) | Datos de los Pokémon (no requiere clave) |

## Instalación

### Requisitos

- [Node.js](https://nodejs.org/) con npm (instalación y compilación probadas con Node 22 y npm 10).
- [Git](https://git-scm.com/).
- Conexión a internet.

### Pasos

```bash
git clone https://github.com/Aldair-Desarrollador-de-Software/Pokemon-react.git
cd Pokemon-react
npm install --legacy-peer-deps
npm install --no-save ajv@8 --legacy-peer-deps
npm start
```

La aplicación estará disponible en <http://localhost:3000>.

> [!NOTE]
> `--legacy-peer-deps` es necesario porque el proyecto declara TypeScript 5 y `react-scripts` 5 solo admite las versiones 3 y 4. El segundo comando evita el error `MODULE_NOT_FOUND` de `ajv` al compilar. Si vuelves a ejecutar `npm install`, repite el segundo comando.

## Cómo usarlo

1. Espera a que cargue la lista de Pokémon.
2. Escribe en el buscador para filtrar por nombre.
3. Elige un tipo en la lista desplegable o en el panel lateral.
4. Selecciona una habilidad en el panel lateral. Para quitar este filtro, recarga la página.
5. Haz clic en una tarjeta para ver su ilustración y estadísticas.
6. Pulsa **← Volver** para regresar a la cuadrícula.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `build/` |
| `npm test` | Ejecuta el entorno de pruebas (aún no hay pruebas escritas) |

## Estructura del proyecto

```text
Pokemon-react/
├── public/
│   └── index.html    # Plantilla HTML
├── src/
│   ├── App.jsx       # Componentes, consultas a la API y filtros
│   ├── App.css       # Estilos
│   └── index.js      # Punto de entrada
├── package.json      # Dependencias y scripts
└── README.md         # Documentación
```

## Personalización

| Qué cambiar | Dónde |
|---|---|
| Cantidad de Pokémon | `limit=151` en `src/App.jsx` |
| Traducciones de tipos | Objeto `traduccionesTipos` |
| Traducciones de habilidades | Objeto `traduccionesHabilidades` |
| Colores por tipo | Clases `.tipo.*` en `src/App.css` |
| Título de la pestaña | `<title>` en `public/index.html` |

## Limitaciones conocidas

- El filtro de habilidad no se puede desactivar sin recargar la página.
- Varias traducciones de habilidades no se aplican porque sus claves usan `_` y la API usa `-`.
- La lista desplegable de tipos no se actualiza al elegir un tipo en el panel lateral.
- Los nombres de las estadísticas aparecen en inglés.
- No hay indicador de carga ni mensajes de error si la API falla.
- El diseño del panel lateral no está optimizado para móviles.

## Contribuir

1. Haz un *fork* del proyecto.
2. Crea una rama: `git checkout -b mejora/nombre-de-la-mejora`
3. Guarda tus cambios: `git commit -m "Describe la mejora"`
4. Sube la rama: `git push origin mejora/nombre-de-la-mejora`
5. Abre un *Pull Request*.

## Créditos y aviso legal

Desarrollado por [Aldair-Desarrollador-de-Software](https://github.com/Aldair-Desarrollador-de-Software). Datos proporcionados por [PokéAPI](https://pokeapi.co/).

Proyecto sin afiliación oficial. Pokémon, sus nombres e imágenes pertenecen a sus respectivos titulares.
