# PROMPT PARA ANTIGRAVITY — Migración Top Tree Trimming WordPress → Astro

Pega este prompt completo en Antigravity dentro del repo `sk8benji/toptreetrimming`
(https://github.com/sk8benji/toptreetrimming.git, hoy vacío). Abraham hace el diseño;
este prompt fija estructura, URLs, datos y reglas SEO que NO se negocian.

---

Construye el sitio Astro de Top Tree Trimming (toptreetrimming.com) migrando el
WordPress actual, igual que se hizo con Royal Concrete Works. Sitio en inglés,
mobile-first, rápido, sin inventar datos, precios, reseñas ni credenciales.

## Datos reales del negocio (únicos permitidos)
- Nombre: Top Tree Trimming. Desde 1985 según la web actual ("servicing San
  Fernando Valley since 1985"); About dice 25 años e ISA Certified Arborists,
  OSHA y ANSI Z133.1. Mantén esas afirmaciones tal cual, no agregues licencias
  nuevas ni números de licencia.
- Dirección principal / ficha Saticoy: 21125 Saticoy St, Canoga Park, CA 91304.
  Teléfono: (818) 390-9264. CID Google: 17339836740351657199.
- OJO: la home vieja muestra otra dirección (8533 Columbus Ave, North Hills
  91343). La canónica es Saticoy/Canoga Park; no uses North Hills como NAP.
- Facebook: página ID 109631287535700. Precio en schema viejo: $200-$500
  (no publicar precios sin confirmación de Abraham).
- Servicios reales: Tree Trimming, Tree Pruning, Tree Removal, Stump Grinding
  and Removal, palm tree skinning/cleaning, emergency tree service 24/7,
  free estimates, residential & commercial.

## Fichas GBP por ciudad (NAP propio por página de ciudad, no mezclar)
- Canoga Park (Saticoy): 21125 Saticoy St, Canoga Park, CA 91304, (818) 390-9264
- Sylmar: 15751 Roxford St #N, Sylmar, CA 91342, (818) 390-9391
- Porter Ranch: 20250 W Sorrento Ln #310.1, Porter Ranch, CA 91326, (818) 714-7120
- Sherman Oaks: 15100 Burbank Blvd, Sherman Oaks, CA 91411, (818) 390-9264
- Burbank: service-area, GBP (818) 390-9264 (tracking web (747) 285-7693, no publicar sin OK)
- Pasadena: (626) 349-6637, sin dirección verificada, no inventar
- Baldwin Park: (626) 507-9658, sin dirección verificada, no inventar
- San Dimas: (909) 551-2875 (número Voice Wizard, confirmar antes de publicar)

## URLs: mantener slugs 1:1 (53 URLs, ver analisis/inventario-urls.csv)
- `/`, `/about/`, `/contact/`, `/privacy-policy/`
- 12 city hubs: `/tree-service-in-{northridge,north-hills,sylmar,sherman-oaks,woodland-hills,burbank,granada-hills,porter-ranch,pasadena,san-dimas,baldwin-park,canoga-park}/`
- 32 city+service: `/tree-service-in-{ciudad}/{tree-trimming,tree-pruning,tree-removal,stump-grinding-and-removal}-in-{ciudad}/`
  solo para las 8 ciudades que hoy las tienen (northridge, north-hills, sylmar,
  sherman-oaks, woodland-hills, burbank, granada-hills, porter-ranch).
  NO crear las combinaciones que no existen sin keyword research + OK de Abraham.
- `/local/` + 4 artículos existentes (colección de contenido, ver abajo).
- Nuevas permitidas solo si Abraham aprueba: `/services/`, `/service-area/`,
  `/terms-of-service/` (noindex), `/thank-you/` (noindex).

## Estructura Astro propuesta
- Astro 5, salida estática, deploy Cloudflare Workers/Pages como Royal.
- `src/data/cities.ts`: datos por ciudad (nombre, slug, NAP, ZIPs reales,
  barrios, rutas, factores locales, nearby) — una sola fuente, sin inventar ZIPs.
- `src/data/services.ts`: 4 pilares (trimming, pruning, removal, stump).
- Layouts: Base (schema LocalBusiness @graph, OG, canonical), CityHub,
  CityService, Service, Article. Breadcrumbs visibles + BreadcrumbList.
- Hubs: home = entidad + servicios + ciudades; city hub enlaza a sus 4
  servicios y ciudades vecinas; city+service enlaza arriba al hub y al pilar.
  Máximo 2-3 clics desde home. Header comercial (Services, Service Area,
  Free Estimate + teléfono); About/Guides en footer.
- Titles ≤60 caracteres únicos, metas 145-155 únicas, un H1 por página.
  City pages con texto propio por ciudad (problema típico, diagnóstico,
  factores locales), similitud entre ciudades <25%, FAQ 4-6 visible = schema.

## Colección /local/ (GeoStack astro_github)
- Content collection en `src/content/local/` con frontmatter exacto:
  `title`, `date`, `slug`, `description` (mismo formato que Royal, para que
  GeoStack commitee artículos y Cloudflare despliegue solo).
- Migrar los 4 artículos actuales con su slug:
  tree-removal-cost-breakdown-standards, tree-pruning-vs-trimming-guide,
  best-time-to-prune-trees, what-is-pruning-a-tree.
- `/local/` lista las guías agrupadas por silo. Article schema en cada una.

## Schema
- LocalBusiness (TreeService si aplica) con @id
  `https://toptreetrimming.com/#localbusiness`, NAP Saticoy, geo, areaServed
  (ciudades reales), sameAs solo perfiles reales (Facebook, GBP por CID),
  foundingDate 1985. WebSite + BreadcrumbList + FAQPage donde haya FAQ visible.
- En city pages con ficha propia: LocalBusiness con su NAP y hasMap real.

## Formulario
- Estimate form con honeypot + origen: el email lleva dominio + URL exacta
  de la página en asunto y cuerpo. Endpoint Worker `/api/estimate` con
  Resend, timeout 10s y try/catch, fallback "call us at (818) 390-9264".
- Turnstile solo cuando Abraham pase Site Key; Secret Key va en variables
  de Cloudflare, nunca en el repo ni en chat.
- Env vars (Cloudflare, las pone Abraham): RESEND_API_KEY, ESTIMATE_TO_EMAIL,
  TURNSTILE_SECRET_KEY.

## Archivos de raíz
- `public/_headers`: HSTS, X-Frame-Options SAMEORIGIN, nosniff,
  Referrer-Policy, Permissions-Policy (sin CSP que rompa GTM/pixel/Maps).
- `public/_redirects`: `/sitemap.xml /sitemap-index.xml 301`, http→https y
  www según DNS final, cualquier slug viejo que cambie con 301 1:1.
- `public/llms.txt`: servicios, área, teléfono, guías.
- `robots.txt` apuntando a sitemap-index.xml, Disallow /api/.
- Sitemap con las 53 URLs, sin noindex.

## Fotos
- Nunca URLs gps-cs-s (403). lh3 grass-cs también mueren: descargar y
  rehostear local en `public/images/`, WebP <250KB, alt en inglés, lazy,
  width/height anti-CLS. Verificar cada foto 200 antes de usarla.
- Fotos actuales reutilizables están en toptreetrimming.com/wp-content/uploads/
  (HowWeTrim.jpg, worker.jpg, truck-tree-service-north-hills, ISA badges).

## Tracking
- GTM/GA4/Meta Pixel: NO inventar IDs. Dejar placeholders marcados TODO
  hasta que Abraham pase los IDs reales (la web vieja no se pudo verificar
  por bot-protection; confirmar antes del corte).

## Checklist de corte (NO ejecutar sin orden de Abraham)
1. Repo GitHub listo + deploy key de Rumi agregada (write).
2. Cloudflare: proyecto conectado al repo, build `npm run build`, vars puestas.
3. Verificar preview: 53/53 URLs 200, sitemap, form end-to-end, schema válido.
4. DNS: apuntar dominio a Cloudflare, Always Use HTTPS, www definido,
   MX/SPF/DKIM del correo preservados (revisar zona actual antes de mover).
5. GeoStack website 27: cambiar publish_mode a astro_github, repo
   sk8benji/toptreetrimming, branch main, content_path src/content/local.
6. GSC: enviar sitemap.xml, vigilar indexación y 404 la primera semana.
