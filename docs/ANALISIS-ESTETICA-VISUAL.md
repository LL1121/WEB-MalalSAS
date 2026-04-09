# ANÁLISIS PROFUNDO DE ESTÉTICA VISUAL — MalalSAS

**Fecha:** 26 de marzo de 2026  
**Objetivo:** Documentar la jerarquía visual, orden visual y estructura de diseño ACTUAL para guiar iteraciones estéticas futuras  
**Scope:** NO incluye cambios, solo análisis descriptivo del estado actual

---

## 1. PALETA DE COLORES

### Variables CSS (`:root` en ambos `style.css` y `servicios.css`)

```css
--primary-green: #2d7d32    /* Verde corporativo principal - botones, títulos, iconos */
--light-green: #4caf50     /* Verde claro - degradados, secundarios */
--dark-green: #1b5e20      /* Verde oscuro - énfasis, hover states */
--soft-gray: #f5f5f5       /* Gris suave - fondos de contenedores, secciones */
--medium-gray: #666        /* Gris medio - textos secundarios */
--dark-gray: #333          /* Gris oscuro - textos principales */
--white: #ffffff           /* Blanco - fondos principales, botones */
--shadow: rgba(0,0,0,0.1)  /* Sombra estándar - cards, elevación */
```

### Uso por Elemento

| Elemento | Color | Variable | Propósito |
|----------|-------|----------|-----------|
| **Header** | Blanco semi-transparente + blur | `rgba(255, 255, 255, 0.95)` | Navbar fija, frosted glass |
| **Hero (index/servicios)** | Azul marino/negro + overlay | Dark overlay 50% | Overlay sobre background images |
| **Títulos principales (h2)** | Verde corporativo | `--primary-green` | Jerarquía visual, marca |
| **Botones CTA** | Blanco primario / B. secundario = transparente + borde blanco | `--white` / `border: 2px solid white` | Calls-to-action |
| **Feature cards** | Blanco | `--white` | Contraste sobre fondo blanco |
| **Service items** | Blanco + borde izq verde | left border 4px | Subtil, elegante |
| **Hover states (cards)** | Gris suave | `--soft-gray` | Feedback visual |
| **Feature icons** | Degradado verde | `linear-gradient(135deg, var(--primary-green), var(--light-green))` | Atractivos, modernos |
| **Active service header** | Verde primario (fondo) + blanco (texto) | `--primary-green` bg | Indicador de estado |
| **Backgrounds de secciones** | Blanco (principal) + soft-gray (variante) | `--white` / `--soft-gray` | Separación visual |

### Gradientes Especiales

1. **Feature/Service icons:** `linear-gradient(135deg, #2d7d32, #4caf50)` - Verde oscuro → claro
2. **Featured service (Industria Petrolera):** `linear-gradient(135deg, rgba(76,175,80,0.15), rgba(27,94,32,0.1))` - Verde muy suave
3. **Gold icon (Featured only):** `linear-gradient(135deg, #FFD700, #FFA500)` - Dorado → naranja
4. **Special sections (Qualitat/Escadril):** `linear-gradient(135deg, #f8f9fa, #e9ecef)` - Gris muy suave

### Evaluación de Contraste

