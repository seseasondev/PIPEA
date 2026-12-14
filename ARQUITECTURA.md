# Cómo está armado PIPEA

PIPEA tiene tres piezas: **frontend** (lo que se ve), **backend** (lo que corre en el
servidor) y **base de datos** (Supabase). Frontend y backend viven en la misma app de
Next.js y se despliegan juntos (un solo contenedor Docker), pero el código está en
carpetas separadas y una regla de ESLint impide que se mezclen.

```mermaid
flowchart LR
  subgraph Navegador
    P["Pantallas<br/>src/frontend"]
  end

  subgraph "Servidor Next.js (un contenedor)"
    R["Rutas<br/>src/app"]
    C["Consultas<br/>src/backend/consultas"]
    A["Acciones<br/>src/backend/acciones"]
    S["Sesión y permisos<br/>src/backend/sesion.ts"]
    X["Proxy<br/>src/proxy.ts"]
  end

  subgraph "Supabase (base de datos)"
    DB[("Postgres + RLS<br/>supabase/migrations")]
    AU["Auth<br/>(cuentas)"]
    ST["Storage<br/>(PDF de evidencias)"]
  end

  X -- "revisa la sesión en cada petición" --> AU
  R -- "pide datos" --> C
  C -- "lee" --> DB
  R -- "pinta con esos datos" --> P
  P -- "formularios" --> A
  A -- "escribe" --> DB
  A --> AU
  C --> S
  A --> S
  P -. "sube PDF directo" .-> ST
```

## Carpetas

```
src/
├── app/             RUTAS. Cada page.tsx tiene 5–15 líneas: lee la URL,
│                    pide los datos al backend y se los pasa a una pantalla.
│                    Next.js exige que las rutas vivan aquí.
│
├── frontend/        LO QUE SE VE
│   ├── pantallas/   Una por página (panel, eje, prioridad, actividad, login,
│   │                admin…). Reciben los datos ya listos como props.
│   ├── componentes/ Piezas reutilizables: botones, tarjetas, semáforo, marco.
│   ├── estilos/     globals.css (colores y tipografía de Figma).
│   └── supabase-navegador.ts  Cliente para subir PDF directo a Storage.
│
├── backend/         LO QUE CORRE EN EL SERVIDOR
│   ├── consultas/   Lecturas: una función por pantalla (obtenerPanel,
│   │                obtenerEje, obtenerActividad…).
│   ├── acciones/    Escrituras que disparan los formularios: iniciar sesión,
│   │                guardar trimestre, crear usuario… ("use server").
│   ├── sesion.ts    Quién está conectado y qué rol tiene (exigirRol).
│   └── supabase/    Conexión a Supabase (normal, admin y proxy de sesión).
│
├── compartido/      Tipos y reglas que usan los dos lados: roles, periodos,
│                    semáforo, formato de fechas. Sin acceso a datos.
│
└── proxy.ts         Lo ejecuta Next.js antes de cada ruta; delega en el backend.

supabase/migrations/ BASE DE DATOS: tablas, reglas de seguridad (RLS),
                     funciones y datos iniciales, en SQL.
```

## Ejemplo: abrir una actividad

```mermaid
sequenceDiagram
  actor U as Usuario
  participant R as app/.../[actividad]/page.tsx
  participant C as backend/consultas/actividades.ts
  participant DB as Supabase
  participant P as frontend/pantallas/ejes/actividad.tsx
  participant A as backend/acciones (formulario)

  U->>R: abre la actividad
  R->>C: obtenerActividad(eje, prioridad, id)
  C->>DB: actividad, trimestres, entrega, evidencias
  DB-->>C: solo lo que RLS le deja ver a ese usuario
  C-->>R: datos listos
  R->>P: PantallaActividad con los datos
  P-->>U: HTML
  U->>DB: sube PDF (directo a Storage, protegido por RLS)
```

## Dónde hago un cambio

| Quiero cambiar… | Archivo |
| --- | --- |
| Cómo se ve una página (textos, tablas, colores) | `src/frontend/pantallas/…` |
| Un botón, tarjeta o el semáforo en todas partes | `src/frontend/componentes/ui.tsx`, `semaforo.tsx` |
| Colores y tipografía | `src/frontend/estilos/globals.css` |
| Qué datos trae una página | `src/backend/consultas/…` |
| Qué hace un formulario al guardar | `src/backend/acciones/…` |
| Quién puede entrar a qué página | `src/backend/sesion.ts` y la regla en `src/app/(app)/layout.tsx` |
| Una regla que debe cumplirse siempre (permisos, mínimo de 3 fuentes) | Nueva migración en `supabase/migrations/` |
| Agregar una página nueva | Ruta en `src/app/`, pantalla en `src/frontend/pantallas/`, consulta en `src/backend/consultas/` |

## Reglas de la frontera

`npm run lint` falla si:

- algo en `src/frontend/` importa del backend que no sea `@/backend/acciones/*`
  (los tipos sí se pueden importar con `import type`);
- algo en `src/backend/` o `src/compartido/` importa del frontend.

La seguridad real está en la base de datos: cada tabla y el bucket de evidencias
tienen RLS, así que aunque alguien llamara a Supabase sin pasar por la app, solo
vería y cambiaría lo que su rol le permite. Por eso el módulo de carga puede subir
los PDF directo del navegador a Storage sin pasar por el servidor.

## ¿Y si algún día se quieren separar de verdad?

Si otro sistema necesitara consumir los datos, las funciones de
`src/backend/consultas` y `src/backend/acciones` son las que se convertirían en una
API (rutas `/api/...` o un servicio aparte). Hoy no hace falta: separarlas en dos
proyectos implicaría dos despliegues y más configuración en el servidor institucional.
