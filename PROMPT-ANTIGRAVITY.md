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

## URLs: estructura nueva aprobada por Abraham 2026-12-29 (ver analisis/inventario-urls.csv)
De las 53 URLs actuales se quedan 21, se eliminan 32 con 301 y se crean 7 nuevas
(28 URLs finales; emergency solo si el 24h es real).
- Se quedan: `/`, `/about/`, `/contact/`, `/privacy-policy/`
- Se quedan las 12 city hubs: `/tree-service-in-{northridge,north-hills,sylmar,sherman-oaks,woodland-hills,burbank,granada-hills,porter-ranch,pasadena,san-dimas,baldwin-park,canoga-park}/`
  Cada city hub enlaza a los pilares de servicio (anchor descriptivo) y a
  ciudades vecinas. NO hay subpáginas ciudad+servicio.
- ELIMINADAS con 301 las 32 subpáginas ciudad+servicio (decisión Abraham
  2026-12-29 12:40 PST): tree-trimming-in-{ciudad} -> /tree-trimming/,
  tree-pruning-in-{ciudad} -> /tree-trimming/, tree-removal-in-{ciudad} ->
  /tree-removal/, stump-grinding-and-removal-in-{ciudad} -> /stump-grinding/.
  Tabla completa de 32 redirects al final de este prompt; van en
  public/_redirects tal cual. NO recrear esas URLs ni enlazarlas internamente.
- `/local/` + 4 artículos existentes (colección de contenido, ver abajo).
- Pilares nuevos aprobados (keyword research 2026-12-29, ver
  keywords-servicios-2026-12-29.md): hub `/services/` y pilares
  `/tree-trimming/` (720/mes LA; pruning, crown thinning, topping, topiary
  dentro), `/tree-removal/` (480; dead/fallen/storm damage dentro),
  `/stump-grinding/` (590; stump removal dentro), `/palm-tree-trimming/`
  (110; palm removal dentro), `/landscape-maintenance/` (140; hedge trimming
  y topiary dentro), `/emergency-tree-removal/` (70; SOLO si el servicio 24h
  es real, confirmar con Abraham antes de crearla).
- Opcionales: `/terms-of-service/` (noindex), `/thank-you/` (noindex).

## Estructura Astro propuesta
- Astro 5, salida estática, deploy Cloudflare Workers/Pages como Royal.
- `src/data/cities.ts`: datos por ciudad (nombre, slug, NAP, ZIPs reales,
  barrios, rutas, factores locales, nearby) — una sola fuente, sin inventar ZIPs.
- `src/data/services.ts`: pilares finales (tree-trimming, tree-removal,
  stump-grinding, palm-tree-trimming, landscape-maintenance y
  emergency-tree-removal si 24h real) + hub /services/.
- Layouts: Base (schema LocalBusiness @graph, OG, canonical), CityHub,
  Service, Article. Breadcrumbs visibles + BreadcrumbList. Sin layout
  CityService: esas 32 páginas se eliminan con 301.
- Hubs: home = entidad + servicios + ciudades; /services/ enlaza a todos los
  pilares; cada pilar enlaza a las city hubs y a sus artículos /local/;
  cada city hub enlaza a los pilares y a ciudades vecinas.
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
  www según DNS final, más las 32 líneas de redirects ciudad+servicio de la
  tabla final de este prompt, tal cual.
- `public/llms.txt`: servicios, área, teléfono, guías.
- `robots.txt` apuntando a sitemap-index.xml, Disallow /api/.
- Sitemap con las 28 URLs finales (27 sin emergency), sin noindex y sin
  ninguna de las 32 eliminadas.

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
3. Verificar preview: 28/28 URLs finales 200, 32/32 redirects 301 al pilar
   correcto, sitemap sin eliminadas, form end-to-end, schema válido.
4. DNS: apuntar dominio a Cloudflare, Always Use HTTPS, www definido,
   MX/SPF/DKIM del correo preservados (revisar zona actual antes de mover).