- ✅ Verde oscuro (#2d7d32) sobre blanco: Excelente contraste (WCAG AA+)
- ✅ Verde claro (#4caf50) sobre blanco: Bueno (WCAG AA)
- ✅ Textos oscuros (#333) sobre blanco: Excelente
- ✅ Textos blancos sobre verde oscuro (#2d7d32): Excelente
- ⚠️ Textos blancos sobre overlay 50% semi-transparente: Bueno (depende de imagen)
- ⚠️ Gris medio sobre blanco: Legible pero no óptimo para accesibilidad

**Conclusión:** Paleta es coherente, moderna, corporativa con tonos verdes que transmiten seguridad/confianza

---

## 2. TIPOGRAFÍA

### Fuente Principal
- **Family:** Poppins (Google Fonts)
- **Weights utilizados:** 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Fallback:** sans-serif

### Jerarquía de Tamaños

| Elemento | Tamaño | Weight | Line-height | Notas |
|----------|--------|--------|------------|-------|
| **h1 (Hero/Page headers)** | 3.5rem / 56px | 700 | Default | Text-shadow: 2px 2px 4px |
| **h2 (Section titles)** | 2.5rem / 40px | 700 | Default | Color: primary-green |
| **h3 (Card titles/subsections)** | 1.3rem / 20.8px | 600 | Default | Modales, profesionales |
| **h4 (Modal CV sections)** | 1.2rem / 19.2px | 600 | Default | Color: primary-green |
| **h5 (Subsection titles)** | 1.1rem / 17.6px | 600 | Default | Color: primary-green |
| **Body text (párrafos)** | 1rem / 16px | 400 | 1.6 | Color: dark-gray (#333) |
| **Secondary text** | 1rem / 16px | 400 | 1.6 | Color: medium-gray (#666) |
| **Small text (hints, labels)** | 0.9rem / 14.4px | 400 | 1.6 | Color: medium-gray |
| **CTA button text** | 1.1rem / 17.6px | 600 | Default | Poppins, bold |
| **Feature card description** | 0.95rem / 15.2px | 400 | 1.8 | Color: medium-gray |

### Propiedades Globales

```css
body {
    font-family: 'Poppins', sans-serif;
    line-height: 1.6;              /* Defecto para todo */
    color: var(--dark-gray);       /* #333 */
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
}
```

### Aplicación Práctica

- **Índice (index.html):** Poppins en todos los tamaños descritos arriba
- **Servicios (servicios.html):** Mismo esquema + tamaños extra para CVs
- **Contacto (contacto.html):** Mismo esquema

**Conclusión:** Tipografía moderna, legible, coherente. Excelente escalabilidad.

---

## 3. JERARQUÍA VISUAL Y ORDEN VISUAL

### Nivel 1: HEROICO (Máxima Atención)

**Ubicación:** Tope de cada página  
**Características:**
- Alto: 100vh (full viewport height)
- Background: Imágenes de impacto (guardia1.webp, servicios.webp)
- Overlay: Oscuro 50% rgba(0,0,0,0.5)
- Contenido:
  - H1 de 3.5rem (blanco, text-shadow)
  - P descriptivo 1.3rem (blanco, font-weight 300)
  - 2 CTA buttons (blanco primario + secondary transparente)
- Animación: fadeInUp 1s ease
- Z-index: 1

**Impacto Visual:** ⭐⭐⭐⭐⭐ (Máximo)

**Ejemplos:**
- Index: "Seguridad y Servicios | Brindamos soluciones integrales..."
- Servicios: Heading similar + descripción

---

### Nivel 2: DESTACADO (Énfasis Principal)

**A) Feature Cards Grid (Index)**

```
┌─────────────────────────────────────┐
│     ¿Por qué elegir Malal?          │ ← h2 verde primario
│ Somos líderes en seguridad...       │ ← p gris
├─────────────────────────────────────┤
│ [Card] [Card] [Card]                │ ← 3 columnas grid (auto-fit 300px min)
│ [Card] [Card] [Card]                │
└─────────────────────────────────────┘
```

**Card estructura:**
- Padding: 2rem
- Border-radius: 15px
- Box-shadow: 0 5px 25px rgba(0,0,0,0.1)
- Animación entrada: opacity 0 → 1, transform translateY(50px) → 0
- Hover: translateY(-5px), shadow aumenta

**Elemento interno (animated):**
```
Feature Header
├─ Icon (50x50px, degradado verde)
├─ Content Wrapper
│  ├─ h3 (título)
│  └─ .feature-hint (opacity 0 → 1 on hover)
└─ Toggle Icon (chevron-down)

Feature Content (expandible)
└─ Párrafo descriptivo
```

**Impacto Visual:** ⭐⭐⭐⭐ (Alto)

---

**B) Featured Service (Servicios - "Industria Petrolera y Minera")**

```
┌──────────────────────────────────────┐
│ 🌟 FEATURED SERVICE GLOW             │
│ ├─ Background gradient suave verde   │
│ ├─ Border izq: 4px primary-green     │
│ ├─ Animación: featured-pulse (glow)  │
│ ├─ Service header                    │
│ │  ├─ Icon: Degradado oro brillante  │
│ │  ├─ Title: Primary-green, bold     │
│ │  └─ Animation: icon-bounce         │
│ └─ Shine effect (derecha a izq)      │
└──────────────────────────────────────┘
```

**Animaciones:**
- `featured-pulse`: 3s, shadow oscila 0.2 → 0.3 opacity
- `featured-shine`: 3s, línea derecha → izquierda
- `icon-bounce`: 2s, translateY(0) ↔ translateY(-5px)

**Impacto Visual:** ⭐⭐⭐⭐⭐ (Máximo dentro de servicios)

---

### Nivel 3: CONTENIDO PRINCIPAL (Información)

**A) Service Items (Lista de servicios)**

Estructura por item:
```
┌─────────────────────────────────┐
│ Header (clickable)              │
├─ Icon (50x50 gradient)          │
├─ Title (1.3rem, bold)           │
├─ Arrow (chevron rotate 0→180°)  │
├─────────────────────────────────┤
│ Content (display: none → block)  │ ← Animado al abrir
├─ Description (1rem, normal)     │
├─ Features list (con íconos)     │
├─ Service image (300px alto)     │
└─ Professional profiles          │
└─────────────────────────────────┘
```

**Estilos:**
- Border-radius: 15px
- Box-shadow: 0 2px 10px rgba(0,0,0,0.1)
- Border-left: 4px solid primary-green
- Margin-bottom: 1rem
- Padding header: 1.5rem 2rem

**Animación contenido:**
- Max-height from 0 → (calculated)
- Opacity from 0 → 1
- Duración: 0.3s ease

**Impacto Visual:** ⭐⭐⭐ (Medio)

---

**B) Professional Modals**

Trigger: Tarjetas de profesionales (professional-card)
```
Professional Card
├─ Image (circular implied, 150px)
├─ Name (bold, primary-green)
├─ Title/Role (smaller)
└─ "Ver CV completo" (verde, underline hover)
```

Modal estructura (on click):
```
┌──────────────────────────────┐
│ X (close, top-right)         │
├──────────────────────────────┤
│ Header                       │
├─ Photo (150px avatar)        │
├─ Name (h2, bold)             │
├─ Role (h3, smaller)          │
└──────────────────────────────┤
│ Body (white bg)              │
├─ CV Sections (.cv-section)   │
│  ├─ Formación                │
│  ├─ Experiencia              │
│  ├─ Cursos & Certificaciones │
│  └─ QR code (si existe)      │
└──────────────────────────────┘
```

**Estilos:**
- Position: fixed fullscreen
- Background: rgba(0,0,0,0.7)
- Modal content:
  - Max-width: 600px
  - Background: white
  - Border-radius: 20px
  - Box-shadow: 0 10px 40px rgba(0,0,0,0.3)
- Modal header:
  - Background: linear-gradient(135deg, primary-green, light-green)
  - Color: white
  - Padding: 2rem
  - Flex layout (avatar + info)

**Animación entrada:**
- Scale: 0.9 → 1
- Opacity: 0 → 1
- Duración: 300ms ease

**Impacto Visual:** ⭐⭐⭐⭐ (Alto quando abierto)

---

### Nivel 4: SOPORTE Y CONTEXTO (Secundario)

**A) Institutos CTA Section (index.html)**

Ubicación: Entre features y profesionales
```
┌─────────────────────────────────┐
│ Graduation Cap Icon             │
│ h3: "¿Buscás Capacitación..."   │
│ p: "Somos representantes..."    │
│ Button: "Ver Institutos →"      │
└─────────────────────────────────┘
```

**Estilos:**
- Padding: 6rem 0
- Background: white (default) o light-gray variant
- Flex centering
- Icon: 2rem
- Button: Primary-green bg, white text

**Impacto Visual:** ⭐⭐ (Bajo-Medio)

---

**B) Professionals Grid**

