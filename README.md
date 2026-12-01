# Society . E X E

Society . E X E es una firma de ingeniería fundada por Ahiézer Rada.

**Proyecto:** OTP-X.

## Despliegue

La landing se despliega automáticamente desde la rama `main` mediante el proyecto
`society-exe-webpage` en Vercel. El dominio `society-exe.site` usa Cloudflare
para DNS y `www.society-exe.site` redirige al dominio principal.

Para validar un cambio localmente, ejecuta `npm ci` y `npm run build`.

El catálogo de servicios se mantiene en `src/app/services-data.json`, con las
categorías `primary` y `fullStack`. Cada servicio contiene `title`,
`description` e `image`; las imágenes deben existir en `public/catalog`.
Los cambios propuestos desde el dashboard se revisan mediante pull requests
antes de llegar a `main`.
