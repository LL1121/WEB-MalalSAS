# 🚀 GUÍA DE DEPLOYMENT - MALALSAS

## ✅ CHECKLIST PRE-DEPLOYMENT

Antes de subir los cambios al servidor, verifica:

- [x] **Todos los archivos modificados guardados**
- [x] **Versionado actualizado** (?v=20251009-seo)
- [x] **Schema Markup validado** (validator.schema.org)
- [ ] **CSS/JS minificados** (opcional pero recomendado)
- [ ] **Imágenes optimizadas** (opcional)
- [x] **.htaccess configurado para producción**
- [x] **Sitemap.xml actualizado**
- [x] **Meta tags verificados**

---

## 📦 ARCHIVOS A SUBIR

### **Archivos MODIFICADOS (obligatorio subir):**

```
✅ index.html
✅ servicios.html
✅ contacto.html
✅ sitemap.xml
✅ .htaccess

Opcional (si minificas):
⚡ src/css/style.min.css
⚡ src/css/servicios.min.css
⚡ src/css/contacto.min.css
⚡ src/js/index.min.js
⚡ src/js/servicios.min.js
⚡ src/js/contacto.min.js
```

### **Archivos NUEVOS (documentación - opcional subir):**

```
📄 OPTIMIZACIONES-SEO-PERFORMANCE.md
📄 GUIA-MINIFICACION.md
📄 QUICK-WINS-SEO.md
📄 RESUMEN-OPTIMIZACIONES.md
📄 GUIA-DEPLOYMENT.md (este archivo)
```

**Nota:** Los archivos .md son documentación y NO es necesario subirlos al servidor de producción.

---

## 🔧 MÉTODOS DE DEPLOYMENT

### **OPCIÓN 1: FTP/SFTP (Más Común)**

#### **Software Recomendado:**
- **FileZilla** (gratuito): https://filezilla-project.org/
- **WinSCP** (Windows): https://winscp.net/
- **Cyberduck** (Mac): https://cyberduck.io/

#### **Pasos:**
1. Conectar al servidor FTP
2. Navegar a la carpeta raíz del sitio (usualmente `/public_html/` o `/www/`)
3. **Hacer BACKUP de archivos actuales** (descargar a tu PC)
4. Subir archivos modificados uno por uno
5. Verificar permisos (644 para archivos, 755 para carpetas)
6. Verificar que `.htaccess` tiene permisos 644

#### **Orden de Subida:**
```
1º → .htaccess (importante primero)
2º → sitemap.xml
3º → index.html
4º → servicios.html
5º → contacto.html
6º → CSS minificados (si los tienes)
7º → JS minificados (si los tienes)
```

---

### **OPCIÓN 2: cPanel File Manager**

1. Loguear en cPanel
2. Ir a "Administrador de archivos"
3. Navegar a `/public_html/`
4. **Hacer backup:** Seleccionar todos → Comprimir → Descargar
5. Subir archivos modificados (botón "Upload")
6. Editar `.htaccess` directamente si es necesario
7. Verificar permisos

---

### **OPCIÓN 3: Git (Si usas control de versiones)**

```bash
# En tu repositorio local
git add .
git commit -m "SEO y Performance: Schema Markup, .htaccess optimizado, meta tags"
git push origin main

# En el servidor (si tienes acceso SSH)
cd /path/to/website
git pull origin main
```

---

### **OPCIÓN 4: Rsync (Avanzado - SSH requerido)**

```bash
rsync -avz --exclude='.git' --exclude='*.md' \
  /ruta/local/malalsas/ \
  usuario@servidor.com:/var/www/html/
```

---

## ⚠️ IMPORTANTE: BACKUP

### **ANTES DE SUBIR CUALQUIER ARCHIVO:**

1. **Descargar backup completo del sitio actual**
2. Comprimir en ZIP con fecha: `malalsas-backup-09-10-2025.zip`
3. Guardar en lugar seguro

### **Comando para backup (si tienes SSH):**
```bash
tar -czf malalsas-backup-$(date +%Y%m%d).tar.gz /var/www/html/
```