```
┌─────────────┬─────────────┬─────────────┐
│ Profile 1   │ Profile 2   │ Profile 3   │
├─────────────┼─────────────┼─────────────┤
│ Image (150) │ Image (150) │ Image (150) │
│ Name        │ Name        │ Name        │
│ Role        │ Role        │ Role        │
│ View CV...  │ View CV...  │ View CV...  │
└─────────────┴─────────────┴─────────────┘
```

**Card estructura:**
- Grid: 5 columns desktop, responsive
- Text-align: center
- Onclick: abre modal
- Hover: slight shadow increase

**Impacto Visual:** ⭐⭐⭐ (Medio)

---

### Nivel 5: DECORATIVO (Información mínima)

**A) Footer**
- Padding: 2rem 0
- Background: dark-gray (#333) típicamente
- Color texto: white / light
- Tamaño texto: small
- Contenido: Logo + copyright

**B) Whatsapp Float Button**
- Position: fixed, bottom-right
- Icon: Whatsapp verde
- Animación: Pulse infinita
- Hover: Scale 1.1

**Impacto Visual:** ⭐ (Mínimo)

---

## 4. ESPACIADO Y LAYOUT

### Márgenes y Padding Estándar

```css
Secciones (padding vertical):  6rem 0          /* 96px */
Containers (padding horizontal): 0 2rem        /* 32px */
Cards (padding):               2rem            /* 32px */
Service headers (padding):     1.5rem 2rem     /* 24px v, 32px h */
Feature gap (grid):            2rem            /* 32px */
Service gap:                   1rem            /* 16px */
Line-height body:              1.6             /* 25.6px for 16px text */
```

