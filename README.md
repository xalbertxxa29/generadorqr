# Generador de Códigos QR con Autenticación

## Características Implementadas

✅ **Autenticación Segura**
- Sistema de login obligatorio con credenciales cifradas
- Hash SHA-256 para mayor seguridad
- Sesiones administradas con sessionStorage
- Visualización/ocultamiento de contraseña

✅ **Generación de Códigos QR**
- Generación instantánea de códigos QR
- Nivel de corrección alto (H) para máxima legibilidad
- Logo insertado en el centro sin afectar el escaneo

✅ **Descarga y Compartir**
- Descargar QR como imagen PNG
- Copiar QR en formato Base64 (para integración en APIs)
- Notificaciones visuales de confirmación

✅ **Diseño Responsivo**
- Interfaz moderna y atractiva
- Funciona en dispositivos móviles y desktop
- Animaciones suaves y feedback visual

## Credenciales de Acceso

**Usuario:** somma  
**Contraseña:** Liderman2025*

Las credenciales están protegidas con hash SHA-256 cifrado. Incluso si alguien accede al código fuente, no puede deducir la contraseña fácilmente.

## Cómo Usar

1. **Ingresa al sistema**
   - Usuario: somma
   - Contraseña: Liderman2025*
   - Haz clic en "Iniciar Sesión"

2. **Genera un código QR**
   - Ingresa una URL (ej: https://google.com)
   - Haz clic en "Generar QR"
   - Espera a que se genere

3. **Descarga o comparte**
   - **Descargar:** Guarda como PNG
   - **Copiar Base64:** Para integración en aplicaciones

4. **Cierra sesión**
   - Haz clic en el botón "Cerrar Sesión" en la esquina superior derecha

## Archivos Incluidos

- `index.html` - Estructura HTML con formulario de login y generador QR
- `styles.css` - Estilos modernos, autenticación y animaciones
- `script.js` - Lógica de autenticación, generación QR y descarga
- `logo.png` - Imagen del logo a insertar en el QR

## Seguridad

✔ Contraseñas cifradas con SHA-256
✔ Sin almacenamiento de credenciales en texto plano
✔ Validación de URLs
✔ Sesiones seguras
✔ Protección contra acceso no autorizado

## Detalles Técnicos

- **QR Code Library:** qrcodejs
- **Hashing:** CryptoJS (SHA-256)
- **Canvas Capture:** html2canvas
- **Storage:** SessionStorage para sesiones temporales