---

## 🧪 TESTING POST-DEPLOYMENT

### **Inmediatamente después de subir:**

1. **Verificar carga del sitio:**
   - https://malalsas.com/
   - https://malalsas.com/servicios.html
   - https://malalsas.com/contacto.html

2. **Limpiar caché:**
   - Navegador: Ctrl + Shift + R (Windows/Linux) o Cmd + Shift + R (Mac)
   - Si usas Cloudflare: Purge All Cache

3. **Verificar que CSS/JS cargan:**
   - F12 → Network tab
   - Recargar página
   - Ver que los archivos con `?v=20251009-seo` se cargan correctamente

4. **Testear funcionalidades:**
   - ✅ Menú de navegación
   - ✅ Carrusel de equipamiento
   - ✅ Carrusel de clientes
   - ✅ Modales de profesionales
   - ✅ Botón de WhatsApp
   - ✅ Acordeones de servicios
   - ✅ Links a redes sociales

5. **Verificar móvil:**
   - Abrir en smartphone real
   - O usar Chrome DevTools (F12 → Toggle device toolbar)

---

## 🔍 VALIDACIÓN SEO

### **1. Schema Markup Validator**
```
https://validator.schema.org/

Pasos:
1. Ir a la URL
2. Pegar URL completa: https://malalsas.com/
3. Click en "Run Test"
4. Verificar 0 errores
5. Repetir para /servicios.html y /contacto.html
```

### **2. Google Rich Results Test**
```
https://search.google.com/test/rich-results

Pasos:
1. Ingresar URL
2. Click en "Test URL"
3. Verificar que detecta LocalBusiness
4. Ver preview de cómo se verá en Google
```

### **3. PageSpeed Insights**
```
https://pagespeed.web.dev/

Pasos:
1. Ingresar URL: https://malalsas.com/
2. Analizar móvil y desktop
3. Objetivo: >90 en Performance
4. Screenshot de resultados
```

### **4. Mobile-Friendly Test**
```
https://search.google.com/test/mobile-friendly

Verificar que pasa la prueba
```

---

## 🐛 TROUBLESHOOTING COMÚN

### **Problema 1: El sitio muestra error 500**

**Causa:** Error en `.htaccess`

**Solución:**
1. Renombrar `.htaccess` a `.htaccess.old`
2. Verificar que el sitio carga
3. Revisar sintaxis del `.htaccess`
4. Subir versión corregida

**Verificar:**
```apache
# Asegurarse que estas directivas están disponibles en el servidor:
<IfModule mod_deflate.c>  ✅ Debe estar habilitado
<IfModule mod_expires.c>  ✅ Debe estar habilitado
<IfModule mod_headers.c>  ✅ Debe estar habilitado
<IfModule mod_rewrite.c>  ✅ Debe estar habilitado
```

### **Problema 2: CSS/JS no se actualizan**

**Causa:** Caché del navegador o servidor

**Solución:**
1. Limpiar caché: Ctrl + Shift + R
2. Verificar versionado: `?v=20251009-seo`
3. Si persiste, cambiar versión a `?v=20251009-v2`
4. Purgar caché de Cloudflare (si aplica)

### **Problema 3: Schema Markup no valida**

**Causa:** Error de sintaxis en JSON-LD

**Solución:**
1. Copiar el script JSON-LD
2. Pegar en JSONLint: https://jsonlint.com/
3. Corregir errores (comas, comillas)
4. Volver a subir archivo

### **Problema 4: Compresión GZIP no funciona**

**Verificar:**
```bash
# Desde terminal o online tool
curl -H "Accept-Encoding: gzip,deflate" -I https://malalsas.com/
```

Debe mostrar: `Content-Encoding: gzip`

**Si no funciona:**
- Verificar que `mod_deflate` está habilitado
- Contactar soporte del hosting

---

## 📊 MONITOREO POST-DEPLOYMENT

### **Día 1-7:**
- [ ] Verificar errores en Search Console
- [ ] Revisar logs del servidor
- [ ] Monitorear tráfico en Analytics
- [ ] Testear en diferentes navegadores

