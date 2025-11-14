// ===== CREDENCIALES =====
// Usuario: somma
// Contraseña: Liderman2025*
// El hash se calcula en tiempo real para evitar problemas de comparación
const EXPECTED_USERNAME = "somma";
const EXPECTED_PASSWORD = "Liderman2025*";

// ===== ELEMENTOS DEL DOM =====
const authModal = document.getElementById('authModal');
const authForm = document.getElementById('authForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const authError = document.getElementById('authError');
const mainContent = document.getElementById('mainContent');
const logoutBtn = document.getElementById('logoutBtn');

const urlInput = document.getElementById('urlInput');
const generateBtn = document.getElementById('generateBtn');
const qrContainer = document.getElementById('qrContainer');
const downloadBtn = document.getElementById('downloadBtn');
const downloadGroup = document.getElementById('downloadGroup');
const errorMessage = document.getElementById('errorMessage');

let currentQRCode = null;
let currentURL = '';

// ===== AUTENTICACIÓN =====
authForm.addEventListener('submit', authenticate);
togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
logoutBtn.addEventListener('click', logout);

async function hashPassword(username, password) {
    const combined = username + ':' + password;
    const encoder = new TextEncoder();
    const data = encoder.encode(combined);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

async function authenticate(event) {
    event.preventDefault();
    
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    clearAuthError();
    
    if (!username || !password) {
        showAuthError('Por favor, completa todos los campos');
        return;
    }
    
    try {
        // Mostrar estado de carga
        const loginBtn = authForm.querySelector('button[type="submit"]');
        loginBtn.disabled = true;
        loginBtn.textContent = 'Verificando...';
        
        // Calcular hash del usuario ingresado
        const inputHash = await hashPassword(username, password);
        
        // Calcular hash esperado en tiempo real
        const expectedHash = await hashPassword(EXPECTED_USERNAME, EXPECTED_PASSWORD);
        
        // Validar contra hash calculado
        if (inputHash === expectedHash) {
            // Autenticación exitosa
            authModal.style.display = 'none';
            mainContent.style.display = 'block';
            logoutBtn.style.display = 'block';
            
            // Limpiar campos
            usernameInput.value = '';
            passwordInput.value = '';
            
            // Guardar sesión en sessionStorage
            sessionStorage.setItem('authenticated', 'true');
            sessionStorage.setItem('authTime', Date.now());
            
            loginBtn.disabled = false;
            loginBtn.textContent = 'Iniciar Sesión';
            
        } else {
            showAuthError('Usuario o contraseña incorrectos');
            passwordInput.value = '';
            passwordInput.focus();
            loginBtn.disabled = false;
            loginBtn.textContent = 'Iniciar Sesión';
        }
    } catch (error) {
        showAuthError('Error en la autenticación: ' + error.message);
        const loginBtn = authForm.querySelector('button[type="submit"]');
        loginBtn.disabled = false;
        loginBtn.textContent = 'Iniciar Sesión';
    }
}

function togglePasswordVisibility() {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    togglePasswordBtn.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
}

function showAuthError(message) {
    authError.textContent = message;
    authError.classList.add('show');
}

function clearAuthError() {
    authError.textContent = '';
    authError.classList.remove('show');
}

function logout() {
    authModal.style.display = 'flex';
    mainContent.style.display = 'none';
    logoutBtn.style.display = 'none';
    sessionStorage.removeItem('authenticated');
    sessionStorage.removeItem('authTime');
    usernameInput.value = '';
    passwordInput.value = '';
    qrContainer.innerHTML = '';
    downloadGroup.style.display = 'none';
    clearError();
}

// Verificar si ya hay sesión activa
window.addEventListener('load', () => {
    const isAuthenticated = sessionStorage.getItem('authenticated') === 'true';
    if (isAuthenticated) {
        authModal.style.display = 'none';
        mainContent.style.display = 'block';
        logoutBtn.style.display = 'block';
    }
});

// ===== GENERADOR DE QR =====
generateBtn.addEventListener('click', generateQR);
urlInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        generateQR();
    }
});