5. GeoStack website 27: cambiar publish_mode a astro_github, repo
   sk8benji/toptreetrimming, branch main, content_path src/content/local.
6. GSC: enviar sitemap.xml, vigilar indexación y 404 la primera semana.


## Tabla de 32 redirects 301 (public/_redirects, tal cual)

| URL eliminada | Destino | Código |
|---|---|---|
| `/tree-service-in-northridge/tree-trimming-in-northridge/` | `/tree-trimming/` | 301 |
| `/tree-service-in-northridge/tree-pruning-in-northridge/` | `/tree-trimming/` | 301 |
| `/tree-service-in-northridge/tree-removal-in-northridge/` | `/tree-removal/` | 301 |
| `/tree-service-in-northridge/stump-grinding-and-removal-in-northridge/` | `/stump-grinding/` | 301 |
| `/tree-service-in-north-hills/tree-trimming-in-north-hills/` | `/tree-trimming/` | 301 |
| `/tree-service-in-north-hills/tree-pruning-in-north-hills/` | `/tree-trimming/` | 301 |
| `/tree-service-in-north-hills/tree-removal-in-north-hills/` | `/tree-removal/` | 301 |
| `/tree-service-in-north-hills/stump-grinding-and-removal-in-north-hills/` | `/stump-grinding/` | 301 |
| `/tree-service-in-sylmar/tree-trimming-in-sylmar/` | `/tree-trimming/` | 301 |
| `/tree-service-in-sylmar/tree-pruning-in-sylmar/` | `/tree-trimming/` | 301 |
| `/tree-service-in-sylmar/tree-removal-in-sylmar/` | `/tree-removal/` | 301 |
| `/tree-service-in-sylmar/stump-grinding-and-removal-in-sylmar/` | `/stump-grinding/` | 301 |
| `/tree-service-in-sherman-oaks/tree-trimming-in-sherman-oaks/` | `/tree-trimming/` | 301 |
| `/tree-service-in-sherman-oaks/tree-pruning-in-sherman-oaks/` | `/tree-trimming/` | 301 |
| `/tree-service-in-sherman-oaks/tree-removal-in-sherman-oaks/` | `/tree-removal/` | 301 |
| `/tree-service-in-sherman-oaks/stump-grinding-and-removal-in-sherman-oaks/` | `/stump-grinding/` | 301 |
| `/tree-service-in-woodland-hills/tree-trimming-in-woodland-hills/` | `/tree-trimming/` | 301 |
| `/tree-service-in-woodland-hills/tree-pruning-in-woodland-hills/` | `/tree-trimming/` | 301 |
| `/tree-service-in-woodland-hills/tree-removal-in-woodland-hills/` | `/tree-removal/` | 301 |
| `/tree-service-in-woodland-hills/stump-grinding-and-removal-in-woodland-hills/` | `/stump-grinding/` | 301 |
| `/tree-service-in-burbank/tree-trimming-in-burbank/` | `/tree-trimming/` | 301 |
| `/tree-service-in-burbank/tree-pruning-in-burbank/` | `/tree-trimming/` | 301 |
| `/tree-service-in-burbank/tree-removal-in-burbank/` | `/tree-removal/` | 301 |
| `/tree-service-in-burbank/stump-grinding-and-removal-in-burbank/` | `/stump-grinding/` | 301 |
| `/tree-service-in-granada-hills/tree-trimming-in-granada-hills/` | `/tree-trimming/` | 301 |
| `/tree-service-in-granada-hills/tree-pruning-in-granada-hills/` | `/tree-trimming/` | 301 |
| `/tree-service-in-granada-hills/tree-removal-in-granada-hills/` | `/tree-removal/` | 301 |
| `/tree-service-in-granada-hills/stump-grinding-and-removal-in-granada-hills/` | `/stump-grinding/` | 301 |
| `/tree-service-in-porter-ranch/tree-trimming-in-porter-ranch/` | `/tree-trimming/` | 301 |
| `/tree-service-in-porter-ranch/tree-pruning-in-porter-ranch/` | `/tree-trimming/` | 301 |
| `/tree-service-in-porter-ranch/tree-removal-in-porter-ranch/` | `/tree-removal/` | 301 |
| `/tree-service-in-porter-ranch/stump-grinding-and-removal-in-porter-ranch/` | `/stump-grinding/` | 301 |