### **Semana 2:**
- [ ] Enviar sitemap en Search Console
- [ ] Verificar indexación de páginas
- [ ] Revisar Core Web Vitals
- [ ] Analizar posiciones en keywords

### **Mes 1:**
- [ ] Comparar tráfico orgánico vs mes anterior
- [ ] Verificar aparición de Rich Snippets
- [ ] Analizar conversiones
- [ ] Optimizaciones adicionales según datos

---

## 🔐 CONFIGURACIÓN HTTPS (SI TIENES SSL)

Si el sitio tiene certificado SSL/TLS, descomenta en `.htaccess`:

```apache
# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Strict Transport Security
Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
```

**Verificar:**
1. https://malalsas.com/ carga correctamente
2. http://malalsas.com/ redirige a HTTPS
3. Candado verde en navegador

---

## 📞 CONTACTOS IMPORTANTES

### **Proveedor de Hosting:**
- Nombre: ______________
- URL cPanel: ______________
- Usuario FTP: ______________
- Soporte: ______________

### **Dominio:**
- Registrador: ______________
- Panel DNS: ______________
- Email admin: ______________

### **Recursos Técnicos:**
- Developer: Lyntrix / GitHub Copilot
- Email soporte: ______________

---

## ✅ POST-DEPLOYMENT CHECKLIST

### **Inmediato (hacer HOY):**
- [ ] Sitio carga sin errores
- [ ] Todas las páginas accesibles
- [ ] CSS/JS cargan correctamente
- [ ] WhatsApp button funciona
- [ ] Carruseles funcionan
- [ ] Modales abren/cierran
- [ ] Menú responsive funciona
- [ ] Schema Markup valida

### **Esta Semana:**
- [ ] PageSpeed >90
- [ ] Google Search Console configurado
- [ ] Sitemap enviado
- [ ] Analytics tracking
- [ ] Backup verificado

### **Este Mes:**
- [ ] Minificar CSS/JS
- [ ] Convertir imágenes a WebP
- [ ] Implementar Quick Wins
- [ ] Monitorear tráfico orgánico

---

## 🎯 OBJETIVOS MEDIBLES

### **Week 1:**
- ✅ 0 errores de validación
- ✅ PageSpeed >90
- ✅ Schema Markup indexado

### **Month 1:**
- 📈 +20% tráfico orgánico
- 📈 Rich Snippets apareciendo
- 📈 CTR mejorado

### **Month 3:**
- 🚀 Top 3 en keywords locales
- 🚀 +50% conversiones
- 🚀 Consolidación SEO

---

## 🆘 SOPORTE DE EMERGENCIA

### **Si algo sale mal:**

1. **Restaurar backup inmediatamente**
2. Contactar soporte del hosting
3. Revisar logs del servidor (cPanel → Error Log)
4. Desactivar `.htaccess` temporalmente
5. Documentar el error para futura referencia

### **Logs importantes:**
```
- Error Log: /var/log/apache2/error.log
- Access Log: /var/log/apache2/access.log
- PHP Errors: /var/log/php-errors.log
```

---

## 📚 DOCUMENTACIÓN DE REFERENCIA

Después del deployment, consultar:

1. `OPTIMIZACIONES-SEO-PERFORMANCE.md` - Guía completa
2. `QUICK-WINS-SEO.md` - Mejoras adicionales
3. `RESUMEN-OPTIMIZACIONES.md` - Resumen ejecutivo
4. `GUIA-MINIFICACION.md` - Cómo minificar assets

---

## 🎉 ¡DEPLOYMENT EXITOSO!

Una vez completados todos los pasos:

✅ Sitio optimizado en producción  
✅ SEO mejorado  
✅ Performance máxima  
✅ Seguridad reforzada  
✅ Listo para rankear en Google  

---

**¡Éxito con MalalSAS! 🚀**

---

**Fecha:** 09 de Octubre 2025  
**Versión:** 1.0  
**Autor:** GitHub Copilot - Lyntrix