downloadBtn.addEventListener('click', downloadQR);

urlInput.addEventListener('input', clearError);

function generateQR() {
    const url = urlInput.value.trim();
    
    clearError();
    
    if (!url) {
        showError('Por favor, ingresa un URL');
        return;
    }
    
    if (!isValidURL(url)) {
        showError('Por favor, ingresa un URL válido (ejemplo: https://ejemplo.com)');
        return;
    }
    
    currentURL = url;
    qrContainer.innerHTML = '';
    downloadGroup.style.display = 'none';
    
    try {
        generateBtn.disabled = true;
        
        // Crear contenedor para el QR
        const qrWrapper = document.createElement('div');
        qrWrapper.className = 'qr-wrapper';
        
        // Crear elemento para el QR
        const qrElement = document.createElement('div');
        qrElement.id = 'qrcode';
        qrWrapper.appendChild(qrElement);
        
        qrContainer.appendChild(qrWrapper);
        
        // Generar QR
        currentQRCode = new QRCode(qrElement, {
            text: url,
            width: 250,
            height: 250,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
        
        // Agregar logo después de generar el QR
        setTimeout(() => {
            addLogoToQR(qrWrapper);
            downloadGroup.style.display = 'flex';
            generateBtn.disabled = false;
        }, 500);
        
    } catch (error) {
        showError('Error al generar el código QR: ' + error.message);
        generateBtn.disabled = false;
    }
}

function addLogoToQR(qrWrapper) {
    const logoDiv = document.createElement('div');
    logoDiv.className = 'qr-logo';
    
    const logoImg = document.createElement('img');
    logoImg.src = 'logo.png';
    logoImg.alt = 'Logo';
    
    logoImg.onerror = () => {
        console.warn('No se pudo cargar logo.png');
    };
    
    logoDiv.appendChild(logoImg);
    qrWrapper.appendChild(logoDiv);
}

function isValidURL(string) {
    try {
        let testUrl = string;
        if (!string.startsWith('http://') && !string.startsWith('https://')) {
            testUrl = 'https://' + string;
        }
        new URL(testUrl);
        return true;
    } catch (_) {
        return false;
    }
}

function downloadQR() {
    const canvas = document.querySelector('.qr-wrapper canvas');
    
    if (!canvas) {
        showError('No hay código QR para descargar');
        return;
    }
    
    try {
        // Obtener datos del canvas QR
        const qrImageData = canvas.toDataURL('image/png');
        
        // Crear canvas final con bordes
        const borderSize = 40;
        const qrSize = canvas.width;
        const finalSize = qrSize + (borderSize * 2);
        
        const finalCanvas = document.createElement('canvas');
        finalCanvas.width = finalSize;
        finalCanvas.height = finalSize;
        
        const ctx = finalCanvas.getContext('2d');
        
        // Fondo blanco
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, finalSize, finalSize);
        
        // Crear imagen del QR
        const qrImg = new Image();
        qrImg.src = qrImageData;
        
        qrImg.onload = () => {
            // Dibujar QR en el centro
            ctx.drawImage(qrImg, borderSize, borderSize, qrSize, qrSize);
            
            // Intentar agregar logo si existe
            const logoImg = document.querySelector('.qr-logo img');
            if (logoImg) {
                const logoSize = 60;
                const logoPadding = 4;
                const logoX = (finalSize - logoSize) / 2;
                const logoY = (finalSize - logoSize) / 2;
                
                // Fondo blanco para el logo
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(logoX - logoPadding, logoY - logoPadding, 
                            logoSize + (logoPadding * 2), logoSize + (logoPadding * 2));
                
                // Dibujar logo
                ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
            }
            
            // Descargar
            const link = document.createElement('a');
            const timestamp = new Date().toISOString().slice(0, 10);
            link.href = finalCanvas.toDataURL('image/png');
            link.download = `qr-${timestamp}.png`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            showNotification('Código QR descargado exitosamente');
        };
        
    } catch (error) {
        showError('Error al descargar el código QR: ' + error.message);
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

function clearError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}
