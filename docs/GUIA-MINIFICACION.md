# 📦 GUÍA RÁPIDA: MINIFICACIÓN DE CSS Y JS

## ¿Por qué minificar?

- **Reducción de tamaño:** 20-40% menos de peso
- **Carga más rápida:** Menos bytes = menos tiempo de descarga
- **Mejor SEO:** Google premia sitios rápidos
- **Ahorro de bandwidth:** Menos datos transferidos

---

## OPCIÓN 1: Herramientas Online (Más Fácil)

### **Para CSS:**

1. **CSS Minifier** - https://cssminifier.com/
   - Abrir el archivo `src/css/style.css`
   - Copiar todo el contenido
   - Pegar en cssminifier.com
   - Click en "Minify"
   - Guardar como `style.min.css`

2. **Toptal CSS Minifier** - https://www.toptal.com/developers/cssminifier
   - Similar al anterior
   - Opción de subir archivo directamente

### **Para JavaScript:**

1. **JSCompress** - https://jscompress.com/
   - Subir archivo `src/js/index.js`
   - Click en "Compress JavaScript"
   - Descargar `index.min.js`

2. **JavaScript Minifier** - https://www.toptal.com/developers/javascript-minifier
   - Pegar código
   - Minificar
   - Guardar versión minificada

---

## OPCIÓN 2: Herramientas de Escritorio

### **Windows:**

**1. Prepros** (Recomendado)
- Descargar: https://prepros.io/
- Interfaz visual
- Auto-minificación en guardar
- Soporta CSS, JS, SCSS, etc.

**2. Koala**
- Descargar: http://koala-app.com/
- Gratuito y open source
- Drag & drop de archivos

### **VSCode Extensions:**

1. **Minify** por HookyQR
   - Instalar desde marketplace
   - Botón derecho → Minify

2. **JS & CSS Minifier** por olback
   - Minifica con un click
   - Crea archivos `.min.*` automáticamente

---

## OPCIÓN 3: Línea de Comandos (Avanzado)

### **Requisitos:**
- Node.js instalado

### **Para CSS (cssnano):**

```bash
# Instalar globalmente
npm install -g cssnano-cli

# Minificar un archivo
cssnano src/css/style.css src/css/style.min.css

# Minificar todos los CSS
cssnano src/css/*.css --dir src/css/min/
```

### **Para JavaScript (Terser):**

```bash
# Instalar globalmente
npm install -g terser

# Minificar un archivo
terser src/js/index.js -o src/js/index.min.js

# Con sourcemap (para debugging)
terser src/js/index.js -o src/js/index.min.js --source-map
```

---

## DESPUÉS DE MINIFICAR

### **Estructura de archivos recomendada:**

```
src/
├── css/
│   ├── style.css          (original - mantener)
│   ├── style.min.css      (minificado - usar en producción)
│   ├── servicios.css
│   ├── servicios.min.css
│   ├── contacto.css
│   └── contacto.min.css
├── js/
│   ├── index.js           (original)
│   ├── index.min.js       (minificado)
│   ├── servicios.js
│   ├── servicios.min.js
│   ├── contacto.js
│   └── contacto.min.js
```

### **Actualizar referencias en HTML:**

**index.html:**
```html
<!-- CAMBIAR DE: -->
<link rel="stylesheet" href="src/css/style.css?v=20251009-seo">
<script src="src/js/index.js?v=20251009-seo"></script>

<!-- A: -->
<link rel="stylesheet" href="src/css/style.min.css?v=20251009-seo">
<script src="src/js/index.min.js?v=20251009-seo"></script>
```

**servicios.html:**
```html
<!-- CAMBIAR DE: -->
<link rel="stylesheet" href="src/css/servicios.css?v=20251009-seo">
<script src="src/js/servicios.js?v=20251009-seo"></script>

<!-- A: -->
<link rel="stylesheet" href="src/css/servicios.min.css?v=20251009-seo">
<script src="src/js/servicios.min.js?v=20251009-seo"></script>
```

**contacto.html:**
```html
<!-- CAMBIAR DE: -->
<link rel="stylesheet" href="src/css/contacto.css?v=20251009-seo">
<script src="src/js/contacto.js?v=20251009-seo"></script>

<!-- A: -->
<link rel="stylesheet" href="src/css/contacto.min.css?v=20251009-seo">
<script src="src/js/contacto.min.js?v=20251009-seo"></script>
```

---

## CHECKLIST DE MINIFICACIÓN

- [ ] Minificar `style.css` → `style.min.css`
- [ ] Minificar `servicios.css` → `servicios.min.css`
- [ ] Minificar `contacto.css` → `contacto.min.css`
- [ ] Minificar `index.js` → `index.min.js`
- [ ] Minificar `servicios.js` → `servicios.min.js`
- [ ] Minificar `contacto.js` → `contacto.min.js`
- [ ] Actualizar referencias en `index.html`
- [ ] Actualizar referencias en `servicios.html`
- [ ] Actualizar referencias en `contacto.html`
- [ ] Probar que todo funciona correctamente
- [ ] Medir mejora con PageSpeed Insights

---

## AHORRO ESPERADO

### **Antes de minificar:**
- `style.css`: ~50-60KB
- `servicios.css`: ~80-90KB
- `contacto.css`: ~30-40KB
- `index.js`: ~15-20KB
- `servicios.js`: ~10-12KB
- `contacto.js`: ~5-8KB
- **TOTAL:** ~190-230KB

### **Después de minificar:**
- `style.min.css`: ~35-40KB (**-30%**)
- `servicios.min.css`: ~55-65KB (**-30%**)
- `contacto.min.css`: ~20-25KB (**-30%**)
- `index.min.js`: ~10-12KB (**-30%**)
- `servicios.min.js`: ~7-9KB (**-25%**)
- `contacto.min.js`: ~3-5KB (**-30%**)
- **TOTAL:** ~130-156KB (**~32% de reducción**)

---

## BENEFICIOS MEDIBLES

- **Tiempo de carga:** Reducción de 200-500ms
- **PageSpeed Score:** +5-10 puntos
- **Bandwidth:** Ahorro del 30% en transferencia
- **SEO:** Mejor ranking por velocidad

---

## IMPORTANTE: ¡NO BORRAR ORIGINALES!

Siempre mantener los archivos `.css` y `.js` originales:
- Son más fáciles de leer y mantener
- Necesarios para futuras modificaciones
- Los `.min.*` son solo para producción

**Workflow recomendado:**
1. Editar archivos originales (`.css`, `.js`)
2. Re-minificar después de cambios
3. Subir versiones minificadas a producción
4. Mantener originales en repositorio

---

## AUTOMATIZACIÓN (Opcional)

Si usas Git, puedes agregar un hook pre-commit:

```bash
# .git/hooks/pre-commit
#!/bin/bash

# Minificar CSS
cssnano src/css/style.css src/css/style.min.css
cssnano src/css/servicios.css src/css/servicios.min.css
cssnano src/css/contacto.css src/css/contacto.min.css

# Minificar JS
terser src/js/index.js -o src/js/index.min.js
terser src/js/servicios.js -o src/js/servicios.min.js
terser src/js/contacto.js -o src/js/contacto.min.js

echo "✅ Archivos minificados"
```

---

**Última actualización:** 09/10/2025  
**Creado por:** GitHub Copilot para MalalSAS