Bloque listo para pegar en `public/_redirects`:

```
/tree-service-in-northridge/tree-trimming-in-northridge/ /tree-trimming/ 301
/tree-service-in-northridge/tree-pruning-in-northridge/ /tree-trimming/ 301
/tree-service-in-northridge/tree-removal-in-northridge/ /tree-removal/ 301
/tree-service-in-northridge/stump-grinding-and-removal-in-northridge/ /stump-grinding/ 301
/tree-service-in-north-hills/tree-trimming-in-north-hills/ /tree-trimming/ 301
/tree-service-in-north-hills/tree-pruning-in-north-hills/ /tree-trimming/ 301
/tree-service-in-north-hills/tree-removal-in-north-hills/ /tree-removal/ 301
/tree-service-in-north-hills/stump-grinding-and-removal-in-north-hills/ /stump-grinding/ 301
/tree-service-in-sylmar/tree-trimming-in-sylmar/ /tree-trimming/ 301
/tree-service-in-sylmar/tree-pruning-in-sylmar/ /tree-trimming/ 301
/tree-service-in-sylmar/tree-removal-in-sylmar/ /tree-removal/ 301
/tree-service-in-sylmar/stump-grinding-and-removal-in-sylmar/ /stump-grinding/ 301
/tree-service-in-sherman-oaks/tree-trimming-in-sherman-oaks/ /tree-trimming/ 301
/tree-service-in-sherman-oaks/tree-pruning-in-sherman-oaks/ /tree-trimming/ 301
/tree-service-in-sherman-oaks/tree-removal-in-sherman-oaks/ /tree-removal/ 301
/tree-service-in-sherman-oaks/stump-grinding-and-removal-in-sherman-oaks/ /stump-grinding/ 301
/tree-service-in-woodland-hills/tree-trimming-in-woodland-hills/ /tree-trimming/ 301
/tree-service-in-woodland-hills/tree-pruning-in-woodland-hills/ /tree-trimming/ 301
/tree-service-in-woodland-hills/tree-removal-in-woodland-hills/ /tree-removal/ 301
/tree-service-in-woodland-hills/stump-grinding-and-removal-in-woodland-hills/ /stump-grinding/ 301
/tree-service-in-burbank/tree-trimming-in-burbank/ /tree-trimming/ 301
/tree-service-in-burbank/tree-pruning-in-burbank/ /tree-trimming/ 301
/tree-service-in-burbank/tree-removal-in-burbank/ /tree-removal/ 301
/tree-service-in-burbank/stump-grinding-and-removal-in-burbank/ /stump-grinding/ 301
/tree-service-in-granada-hills/tree-trimming-in-granada-hills/ /tree-trimming/ 301
/tree-service-in-granada-hills/tree-pruning-in-granada-hills/ /tree-trimming/ 301
/tree-service-in-granada-hills/tree-removal-in-granada-hills/ /tree-removal/ 301
/tree-service-in-granada-hills/stump-grinding-and-removal-in-granada-hills/ /stump-grinding/ 301
/tree-service-in-porter-ranch/tree-trimming-in-porter-ranch/ /tree-trimming/ 301
/tree-service-in-porter-ranch/tree-pruning-in-porter-ranch/ /tree-trimming/ 301
/tree-service-in-porter-ranch/tree-removal-in-porter-ranch/ /tree-removal/ 301
/tree-service-in-porter-ranch/stump-grinding-and-removal-in-porter-ranch/ /stump-grinding/ 301
```