### Responsive Breakpoints

| Breakpoint | Uso | Aplicación |
|-----------|-----|------------|
| **1200px+** | Desktop | Grid 3 columnas, layouts complejos |
| **1024px** | Tablet land | Grid 2-3 columnas, reducir gaps |
| **768px** | Tablet port | Grid 2 columnas, max-width reducido |
| **480px** | Mobile | 1 columna, padding reducido |

**Observación:** No hay media queries explícitas mostradas pero se infiere uso de `auto-fit` en grid y `max-width`

---

### Grid Layouts Específicos

**Feature Grid (index.html):**
```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
gap: 2rem;
```

**Professional Grid:**
```css
display: grid;
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
/* Inferred, similar structure */
```

**Service Grid (servicios.html - within service-details):**
```css
display: grid;
grid-template-columns: 1fr 200px;    /* Description + right sidebar */
gap: 2rem;
```

---

## 5. ANIMACIONES Y TRANSICIONES

### Variables de Timing

```css
--transition-fast: 0.2s ease      /* Iconos, hover rápidos */
--transition-normal: 0.3s ease    /* Modales, cards, típicos */
```

### Animaciones Keyframe

| Nombre | Duración | Efecto | Uso |
|--------|----------|--------|-----|
| fadeInUp | 1s ease | Opacity 0→1 + translateY(50px→0) | Hero content, entrada de página |
| featured-pulse | 3s ease-in-out | Box-shadow oscilante | Featured service, glow |
| featured-shine | 3s ease-in-out | Línea luz izq→der | Featured service, efecto shine |
| icon-bounce | 2s ease-in-out | translateY(0↔5px) | Featured service icon |

### Transiciones (Transition property)

| Elemento | Propiedades | Duración | Timing |
|----------|-------------|----------|--------|
| Logo | transform | 0.3s / 0.3s | ease |
| Nav links | color | 0.3s | ease |
| CTA buttons | transform, box-shadow | 0.2s (fast) | ease |
| Feature cards | all (transform, shadow) | 0.3s | ease |
| Service headers | all | 0.3s | ease |
| Service arrows | transform (rotate) | 0.3s | ease |
| Modales | transform (scale), opacity | 0.3s | ease |
| Images (hover) | transform (scale) | 0.3s | ease |

