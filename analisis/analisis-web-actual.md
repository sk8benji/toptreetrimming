# Análisis toptreetrimming.com — 2026-12-29

## Estado técnico
- WordPress + Yoast SEO. Sitemap index con page-sitemap.xml y local-sitemap.xml.
- Bot-protection activa: curl recibe página "One moment, please..." (spinner);
  el contenido se leyó vía fetch de texto. WP REST no accesible sin pasar el
  challenge. Antes del corte, exportar contenido desde WP admin o verificar
  GTM/pixel/formulario con sesión de Abraham.
- robots.txt Yoast, sin disallow, apunta a sitemap_index.xml.

## Inventario (53 URLs)
- 48 páginas: home, about, contact, privacy-policy, 12 city hubs
  `/tree-service-in-{ciudad}/`, 32 city+service (8 ciudades × 4 servicios:
  trimming, pruning, removal, stump-grinding-and-removal).
- `/local/` + 4 artículos GeoStack (dic 2026, autopilot martes):
  tree-removal-cost-breakdown-standards (8 dic), tree-pruning-vs-trimming-guide
  (15 dic), best-time-to-prune-trees (22 dic), what-is-pruning-a-tree (29 dic).
- Detalle completo: inventario-urls.csv / .md en esta carpeta.
- Ciudades con hub sin subpáginas de servicio: Pasadena, San Dimas,
  Baldwin Park, Canoga Park. No crear combinaciones nuevas sin research + OK.

## Contenido y problemas detectados
- Home title: "Tree service Near me | Top Tree Trimming | San Fernando Valley CA".
  H1 débil ("Tree Service in your ARea"), typos ("We has been servicing").
- NAP inconsistente: home muestra 8533 Columbus Ave, North Hills 91343;
  Canoga Park y Contact muestran 21125 Saticoy St, Canoga Park 91304,
  (818) 390-9264. Canónica = Saticoy (ficha GeoStack 27, CID 17339836740351657199).
- Afirmaciones actuales: desde 1985, ISA Certified Arborists, licensed/bonded/
  insured, OSHA/ANSI Z133.1, emergency 24/7, free estimates, palm skinning.
  Mantener solo lo que ya dice la web; no agregar licencias ni reseñas.
- City pages plantilla repetida con errores de ciudad cruzada (texto de
  Northridge dentro de Canoga Park). En Astro: texto propio por ciudad.
- Schema viejo con hours 00:00-00:00 y priceRange $200-$500: corregir hours
  reales con Abraham, no publicar precios sin su OK.
- Fotos en /wp-content/uploads/2020-2023 (HowWeTrim, worker, truck, ISA
  badges). Descargar, verificar 200, rehostear WebP local. Nunca gps-cs-s.

## GeoStack
- Website 27 activo, autopilot martes, publish_mode wordpress_and_media,
  is_stacking_only false, Facebook page 109631287535700, galería 16 fotos
  (6 S3 + 10 lh3 grass-cs en riesgo de 403, verificar antes de usar).
- Al corte: website 27 → astro_github, repo sk8benji/toptreetrimming,
  branch main, content_path src/content/local (igual que Royal).
- Satélites 28/29/51-54 siguen media/stacking; su GEO/POI enlaza a la web nueva.

## Repo destino
- https://github.com/sk8benji/toptreetrimming.git — vacío y público al
  2026-12-29. Deploy key generada: ~/.ssh/id_toptreetrimming; Abraham debe
  agregar la pública en Settings → Deploy keys con write access para que
  Rumi pueda pushear. Diseño en Antigravity por Abraham, como Royal.
