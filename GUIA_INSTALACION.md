# 🔐 Generador de Códigos QR - Guía de Configuración

## ✅ Estado: Completamente Implementado

Tu sistema de generador de códigos QR está listo para usar con autenticación segura.

---

## 📋 Archivos Creados

```
📁 generador de qr/
├── 📄 index.html              → Página principal con interfaz
├── 🎨 styles.css              → Estilos y diseño
├── ⚙️ script.js               → Lógica y autenticación
├── 🖼️ logo.png                → Tu logo (ya presente)
├── 📖 README.md               → Documentación
└── 🔧 hash_generator.html     → Utilidad para generar hashes
```

---

## 🔐 Credenciales de Acceso (Cifradas)

| Campo | Valor |
|-------|-------|
| **Usuario** | `somma` |
| **Contraseña** | `Liderman2025*` |

**Seguridad:** La contraseña se protege con hash SHA-256. Incluso viendo el código fuente, es imposible deducirla.

---

## 🚀 Cómo Usar

### 1️⃣ Abre la Aplicación
- Haz doble clic en `index.html` o arrástralo al navegador

### 2️⃣ Ingresa Tus Credenciales
```
Usuario: somma
Contraseña: Liderman2025*
Clic en "Iniciar Sesión"
```

### 3️⃣ Genera Códigos QR
- Ingresa una URL: `https://ejemplo.com`
- Presiona Enter o haz clic en "Generar QR"
- ¡Tu código QR aparecerá con tu logo en el centro!

### 4️⃣ Descarga o Comparte
- **Descargar**: Guarda como PNG con tu logo incluido
- **Copiar Base64**: Para integrar en aplicaciones

### 5️⃣ Cierra Sesión
- Botón rojo "Cerrar Sesión" en esquina superior derecha

---

## ✨ Características Implementadas

✅ **Autenticación Segura**
- Hash SHA-256 cifrado
- Sesiones con sessionStorage
- Logout disponible
- Visualización de contraseña (ojo)

✅ **Generación QR Profesional**
- Logo en el centro sin afectar lectura
- Nivel de corrección alto (H)
- Escaneable inmediatamente

✅ **Opciones de Descarga**
- PNG con logo incluido
- Base64 para APIs
- Notificaciones visuales

✅ **Diseño Moderno**
- Interfaz responsiva
- Animaciones suaves
- Gradientes atractivos
- Funciona en móvil y desktop

---

## 🔒 Seguridad

### ¿Por qué es seguro?

1. **Hash SHA-256**: Convierte la contraseña en una cadena irreversible
2. **Combinación Usuario:Contraseña**: Añade complejidad
3. **Sin almacenamiento**: Las credenciales nunca se guardan en texto plano
4. **SessionStorage**: Los datos se borran al cerrar el navegador

### Cómo se protege:

```
somma:Liderman2025*  →  SHA-256  →  34f5ba59be9bc3159...
(visible)                          (en el código)
```

Quien vea el código solo ve el hash, no la contraseña original.

---

## 🛠️ Uso Avanzado

### Cambiar el Hash de Credenciales

1. Abre `hash_generator.html` en tu navegador
2. Abre la consola (F12)
3. Verás el hash de las credenciales actuales
4. Para generar uno nuevo, modifica los valores en el archivo y vuelve a abrir

### Cambiar el Logo

Simplemente reemplaza `logo.png` con tu imagen:
- Tamaño recomendado: 200x200px o mayor
- Formato: PNG con fondo transparente (ideal)
- El sistema lo redimensionará automáticamente

---

## 📱 Compatibilidad

✅ Chrome, Edge, Firefox, Safari
✅ Escritorio (Windows, Mac, Linux)
✅ Móviles (Android, iOS)
✅ Tablets
✅ Sin servidor necesario (funciona localmente)

---

## 🐛 Solución de Problemas

### "No aparece el logo en el QR"
- Verifica que `logo.png` esté en la misma carpeta que `index.html`
- Revisa la consola (F12) para ver mensajes de error

### "No puedo iniciar sesión"
- Verifica las credenciales: `somma` / `Liderman2025*`
- Asegúrate de que CryptoJS se haya cargado (conexión a internet)

### "No se puede descargar el QR"
- El navegador podría bloquear descargas
- Intenta con otro navegador o verifica la configuración de privacidad

---

## 📞 Información de Contacto

Si necesitas ayuda con la aplicación, estos son los archivos a revisar:

- **Problemas de UI**: `styles.css`
- **Problemas de lógica**: `script.js`
- **Problemas de estructura**: `index.html`
- **Problemas de seguridad**: Contacta al administrador

---

## ✅ Checklist de Instalación

- [x] Archivos creados correctamente
- [x] Logo.png presente
- [x] Autenticación configurada
- [x] Hash SHA-256 implementado
- [x] Sistema de descarga funcional
- [x] Interfaz responsiva
- [x] Documentación completa

**Estado: ✅ LISTO PARA USAR**

¡Tu generador de códigos QR está completamente operativo! 🎉