### Efectos on Hover/Active

**CTA Buttons:**
- Primary: translateY(-2px) + shadow aumenta
- Secondary: Fondo blanco, color invierte

**Feature Cards:**
- translateY(-5px)
- Shadow: 0 5px 25px → 0 10px 30px
- Feature hint: opacity 0→1, translateY(0)
- Feature toggle icon: scale 1→1.05, color verde

**Service Headers:**
- Background: white → soft-gray (normal)
- Background: primary-green + white text (active)
- Arrow: rotate 0→180° (active)

**Professional Cards:**
- Slight shadow increase (subtle)
- Modal abre con scale + opacity

**Images:**
- Zoom: scale 1→1.05 o 1.1 (hover en images/logos)

---

## 6. COMPONENTES VISUALES ESPECIALES

### Header Navbar

**Estado default:**
- Position: fixed top
- Background: rgba(255,255,255,0.95) + backdrop-filter blur(10px)
- Padding: 1rem 0
- Z-index: 1000 (index) / 1001 (servicios)

**Estado scrolled (.scrolled class):**
- Box-shadow: 0 2px 20px rgba(0,0,0,0.1)

**Estructura interna:**
```
┌─────────────────────────────────┐
│ Logo (80px altura) | Nav | Spacer │
├─────────────────────────────────┤
│ Home | Servicios | Contacto     │
└─────────────────────────────────┘
```

---

### Modal System

**Características:**
- Overlay: rgba(0,0,0,0.7), position fixed fullscreen
- Modal content: Centered, max-width 600px, border-radius 20px
- Close button: top-right, cursor: pointer, opacity hover
- Header: Gradient verde primario, padding 2rem, flex
- Body: white background, padding 2rem
- CV Sections: .cv-section con h4 titles y listas

**Z-index:** ~9999 (asumido, sobre header)

---

### Service Accordion Pattern

**Patrón:**
- Todos cerrados por default
- Click header: abre contenido, anima height + opacity
- Contenido: display none → block, animation suave
- Arrow: rotate animado
- Active indicator: header fondo verde primario, texto blanco

**Nota:** Sin pattern de "solo uno abierto" aparentemente, cada accordion es independiente

---

## 7. ESTADOS VISUALES RESPONSIVE

### Desktop (1200px+)
- Feature grid: 3 columnas
- Service details: 2 columnas (description | sidebar)
- Professional grid: 5 items por fila

### Tablet (768px - 1023px)
- Feature grid: 2 columnas
- Service details: 1 columna (stack vertical)
- Professional grid: 3-4 items por fila

### Mobile (480px - 767px)
- Feature grid: 1 columna
- All services: vertical stack
- Professional grid: 2 items por fila (o 1 si muy pequeño)
- Header: Mobile toggle hamburger (display: none → flex)
- CTA buttons: Flex-wrap wrapping

---

## 8. PATRONES VISUALES CLAVE

### Patrón 1: Tarjeta Elevada (Elevation)
```
Feature Card
├─ Sombra: 0 5px 25px rgba(0,0,0,0.1)
├─ Border-radius: 15px
├─ Padding: 2rem
├─ Hover: Shadow aumenta, translateY(-5px)
```
**Uso:** Feature cards, professional cards, service items

---

### Patrón 2: Borde Izquierdo Verde
```
.service-item, .category-section
├─ Border-left: 4px solid var(--primary-green)
├─ Propósito: Indicador visual, coherencia
```
**Uso:** Services, categorías, special sections

---

### Patrón 3: Gradiente Verde Dual
```
linear-gradient(135deg, #2d7d32, #4caf50)
├─ Propósito: Iconos, botones, efectos
├─ Dirección: 135° (arriba-izq → abajo-der)
```
**Uso:** Feature icons, service icons, botones

---

### Patrón 4: Header Modal Gradient
```
.modal-header
├─ Background: linear-gradient(135deg, primary-green, light-green)
├─ Color: white
├─ Layout: Flex con foto + info
```
**Uso:** Professional modals, institutos

