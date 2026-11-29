# Fresh Club

PWA responsive en español rioplatense e inglés para organizar la limpieza del hogar con una vista isométrica dibujada en CSS. Con Supabase configurado sincroniza hogares, integrantes, espacios, muebles, tareas, agenda, puntos y reingresos en tiempo real; sin credenciales conserva una demo local.

## Requisitos

- Node.js 20.19 o superior (o 22.12 o superior)
- Un proyecto de Supabase
- Git y una cuenta de GitHub para publicar con GitHub Pages

## Ejecutar localmente

1. Cloná el repositorio y entrá a su carpeta.
2. Instalá dependencias con `npm install`.
3. Copiá `.env.example` a `.env` y cargá `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` desde **Project Settings → API** en Supabase.
4. Iniciá la app con `npm run dev` y abrí la dirección local que muestra Vite.

Sin credenciales, la app muestra una casa de demostración y guarda sus datos localmente en ese navegador. Con credenciales, Auth admite email/contraseña y Google; las operaciones sensibles se realizan mediante RPC y las demás escrituras se restringen con RLS.

## Supabase

1. Creá un proyecto y configurá Auth en Supabase. Para Google, agregá las credenciales OAuth del proveedor y las URLs de redirección del proyecto y del sitio.
2. Instalá la CLI de Supabase y vinculá el proyecto (`supabase link`).
3. Aplicá el esquema: `supabase db push`.
4. En **Authentication → URL Configuration**, agregá la URL local y la URL publicada en GitHub Pages.
5. En producción, definí la misma URL y clave pública en los secretos de Actions. Nunca pongas la `service_role` en el frontend.

La migración define RPC para crear/unirse/salir, invitaciones, expulsiones, reingresos, puntaje y validaciones. La base impone un máximo de dos casas por persona y diez integrantes por casa. La casa de una persona expulsada sigue contando hasta que se apruebe o todos rechacen el reingreso; las solicitudes no se dan por rechazadas hasta que cada integrante haya votado. Las políticas RLS limitan el acceso a personas integrantes. Realtime actualiza tareas, espacios, miembros y solicitudes.

## Publicar en GitHub Pages

1. Subí el proyecto a GitHub.
2. En `vite.config.js`, seteá `base` con `/<nombre-del-repositorio>/` (o `/` si publicás en un dominio propio).
3. En GitHub, habilitá Pages desde GitHub Actions y agregá las variables `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` en Settings → Secrets and variables → Actions.
4. Configurá esa misma URL en Supabase Auth. Los sitios de GitHub Pages usan HTTPS, necesario para instalar la PWA y solicitar notificaciones.

La instalación funciona como PWA y el service worker cachea recursos básicos. Las notificaciones web programan avisos de agenda y racha mientras la app está abierta. En iOS se requiere instalar la app en la pantalla de inicio y aceptar avisos; el sistema puede suspender entregas cuando se cierra. Para avisos confiables con la app cerrada haría falta un servicio push programado. Como alternativa, Ajustes permite descargar las tareas agendadas como archivo `.ics` e importarlas al calendario del dispositivo.

## Puntaje

La base almacena tiempo y suciedad de 1 a 3; el puntaje sugerido es `ceil((tiempo + suciedad) / 2)`. Quien completa puede elegir de nuevo 1, 2 o 3. `task_completions` conserva cada aporte y `daily_streaks` acumula puntos por usuario y fecha de Argentina, incluso si esa persona colabora en más de una casa.

## Estructura

```text
src/
  data.js       catálogo de espacios, muebles, tareas base y textos ES/EN
  main.js       interfaz, navegación, Auth, carga y escritura de datos
  style.css     diseño responsive e isométrico en CSS
  supabase.js   cliente Supabase, helpers de Auth, consultas y Realtime
public/
  manifest.webmanifest
  sw.js
supabase/migrations/
  001_initial.sql
```

## Licencia

MIT. Ver [LICENSE](./LICENSE).