---

### Patrón 5: Contenedor Suave (Soft Gray Background)
```
.service-content, .soft-section
├─ Background: var(--soft-gray) #f5f5f5
├─ Propósito: Separación visual sutil
```
**Uso:** Service expanded content, alternancia secciones

---

## 9. TIPOGRAFÍA ESPECÍFICA POR PÁGINA

### Index.html
- Hero h1: 3.5rem verde-blanco, text-shadow
- Section-title h2: 2.5rem primary-green
- Feature card h3: Tamaño normal dentro de header (flexible)
- Button text: 1.1rem, 600 weight
- Body text: estándar

### Servicios.html
- Page-header h1: 3.5rem blanco, text-shadow
- Service-title h3: 1.3rem, 600 weight
- CV section h4: 1.2rem primary-green
- Experience item h5: 1.1rem primary-green
- List items: 0.9-1rem, medium-gray

### Contacto.html
- Page-header h1: 3.5rem blanco, text-shadow
- Contact item h3: probablemente 1.3rem
- Párrafos: estándar

---

## 10. COLOR APLICADO POR CONTEXTO

### Zona Hero (todas las páginas)
- Background: Imágen + overlay oscuro 50%
- Textos: Blanco
- Botones: Blanco (primary) / Transparente + borde blanco (secondary)
- Text-shadow: 2px 2px 4px rgba(0,0,0,0.3)

### Zona Contenido Principal
- Background: Blanco (#fff)
- Títulos (h2): Primary-green (#2d7d32)
- Subtítulos (h3/h4): Normal (dark-gray) o primary-green (CVs)
- Textos: dark-gray para h1-h3, medium-gray para descriptivos
- Iconos: Primary-green o gradiente verde

### Zona Modales
- Overlay fondo: rgba(0,0,0,0.7)
- Modal bg: white
- Header: Gradient verde (136deg direction)
- Textos: White (header), dark-gray (body)
- Links/CTAs: Primary-green

---

## 11. OBSERVACIONES DE DISEÑO ACTUAL

### Fortalezas Visuales
✅ Paleta coherente (verde corporativo marca fuerte)  
✅ Tipografía moderna y legible (Poppins, excelente escalabilidad)  
✅ Jerarquía clara (hero > featured > contenido > soporte)  
✅ Espaciado generoso (respira visualmente)  
✅ Animaciones sutiles (no abrumadora, profesional)  
✅ Accesibilidad decente (buenos contrastes, layout sensible)  
✅ Modales bien diseñados (gradiente header, estructura clara)  
✅ Patrones visuales consistentes (borde verde, cards elevadas)

### Áreas Neutrales/Neutras
⚪ Imágenes de hero (guardia1.webp, servicios.webp) - sin evaluación de calidad  
⚪ Avatares de profesionales - algunos placeholder icons vs. fotos  
⚪ Responsive media queries - no explícitamente vistas, asumidas

### Potenciales Mejoras Futuras (NO aplicadas)
📝 Aumentar tamaño h1 en mobile (3.5rem es grande)  
📝 Aumentar contraste medium-gray (#666) con white fondo  
📝 Mejorar mobile nav toggle visual feedback  
📝 Considerar animaciones entrada scroll (fade-in) para cards  
📝 Optimizar service image aspect ratios responsive  
📝 Revisar QR code sizing en modales  

---

## 12. CONCLUSIÓN

**Estado Actual:** El sitio MalalSAS tiene un diseño visual coherente, profesional, corporativo.

**Identidad Visual:** Verde + Blanco + Grises = Seguridad, Confianza, Profesionalismo

**Estructura:** Jerárquica clara (Hero → Featured → Contenido → Soporte)

**Implementación:** Vanilla CSS/JS sin frameworks, optimizado para performance, animaciones sutiles

**Listo para Iteración:** Todas las métricas de estética documentadas, listos para cambios coherentes siguiendo este análisis.

---

**Documento generado:** 26/03/2026  
**Continuidad:** Usar como referencia para Phase 2 (aesthetic iteration)
