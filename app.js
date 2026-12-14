// ======================================================
// MANTÉNTI ARJONA — SISTEMA DE GESTIÓN DE MANTENIMIENTO
// Base de datos local (almacenada en navegador)
// ======================================================

// DATOS INICIALES — Cargados desde tu documento
const DB = {
    inventario: [
        { id: "PC-ARJ-014", tipo: "PC escritorio", marca: "HP", modelo: "ProDesk 600 G4", serial: "MXC9123456", interno: "INV-2023-0456", adquisicion: "2023-03-15", proveedor: "Proveedor XYZ SAS", valor: 2800000, dependencia: "Hacienda", responsable: "Maria Perez", ubicacion: "Oficina 203, Piso 2", estado: "Operativo", procesador: "Intel Core i5-8500", ram: "8 GB DDR4", disco: "SSD 256 GB", so: "Windows 11 Pro", office: "Office 2019", programas: "SIIGO, ORFEO", observaciones: "" },
        { id: "PC-ARJ-063", tipo: "PC escritorio", marca: "Dell", modelo: "OptiPlex 3080", serial: "DL3080012", interno: "INV-2023-0512", adquisicion: "2023-05-20", proveedor: "Proveedor ABC Ltda", valor: 2650000, dependencia: "Planeacion", responsable: "Carlos Diaz", ubicacion: "Oficina 104, Piso 1", estado: "Operativo", procesador: "Intel Core i5-10500", ram: "8 GB DDR4", disco: "SSD 512 GB", so: "Windows 11 Pro", office: "Office 365", programas: "ORFEO, Excel avanzado", observaciones: "" },
        { id: "PC-ARJ-022", tipo: "PC escritorio", marca: "Lenovo", modelo: "ThinkCentre M720", serial: "LN2022008", interno: "INV-2022-0189", adquisicion: "2022-06-10", proveedor: "Proveedor ABC Ltda", valor: 2400000, dependencia: "Talento Humano", responsable: "Ana Gomez", ubicacion: "Oficina 115, Piso 1", estado: "En reparación", procesador: "Intel Core i3-9100", ram: "4 GB DDR4", disco: "HDD 500 GB", so: "Windows 10 Pro", office: "Office 2016", programas: "ORFEO", observaciones: "Equipo lento, se recomienda cambio a SSD" }
    ],
    ordenes: [
        { id: "OT-2026-00128", solicitud: "2026-08-27", programada: "2026-08-27", cierre: "", equipo: "PC-ARJ-014", tipo: "Correctivo", prioridad: "Alta", solicitante: "Maria Perez", dependenciaSol: "Hacienda", tecnico: "C. Martínez", falla: "El equipo se apaga de manera intermitente y presenta lentitud", diagnostico: "Pendiente diagnóstico final", actividades: "Limpieza interna, revisión de temperaturas, pruebas de estabilidad", repuestos: "", horas: 2.5, costo: 0, diagnosticoFinal: "", estadoEquipoCierre: "", observaciones: "Se recomienda monitoreo por 1 semana", estado: "En proceso" },
        { id: "OT-2026-00127", solicitud: "2026-08-26", programada: "2026-08-28", cierre: "", equipo: "PC-ARJ-063", tipo: "Preventivo", prioridad: "Media", solicitante: "Carlos Diaz", dependenciaSol: "Planeacion", tecnico: "J. Rodríguez", falla: "Mantenimiento preventivo semestral programado", diagnostico: "Mantenimiento preventivo programado semestre 2-2026", actividades: "Limpieza interna y externa, actualización SO y antivirus, revisión de disco y RAM", repuestos: "Pasta térmica", horas: 2.0, costo: 0, diagnosticoFinal: "", estadoEquipoCierre: "", observaciones: "Próximo preventivo: febrero 2027", estado: "Programado" },
        { id: "OT-2026-00126", solicitud: "2026-08-20", programada: "2026-08-20", cierre: "2026-08-20", equipo: "PC-ARJ-022", tipo: "Preventivo", prioridad: "Baja", solicitante: "Ana Gomez", dependenciaSol: "Talento Humano", tecnico: "J. Rodríguez", falla: "Mantenimiento preventivo semestral", diagnostico: "Mantenimiento preventivo programado", actividades: "Limpieza interna y externa, actualización SO, revisión de antivirus", repuestos: "Sin repuestos", horas: 1.5, costo: 0, diagnosticoFinal: "Equipo queda operativo, se recomienda cambio de HDD a SSD", estadoEquipoCierre: "Operativo", observaciones: "Se deja programada cotización de SSD", estado: "Cerrado" }
    ],
    preventivos: [
        { id: "PR-001", equipo: "PC-ARJ-014", dependencia: "Hacienda", frecuencia: "Semestral", ultimo: "2026-02-10", proximo: "2026-08-10", tecnico: "J. Rodríguez", estado: "Programado", actividades: "Limpieza interna y externa, actualización SO y antivirus, revisión de disco y RAM, verificación de periféricos", observaciones: "" },
        { id: "PR-002", equipo: "PC-ARJ-063", dependencia: "Planeacion", frecuencia: "Semestral", ultimo: "2026-02-15", proximo: "2026-08-15", tecnico: "C. Martínez", estado: "Programado", actividades: "Limpieza interna y externa, actualización SO y antivirus, revisión de disco y RAM", observaciones: "" },
        { id: "PR-003", equipo: "PC-ARJ-022", dependencia: "Talento Humano", frecuencia: "Semestral", ultimo: "2026-02-20", proximo: "2026-08-20", tecnico: "J. Rodríguez", estado: "Realizado", actividades: "Limpieza interna y externa, actualización SO, revisión de antivirus", observaciones: "Se recomienda cambio a SSD para mejorar rendimiento" }
    ],
    dependencias: [],
    tecnicos: [
        { nombre: "Jairo Simancas Cogollo", cargo: "Técnico TI", correo: "jsimancasc14@gmail.com", telefono: "3006051812", activo: true },
        { nombre: "Juan Diaz Pardo", cargo: "Técnico TI", correo: "juancadg007@gmail.com", telefono: "3002018036", activo: true }
    ],
    repuestos: [
        { id: "REP-001", nombre: "Disco SSD 240 GB", descripcion: "Disco sólido SATA 2.5 240 GB", unidad: "Unidad", costo: 120000, proveedor: "Proveedor XYZ SAS", existencia: 0 },
        { id: "REP-002", nombre: "Memoria RAM 8 GB DDR4", descripcion: "Módulo 8 GB DDR4 2666 MHz", unidad: "Unidad", costo: 150000, proveedor: "Proveedor ABC Ltda", existencia: 0 },
        { id: "REP-003", nombre: "Pasta térmica", descripcion: "Pasta térmica para CPU", unidad: "Unidad", costo: 15000, proveedor: "Varios", existencia: 0 }
    ]
};

// ======================================================
// SISTEMA DE PERSISTENCIA — Datos versionados y recuperables
// ======================================================
const DB_STORAGE_KEY = 'MantTI_Arjona_DB';
const DB_STORAGE_VERSION = 2;
let csrfToken = '';
let totalImpresoras = 0;
let impresorasInventario = [];
let airesInventario = [];
let sillasInventario = [];
const preventivosSeleccionados = new Set();

function cargarDB() {
    const guardado = localStorage.getItem(DB_STORAGE_KEY);
    if (!guardado) return;

    try {
        const parsed = JSON.parse(guardado);
        const datos = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
        Object.keys(DB).forEach(clave => {
            if (Array.isArray(datos?.[clave])) DB[clave] = datos[clave];
        });
    } catch (error) {
        console.warn('No se pudo leer la base local; se conservaron los datos iniciales.', error);
    }
}

function guardarDB() {
    const paquete = {
        version: DB_STORAGE_VERSION,
        updatedAt: new Date().toISOString(),
        data: DB
    };
    localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(paquete));
}

window.addEventListener('storage', event => {
    if (event.key !== DB_STORAGE_KEY || !event.newValue) return;
    cargarDB();
    cargarDashboard();
    cargarCatalogos();
});

// ======================================================
// LOGIN / SESIÓN
// ======================================================
function actualizarSidebarUsuario() {
    const user = JSON.parse(localStorage.getItem('MantTI_User') || '{}');
    const userCard = document.querySelector('.user-card strong');
    if (userCard) {
        userCard.textContent = user.name || 'Admin TIC';
    }

    const roleButtons = document.querySelectorAll('.module-btn');
    if (!roleButtons.length) return;

    const role = user.role || 'administrador';
    const effectiveRole = ['director','supervisor'].includes(role) ? 'administrador' : role;
    const targetButton = document.querySelector(`.module-btn[data-role="${effectiveRole}"]`);
    if (targetButton) {
        document.querySelectorAll('.module-btn').forEach(b => b.classList.toggle('active', b === targetButton));
        document.getElementById('panel-ordenes-administrador')?.classList.toggle('active', effectiveRole === 'administrador');
        document.getElementById('panel-ordenes-tecnico')?.classList.toggle('active', effectiveRole === 'tecnico');
    }

    if (effectiveRole === 'tecnico') {
        document.getElementById('panel-ordenes-tecnico')?.classList.add('active');
        document.getElementById('panel-ordenes-administrador')?.classList.remove('active');
    }
}

async function mostrarApp() {
    await cargarSesionSegura();
    await Promise.all([
        cargarInventarioDesdeBackend(),
        cargarOperacionesDesdeBackend(),
        cargarResumenImpresorasDesdeBackend(),
        cargarAiresDesdeBackend(),
        cargarSillasDesdeBackend()
    ]);
    document.getElementById('login-screen')?.classList.add('hidden');
    document.getElementById('app-shell')?.classList.remove('hidden');
    actualizarSidebarUsuario();
    cargarInventario(document.getElementById('buscar-equipo')?.value || '');
    cargarOrdenes();
    cargarPreventivos();
    cargarDashboard();
    cargarUsuariosChat();
}

async function cargarSesionSegura() {
    const response = await fetch('backend/api.php?action=session', { credentials: 'same-origin' });
    const result = await response.json();
    if (!response.ok || !result.ok || !result.csrf_token) {
        const error = new Error(result.error || 'No se pudo validar la sesión con el servidor.');
        if (response.status === 401) error.code = 'SESSION_EXPIRED';
        throw error;
    }
    csrfToken = result.csrf_token;
}

function cambiarUsuario() {
    localStorage.removeItem('MantTI_User');
    csrfToken = '';
    selectedChatUser = null;
    document.getElementById('login-screen')?.classList.remove('hidden');
    document.getElementById('app-shell')?.classList.add('hidden');
    document.getElementById('login-form')?.reset();
}

let sessionExpired = false;

function manejarSesionNoAutenticada(response) {
    if (response.status !== 401) return false;
    if (sessionExpired) return true;
    sessionExpired = true;
    cambiarUsuario();
    const notice = document.getElementById('session-notice');
    if (notice) {
        notice.textContent = 'Tu sesión venció. Inicia sesión nuevamente para continuar.';
        notice.hidden = false;
    }
    return true;
}

function cerrarSesion() {
    fetch('backend/api.php?action=logout', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'X-CSRF-Token': csrfToken }
    }).catch(() => {});
    cambiarUsuario();
}

async function iniciarSesion(event) {
    event.preventDefault();
    const form = new FormData(event.target);
    const usuario = String(form.get('usuario') || '').trim().toLowerCase();
    const password = String(form.get('password') || '').trim();

    if (!usuario || !password) {
        alert('Usuario y contraseña son obligatorios.');
        return;
    }

    try {
        const response = await fetch('backend/login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ username: usuario, password })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            alert(result.error || 'Usuario o contraseña incorrectos.');
            return;
        }

        sessionExpired = false;
        const sessionNotice = document.getElementById('session-notice');
        if (sessionNotice) {
            sessionNotice.textContent = '';
            sessionNotice.hidden = true;
        }
        localStorage.setItem('MantTI_User', JSON.stringify(result.user));
        csrfToken = result.csrf_token || '';
    } catch (error) {
        alert('No se pudo conectar con el servidor.');
        return;
    }

    try {
        await mostrarApp();
    } catch (error) {
        localStorage.removeItem('MantTI_User');
        cambiarUsuario();
        alert(error.message || 'No se pudo cargar la información de PostgreSQL. Verifica la conexión y que la base tenga el esquema importado.');
    }
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', iniciarSesion);
}

const loginPassword = document.getElementById('password');
const loginPasswordToggle = document.getElementById('toggle-login-password');
loginPasswordToggle?.addEventListener('click', () => {
    if (!loginPassword) return;
    const mostrar = loginPassword.type === 'password';
    loginPassword.type = mostrar ? 'text' : 'password';
    loginPasswordToggle.setAttribute('aria-pressed', String(mostrar));
    loginPasswordToggle.setAttribute('aria-label', mostrar ? 'Ocultar contraseña' : 'Mostrar contraseña');
    loginPasswordToggle.classList.toggle('is-visible', mostrar);
});

const chatUsers = document.getElementById('chat-users');
const chatSearch = document.getElementById('chat-search');
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatMessage = document.getElementById('chat-message');
const chatSend = document.getElementById('chat-send');
const chatContactName = document.getElementById('chat-contact-name');
const chatContactRole = document.getElementById('chat-contact-role');
const chatContactAvatar = document.getElementById('chat-contact-avatar');
const chatUserCount = document.getElementById('chat-user-count');
let chatContacts = [];
let selectedChatUser = null;

function escapeHtml(value) {
    const element = document.createElement('span');
    element.textContent = String(value ?? '');
    return element.innerHTML;
}

function chatInitials(name) {
    return String(name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

function formatChatListTime(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const now = new Date();
    const today = date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth() &&
        date.getDate() === now.getDate();
    return today
        ? date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' })
        : date.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
}

function renderChatUsers() {
    if (!chatUsers) return;
    const query = String(chatSearch?.value || '').trim().toLocaleLowerCase('es');
    const visible = chatContacts.filter(user =>
        !query || `${user.name} ${user.role} ${user.username}`.toLocaleLowerCase('es').includes(query)
    );
    chatUsers.innerHTML = visible.map(user => `
        <button class="chat-user ${selectedChatUser === user.id ? 'active' : ''}" type="button" data-chat-user="${user.id}">
            <span class="chat-avatar">${escapeHtml(chatInitials(user.name))}</span>
            <span class="chat-user-copy">
                <span class="chat-user-topline"><strong class="chat-user-name">${escapeHtml(user.name)}</strong><time class="chat-user-time">${escapeHtml(formatChatListTime(user.last_message_at))}</time></span>
                <small class="chat-user-role">${escapeHtml(user.role)}</small>
                <small class="chat-user-preview">${user.last_message ? `${user.last_message_mine ? 'Tú: ' : ''}${escapeHtml(user.last_message)}` : 'Inicia una conversación'}</small>
            </span>
            ${Number(user.unread_count) > 0 ? `<span class="chat-unread-badge" aria-label="${Number(user.unread_count)} mensajes sin leer">${Number(user.unread_count) > 99 ? '99+' : Number(user.unread_count)}</span>` : ''}
        </button>
    `).join('') || '<p class="chat-empty">No hay usuarios disponibles.</p>';
    if (chatUserCount) chatUserCount.textContent = String(chatContacts.length);
}

async function cargarUsuariosChat() {
    if (!chatUsers) return;
    try {
        const response = await fetch('backend/api.php?action=chat', { credentials: 'same-origin' });
        const result = await response.json();
        if (manejarSesionNoAutenticada(response)) return;
        if (!response.ok || !result.ok) throw new Error(result.error || 'No se pudo cargar el chat.');
        chatContacts = result.users || [];
        renderChatUsers();
    } catch (error) {
        chatUsers.innerHTML = `<p class="chat-empty">${escapeHtml(error.message)}</p>`;
    }
}

async function cargarConversacionChat() {
    if (!selectedChatUser || !chatMessages) return;
    try {
        const response = await fetch(`backend/api.php?action=chat&contact_id=${encodeURIComponent(selectedChatUser)}`, { credentials: 'same-origin' });
        const result = await response.json();
        if (manejarSesionNoAutenticada(response)) return;
        if (!response.ok || !result.ok) throw new Error(result.error || 'No se pudo cargar la conversación.');
        chatMessages.innerHTML = (result.messages || []).map(message => `
            <div class="chat-message ${message.mine ? 'mine' : ''}">
                <div class="chat-bubble">${escapeHtml(message.message)}</div>
                <time class="chat-time">${escapeHtml(new Date(message.created_at).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' }))}</time>
            </div>
        `).join('') || '<p class="chat-empty">Aún no hay mensajes en esta conversación.</p>';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    } catch (error) {
        chatMessages.innerHTML = `<p class="chat-empty">${escapeHtml(error.message)}</p>`;
    }
}

chatUsers?.addEventListener('click', event => {
    const button = event.target.closest('[data-chat-user]');
    if (!button) return;
    selectedChatUser = Number(button.dataset.chatUser);
    const contact = chatContacts.find(user => user.id === selectedChatUser);
    if (chatContactName) chatContactName.textContent = contact?.name || 'Usuario';
    if (chatContactRole) chatContactRole.textContent = contact?.role || '';
    if (chatContactAvatar) chatContactAvatar.textContent = chatInitials(contact?.name);
    if (chatMessage) chatMessage.disabled = false;
    if (chatSend) chatSend.disabled = !chatMessage?.value.trim();
    renderChatUsers();
    cargarConversacionChat().then(cargarUsuariosChat);
});

chatSearch?.addEventListener('input', renderChatUsers);
chatMessage?.addEventListener('input', () => {
    if (chatSend) chatSend.disabled = !chatMessage.value.trim() || !selectedChatUser;
});

chatForm?.addEventListener('submit', async event => {
    event.preventDefault();
    const message = String(chatMessage?.value || '').trim();
    if (!message || !selectedChatUser) return;
    chatSend.disabled = true;
    try {
        const response = await fetch('backend/api.php?action=chat', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            body: JSON.stringify({ recipient_id: selectedChatUser, message })
        });
        const result = await response.json();
        if (manejarSesionNoAutenticada(response)) return;
        if (!response.ok || !result.ok) throw new Error(result.error || 'No se pudo enviar el mensaje.');
        chatMessage.value = '';
        await cargarConversacionChat();
        await cargarUsuariosChat();
    } catch (error) {
        alert(error.message || 'No se pudo enviar el mensaje.');
    } finally {
        chatSend.disabled = !chatMessage.value.trim() || !selectedChatUser;
    }
});

setInterval(() => {
    if (selectedChatUser) cargarConversacionChat();
}, 5000);

setInterval(() => {
    if (chatUsers && !document.getElementById('app-shell')?.classList.contains('hidden')) {
        cargarUsuariosChat();
    }
}, 15000);

// ======================================================
// TEMA OSCURO / CLARO
// ======================================================
function aplicarTema() {
    const storedTheme = localStorage.getItem('MantTI_Theme');
    const darkMode = storedTheme === 'dark';
    document.body.classList.toggle('dark-mode', darkMode);
    const btn = document.getElementById('theme-toggle');
    actualizarControlTema(btn, darkMode);
}

function actualizarControlTema(btn, darkMode) {
    if (!btn) return;
    const label = btn.querySelector('[data-theme-label]');
    if (label) label.textContent = darkMode ? 'Modo claro' : 'Modo oscuro';
    btn.setAttribute('aria-label', darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    btn.setAttribute('aria-pressed', String(darkMode));
}

const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const darkMode = document.body.classList.toggle('dark-mode');
        localStorage.setItem('MantTI_Theme', darkMode ? 'dark' : 'light');
        actualizarControlTema(themeToggle, darkMode);
    });
}

const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        cerrarSesion();
    });
}

const switchUserBtn = document.getElementById('switch-user-btn');
if (switchUserBtn) {
    switchUserBtn.addEventListener('click', () => {
        cambiarUsuario();
    });
}

const backupBtn = document.getElementById('backup-btn');
if (backupBtn) {
    backupBtn.addEventListener('click', async () => {
        const response = await fetch('backend/api.php?action=backup', { credentials: 'same-origin' });
        if (!response.ok) return alert('No se pudo generar el respaldo.');
        const blob = await response.blob();
        const enlace = document.createElement('a');
        enlace.href = URL.createObjectURL(blob);
        enlace.download = `mantenti-backup-${hoy()}.json`;
        enlace.click();
        URL.revokeObjectURL(enlace.href);
    });
}

// ======================================================
// NAVEGACIÓN DE PESTAÑAS
// ======================================================
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const sidebar = document.querySelector('.sidebar');

function cerrarMenuMovil() {
    sidebar?.classList.remove('menu-open');
    mobileMenuToggle?.setAttribute('aria-expanded', 'false');
    mobileMenuToggle?.setAttribute('aria-label', 'Abrir menú');
}

mobileMenuToggle?.addEventListener('click', () => {
    const abierto = mobileMenuToggle.getAttribute('aria-expanded') !== 'true';
    sidebar?.classList.toggle('menu-open', abierto);
    mobileMenuToggle.setAttribute('aria-expanded', String(abierto));
    mobileMenuToggle.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') cerrarMenuMovil();
});

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        cerrarMenuMovil();
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
        if (btn.dataset.tab === 'inicio') {
            Promise.all([
                cargarInventarioDesdeBackend(),
                cargarOperacionesDesdeBackend(),
                cargarResumenImpresorasDesdeBackend()
            ]).then(cargarDashboard).catch(error => {
                console.error('No se pudo actualizar Inicio desde el servidor.', error);
            });
        }
        if (btn.dataset.tab === 'inventario') {
            cargarInventarioDesdeBackend().catch(error => {
                console.error('No se pudo actualizar el inventario desde el servidor.', error);
            });
        }
        if(btn.dataset.tab === 'ordenes') cargarOrdenes();
        if(btn.dataset.tab === 'preventivos') cargarPreventivos();
        if(btn.dataset.tab === 'catalogos') cargarCatalogos();
        if(btn.dataset.tab === 'reportes') cargarReportes();
    });
});
document.querySelectorAll('.module-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.module-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('panel-ordenes-administrador').classList.toggle('active', btn.dataset.role === 'administrador');
        document.getElementById('panel-ordenes-tecnico').classList.toggle('active', btn.dataset.role === 'tecnico');
        cargarOrdenes();
    });
});
document.getElementById('tecnico-asignado')?.addEventListener('change', cargarOrdenes);
document.querySelectorAll('#catalogos .pestana-int').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#catalogos .pestana-int').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#catalogos .cat-contenido').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`cat-${btn.dataset.cat}`).classList.add('active');
    });
});
document.querySelectorAll('#aires .pestana-int').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#aires .pestana-int').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#aires .cat-contenido').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`inventario-${btn.dataset.inventario}`).classList.add('active');
    });
});

// ======================================================
// FUNCIONES AUXILIARES
// ======================================================
function hoy() { return new Date().toISOString().split('T')[0]; }
function sumarMeses(fecha, meses) {
    const [año, mes, dia] = fecha.split('-').map(Number);
    const destino = new Date(año, mes - 1 + meses, 1);
    const ultimoDia = new Date(destino.getFullYear(), destino.getMonth() + 1, 0).getDate();
    destino.setDate(Math.min(dia, ultimoDia));
    return `${destino.getFullYear()}-${String(destino.getMonth() + 1).padStart(2, '0')}-${String(destino.getDate()).padStart(2, '0')}`;
}
function mesesPorFrecuencia(frecuencia) {
    return { Mensual: 1, Trimestral: 3, Semestral: 6, Anual: 12 }[frecuencia] || 3;
}
function diasEntre(fecha) {
    if(!fecha) return null;
    const f = new Date(fecha);
    const h = new Date();
    return Math.ceil((f - h) / (1000*60*60*24));
}
function generarIDOrden() {
    const año = new Date().getFullYear();
    const secuencia = String(DB.ordenes.length + 1).padStart(5, '0');
    return `OT-${año}-${secuencia}`;
}
function getEquipo(id) { return DB.inventario.find(e => e.id === id); }
function etiquetaEstado(estado) {
    const clases = {
        'Operativo': 'operativo',
        'En reparación': 'reparacion',
        'En espera de repuesto': 'reparacion',
        'Programado': 'programado',
        'En proceso': 'proceso',
        'Cerrado': 'cerrado',
        'Vencido': 'vencido',
        'Realizado': 'cerrado'
    };
    return `<span class="etiqueta ${clases[estado] || ''}">${escaparHTML(estado)}</span>`;
}

function escaparHTML(valor) {
    return String(valor ?? '').replace(/[&<>"']/g, caracter => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[caracter]);
}

function argumentoSeguroHTML(valor) {
    return escaparHTML(JSON.stringify(String(valor ?? '')).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'));
}

// ======================================================
// DASHBOARD / INICIO
// ======================================================
function cargarDashboard() {
    document.getElementById('total-equipos').textContent = DB.inventario.length;
    const totalEquipos = DB.inventario.length;
    document.getElementById('balance-equipos').textContent = totalEquipos;
    document.getElementById('balance-impresoras').textContent = totalImpresoras;
    document.getElementById('balance-total').textContent = totalEquipos + totalImpresoras;
    const abiertas = DB.ordenes.filter(o => o.estado !== 'Cerrado').length;
    document.getElementById('ordenes-abiertas').textContent = abiertas;
    const prox = DB.preventivos.filter(p => {
        const d = diasEntre(p.proximo);
        return p.estado === 'Programado' && d !== null && d >= 0 && d <= 30;
    }).length;
    document.getElementById('preventivos-prox').textContent = prox;
    const noOp = DB.inventario.filter(e => ['En reparación','En espera de repuesto','Obsoleto'].includes(e.estado)).length;
    document.getElementById('no-operativos').textContent = noOp;
    const operativos = DB.inventario.filter(e => e.estado === 'Operativo').length;
    const disponibilidad = totalEquipos ? Math.round((operativos / totalEquipos) * 100) : 0;
    document.getElementById('hero-disponibilidad').textContent = disponibilidad + '%';
    document.getElementById('hero-ordenes-abiertas').textContent = abiertas;

    // Órdenes activas
    const listaActivas = DB.ordenes.filter(o => o.estado !== 'Cerrado');
    document.getElementById('lista-ordenes-activas').innerHTML = listaActivas.length ? listaActivas.map(o => `
        <div style="padding:0.7rem; border-bottom:1px solid #eee;">
            <strong>${escaparHTML(o.id)}</strong> — ${escaparHTML(o.equipo)} — ${etiquetaEstado(o.estado)}<br>
            <small>Técnico: ${escaparHTML(o.tecnico)} | Falla: ${escaparHTML(o.falla.substring(0,40))}...</small>
        </div>`).join('') : '<p>Sin órdenes abiertas</p>';

    // Preventivos próximos
    const listaPre = DB.preventivos.filter(p => {
        const d = diasEntre(p.proximo);
        return p.estado === 'Programado' && d !== null && d >= 0 && d <= 30;
    });
    document.getElementById('lista-preventivos-prox').innerHTML = listaPre.length ? listaPre.map(p => {
        const d = diasEntre(p.proximo);
        return `<div style="padding:0.7rem; border-bottom:1px solid #eee;">
            <strong>${escaparHTML(p.id)}</strong> — ${escaparHTML(p.equipo)}<br>
            <small>Próximo: ${escaparHTML(p.proximo)} (${d} días) | Técnico: ${escaparHTML(p.tecnico)}</small>
        </div>`;
    }).join('') : '<p>Sin mantenimientos próximos</p>';

    cargarGraficaEstados();
}

async function cargarResumenImpresorasDesdeBackend() {
    const response = await fetch('backend/api.php?action=dashboard', {
        credentials: 'same-origin',
        cache: 'no-store'
    });
    const result = await response.json();
    const total = Number(result.dashboard?.total_impresoras);
    if (!response.ok || !result.ok || !Number.isSafeInteger(total) || total < 0) {
        throw new Error(result.error || 'No se pudo leer la cantidad de impresoras de PostgreSQL.');
    }
    totalImpresoras = total;
}

function cargarGraficaEstados() {
    const contenedor = document.getElementById('grafica-estados');
    const dona = document.getElementById('grafica-dona');
    const totalTexto = document.getElementById('grafica-total');
    if (!contenedor || !dona || !totalTexto) return;

    const estados = [
        { nombre: 'Operativos', clase: 'operativo', total: DB.inventario.filter(e => e.estado === 'Operativo').length },
        { nombre: 'En reparación', clase: 'reparacion', total: DB.inventario.filter(e => ['En reparación', 'En espera de repuesto'].includes(e.estado)).length },
        { nombre: 'Obsoletos o de baja', clase: 'baja', total: DB.inventario.filter(e => ['Obsoleto', 'Baja'].includes(e.estado)).length }
    ];
    const total = DB.inventario.length || 1;
    const porcentajes = estados.map(estado => Math.round((estado.total / total) * 100));
    const operativo = porcentajes[0];
    const reparacion = porcentajes[1];
    dona.style.setProperty('--operativo', `${operativo}%`);
    dona.style.setProperty('--reparacion', `${reparacion}%`);
    dona.style.setProperty('--fin-reparacion', `${operativo + reparacion}%`);
    totalTexto.textContent = DB.inventario.length;

    contenedor.innerHTML = estados.map(estado => {
        const porcentaje = Math.round((estado.total / total) * 100);
        return `<div class="chart-row">
            <div class="chart-label"><span>${escaparHTML(estado.nombre)}</span><strong>${estado.total}</strong></div>
            <div class="chart-track" role="presentation"><span class="chart-bar ${estado.clase}" style="width:${porcentaje}%"></span></div>
            <small>${porcentaje}% del inventario</small>
        </div>`;
    }).join('');
}

// ======================================================
// INVENTARIO
// ======================================================
async function cargarInventarioDesdeBackend() {
    const [response, printersResponse] = await Promise.all([
        fetch('backend/api.php?action=inventario', { credentials: 'same-origin', cache: 'no-store' }),
        fetch('backend/api.php?action=impresoras', { credentials: 'same-origin', cache: 'no-store' })
    ]);
    const [result, printersResult] = await Promise.all([response.json(), printersResponse.json()]);
    if (!response.ok || !result.ok || !Array.isArray(result.data)) {
        throw new Error(result.error || 'No se pudo leer el inventario de PostgreSQL.');
    }
    if (!printersResponse.ok || !printersResult.ok || !Array.isArray(printersResult.data)) {
        throw new Error(printersResult.error || 'No se pudo leer el inventario de impresoras.');
    }

    DB.inventario = result.data.map(equipo => ({
        clase: 'equipo',
        id: equipo.codigo,
        tipo: equipo.tipo,
        marca: equipo.marca,
        modelo: equipo.modelo,
        serial: equipo.serial,
        interno: equipo.numero_interno,
        adquisicion: equipo.created_at?.slice(0, 10) || '',
        proveedor: '',
        valor: 0,
        dependencia: equipo.dependencia,
        responsable: equipo.responsable,
        tecnicoResponsable: equipo.tecnico_responsable || '',
        ubicacion: equipo.ubicacion,
        estado: equipo.estado,
        procesador: equipo.procesador || '',
        ram: equipo.ram || '',
        disco: equipo.disco || '',
        so: equipo.sistema_operativo || '',
        office: equipo.office || '',
        programas: equipo.programas || '',
        observaciones: equipo.observaciones || '',
        riesgo: equipo.riesgo || ''
    }));
    impresorasInventario = printersResult.data.map(impresora => ({
        clase: 'impresora',
        id: `IMP-${impresora.ID_Impresora}`,
        impresoraId: Number(impresora.ID_Impresora),
        tipo: 'Impresora',
        marca: impresora.Marca || '',
        modelo: impresora.Modelo || '',
        descripcion: impresora.Descripcion || 'Impresora',
        caracteristicas: impresora.Caracteristicas || '',
        toner: impresora.Referencia_Tinta_Toner || '',
        serial: 'No registrado',
        dependencia: impresora.Dependencia || '',
        responsable: impresora.Responsable || 'Sin asignar',
        tecnicoResponsable: impresora.Tecnico_Responsable || '',
        ubicacion: impresora.Sede || '',
        estado: impresora.Condicion || 'Sin estado',
        observacion: impresora.Observacion || ''
    }));
    guardarDB();
    cargarInventario(document.getElementById('buscar-equipo')?.value || '');
    cargarDashboard();
}

async function cargarOperacionesDesdeBackend() {
    const [ordenesResponse, preventivosResponse, catalogosResponse] = await Promise.all([
        fetch('backend/api.php?action=ordenes', { credentials: 'same-origin' }),
        fetch('backend/api.php?action=preventivos', { credentials: 'same-origin' }),
        fetch('backend/api.php?action=catalogos', { credentials: 'same-origin' })
    ]);
    const [ordenesResult, preventivosResult, catalogosResult] = await Promise.all([
        ordenesResponse.json(),
        preventivosResponse.json(),
        catalogosResponse.json()
    ]);
    if (!ordenesResponse.ok || !ordenesResult.ok || !Array.isArray(ordenesResult.data) ||
        !preventivosResponse.ok || !preventivosResult.ok || !Array.isArray(preventivosResult.data) ||
        !catalogosResponse.ok || !catalogosResult.ok || !catalogosResult.data) {
        throw new Error('No se pudieron leer órdenes, mantenimientos o catálogos de PostgreSQL.');
    }
    DB.ordenes = ordenesResult.data.map(orden => ({
        id: orden.codigo,
        solicitud: orden.fecha_solicitud,
        programada: orden.fecha_programada,
        cierre: orden.fecha_cierre || '',
        equipo: orden.equipo_codigo,
        tipo: orden.tipo,
        prioridad: orden.prioridad,
        solicitante: orden.solicitante,
        dependenciaSol: orden.dependencia_solicitante,
        tecnico: orden.tecnico.trim().toLowerCase() === 'juan diaz' ? 'Juan Diaz Pardo' :
            orden.tecnico.trim().toLowerCase() === 'jairo jose simancas cogollo' ? 'Jairo Simancas Cogollo' : orden.tecnico,
        falla: orden.falla,
        diagnostico: orden.diagnostico_inicial || '',
        actividades: orden.actividades || '',
        repuestos: orden.repuestos || '',
        horas: Number(orden.horas || 0),
        costo: Number(orden.costo || 0),
        diagnosticoFinal: orden.diagnostico_final || '',
        estadoEquipoCierre: orden.estado_equipo_cierre || '',
        observaciones: orden.observaciones || '',
        estado: orden.estado
    }));
    DB.preventivos = preventivosResult.data.map(plan => ({
        id: plan.codigo,
        equipo: plan.equipo_codigo,
        dependencia: plan.dependencia,
        frecuencia: plan.frecuencia,
        ultimo: plan.ultimo_mantenimiento || '',
        proximo: plan.proximo_mantenimiento,
        tecnico: plan.tecnico,
        firma: plan.firma || 'No',
        estado: plan.estado,
        actividades: plan.actividades,
        observaciones: plan.observaciones || '',
        grupo: plan.grupo_codigo || ''
    }));
    DB.dependencias = catalogosResult.data.dependencias;
    DB.tecnicos = catalogosResult.data.tecnicos
        .map(tecnico => ({
            ...tecnico,
            nombre: tecnico.nombre.trim().toLowerCase() === 'juan diaz' ? 'Juan Diaz Pardo' :
                tecnico.nombre.trim().toLowerCase() === 'jairo jose simancas cogollo' ? 'Jairo Simancas Cogollo' : tecnico.nombre,
            activo: Number(tecnico.activo) === 1
        }));
    cargarSelectorTecnicos();
    DB.repuestos = catalogosResult.data.repuestos.map(repuesto => ({
        ...repuesto,
        costo: Number(repuesto.costo || 0)
    }));
    guardarDB();
    cargarCatalogos();
    cargarDashboard();
    cargarOrdenes();
    cargarPreventivos();
}

function cargarInventario(filtro='') {
    let datos = [...DB.inventario, ...impresorasInventario];
    if(filtro) {
        const t = filtro.toLowerCase();
        datos = datos.filter(e => [e.id, e.marca, e.modelo, e.serial, e.ubicacion, e.dependencia]
            .some(valor => String(valor || '').toLowerCase().includes(t)));
    }
    document.getElementById('tabla-inventario').innerHTML = datos.map(e => {
        const esImpresora = e.clase === 'impresora';
        const acciones = esImpresora
            ? `<button class="btn-text" type="button" onclick="editarImpresora(${argumentoSeguroHTML(e.id)})" title="Editar impresora" aria-label="Editar impresora ${escaparHTML(e.id)}">Editar</button>
                <button class="btn-text btn-eliminar" type="button" onclick="eliminarActivo(${argumentoSeguroHTML(e.id)}, 'impresora')" title="Eliminar impresora" aria-label="Eliminar impresora ${escaparHTML(e.id)}">Eliminar</button>`
            : e.estado === 'Baja'
                ? `<button class="btn-text" type="button" disabled title="Este equipo ya está dado de baja">De baja</button>
                    <button class="btn-text" type="button" onclick="editarEquipo(${argumentoSeguroHTML(e.id)})" title="Editar equipo">Editar</button>
                    <button class="btn-icon" type="button" onclick="verEquipo(${argumentoSeguroHTML(e.id)})" title="Ver Hoja de vida">👁️</button>`
            : `<button class="btn-text" type="button" onclick="editarEquipo(${argumentoSeguroHTML(e.id)})" title="Editar equipo">Editar</button>
                <button class="btn-text btn-eliminar" type="button" onclick="eliminarActivo(${argumentoSeguroHTML(e.id)}, 'equipo')" title="Dar de baja equipo" aria-label="Dar de baja equipo ${escaparHTML(e.id)}">Dar de baja</button>
                <button class="btn-icon" type="button" onclick="verEquipo(${argumentoSeguroHTML(e.id)})" title="Ver Hoja de vida">👁️</button>
                <button class="btn-icon" type="button" onclick="nuevaOrdenDesdeEquipo(${argumentoSeguroHTML(e.id)})" title="Crear Orden">📝</button>`;
        return `
        <tr>
            <td data-label="Código"><strong>${escaparHTML(e.id)}</strong></td>
            <td data-label="Marca">${escaparHTML(e.marca)}</td>
            <td data-label="Modelo">${escaparHTML(e.modelo)}</td>
            <td data-label="Serial">${escaparHTML(e.serial)}</td>
            <td data-label="Ubicación">${escaparHTML(e.ubicacion)}</td>
            <td data-label="Dependencia">${escaparHTML(e.dependencia)}</td>
            <td data-label="Responsable">${escaparHTML(e.responsable)}</td>
            <td data-label="Técnico responsable">${escaparHTML(e.tecnicoResponsable || DB.ordenes.find(o => o.equipo === e.id && o.estado !== 'Cerrado' && o.tecnico)?.tecnico || DB.preventivos.find(p => p.equipo === e.id && p.tecnico)?.tecnico || 'Sin asignar')}</td>
            <td data-label="Estado">${etiquetaEstado(e.estado)}</td>
            <td data-label="Acciones">${acciones}</td>
        </tr>`;
    }).join('');
}

async function eliminarActivo(id, tipo) {
    const esImpresora = tipo === 'impresora';
    const equipo = esImpresora ? null : DB.inventario.find(item => item.id === id);
    const impresora = esImpresora ? impresorasInventario.find(item => item.id === id) : null;
    if ((!esImpresora && !equipo) || (esImpresora && !impresora)) return;
    const confirmacion = esImpresora
        ? `¿Eliminar la impresora ${id}? Esta acción no se puede deshacer.`
        : `¿Dar de baja el equipo ${id}? Se conservará en el inventario y se contará en «Obsoletos o de baja».`;
    if (!confirm(confirmacion)) return;

    try {
        const response = await fetch(`backend/api.php?action=${esImpresora ? 'impresoras' : 'inventario'}`, {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify(esImpresora ? { id: impresora.impresoraId } : { codigo: id })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            if (manejarSesionNoAutenticada(response)) return;
            alert(result.error || (esImpresora ? 'No se pudo eliminar la impresora.' : 'No se pudo dar de baja el equipo.'));
            return;
        }
        if (!esImpresora) {
            equipo.estado = 'Baja';
            guardarDB();
            cargarDashboard();
        }
        try {
            await cargarInventarioDesdeBackend();
            await cargarResumenImpresorasDesdeBackend();
        } catch (error) {
            console.warn('No se pudo actualizar el inventario y sus indicadores tras eliminar el activo.', error);
            cargarInventario(document.getElementById('buscar-equipo')?.value || '');
        }
        cargarDashboard();
    } catch (error) {
        alert(esImpresora ? 'No se pudo conectar con el servidor para eliminar la impresora.' : 'No se pudo conectar con el servidor para dar de baja el equipo.');
    }
}

function escaparExcel(valor) {
    return String(valor ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function exportarInventarioExcel() {
    const columnas = [
        ['ID Equipo', 'id'],
        ['Tipo', 'tipo'],
        ['Marca', 'marca'],
        ['Modelo', 'modelo'],
        ['Serial', 'serial'],
        ['Número interno', 'interno'],
        ['Fecha de adquisición', 'adquisicion'],
        ['Proveedor', 'proveedor'],
        ['Valor', 'valor'],
        ['Dependencia', 'dependencia'],
        ['Riesgo', 'riesgo'],
        ['Responsable', 'responsable'],
        ['Ubicación', 'ubicacion'],
        ['Estado', 'estado'],
        ['Procesador', 'procesador'],
        ['Memoria RAM', 'ram'],
        ['Disco', 'disco'],
        ['Sistema operativo', 'so'],
        ['Suite ofimática', 'office'],
        ['Programas instalados', 'programas'],
        ['Observaciones', 'observaciones']
    ];
    const encabezados = columnas.map(([titulo]) => `<th>${escaparExcel(titulo)}</th>`).join('');
    const filas = DB.inventario.map(equipo => {
        const celdas = columnas.map(([, clave]) => {
            const valor = clave === 'valor' && equipo[clave] !== ''
                ? Number(equipo[clave] || 0).toLocaleString('es-CO')
                : equipo[clave];
            return `<td>${escaparExcel(valor)}</td>`;
        }).join('');
        return `<tr>${celdas}</tr>`;
    }).join('');
    const fecha = new Date().toISOString().slice(0, 10);
    const libro = `   <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
        <head><meta charset="UTF-8"><style>
            table { border-collapse: collapse; } th { background: #087443; color: #ffffff; font-weight: bold; } th, td { border: 1px solid #c9d5ca; padding: 8px; } td { vertical-align: top; }
        </style></head><body><h2>Inventario técnico - ManténTI Arjona</h2>
        <p>Exportado: ${fecha}</p><table><thead><tr>${encabezados}</tr></thead><tbody>${filas}</tbody></table></body></html>`;
    const blob = new Blob([libro.replace(/^\u0000+/, '')], { type: 'application/vnd.ms-excel;charset=utf-8' });
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(blob);
    enlace.download = `inventario-tecnico-mantenti-${fecha}.xls`;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
}

function filtrarInventario() {
    cargarInventario(document.getElementById('buscar-equipo').value);
}

function obtenerDependenciasEquipo() {
    const nombresCatalogo = DB.dependencias.map(dependencia => typeof dependencia === 'string' ? dependencia : dependencia.nombre);
    const nombresInventario = DB.inventario.map(equipo => equipo.dependencia);
    const nombresImpresoras = impresorasInventario.map(impresora => impresora.dependencia);
    const dependencias = new Map();
    [...nombresCatalogo, ...nombresInventario, ...nombresImpresoras]
        .map(nombre => String(nombre || '').trim())
        .filter(Boolean)
        .forEach(nombre => {
            const clave = normalizarNombreDependencia(nombre);
            if (clave && clave !== 'sin dependencia' && !dependencias.has(clave)) {
                dependencias.set(clave, nombre);
            }
        });
    return [...dependencias.values()]
        .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));
}

function normalizarNombreDependencia(nombre) {
    return String(nombre || '').trim().replace(/\s+/g, ' ')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toLocaleLowerCase('es');
}

async function abrirFormImpresora(id = '') {
    const printer = id ? impresorasInventario.find(item => item.id === id) : null;
    if (id && !printer) return alert('No se encontró la impresora seleccionada.');
    let tecnicosActivos;
    try {
        tecnicosActivos = await cargarTecnicosDesdeBackend();
    } catch (error) {
        alert(error.message || 'No se pudieron cargar los técnicos habilitados.');
        return;
    }
    if (!tecnicosActivos) return;
    if (!tecnicosActivos.length) return alert('No hay técnicos habilitados para asignar.');
    const dependencias = obtenerDependenciasEquipo();
    const dependenciaSeleccionada = normalizarNombreDependencia(printer?.dependencia);

    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>${printer ? 'Editar Impresora' : 'Registrar Nueva Impresora'}</h2>
        <form onsubmit="guardarImpresora(event, ${printer ? printer.impresoraId : 'null'})">
            <label>Dependencia</label><select name="dependencia" required>
                <option value="">Seleccione una dependencia...</option>
                ${dependencias.map(dependencia => `<option value="${escaparHTML(dependencia)}" ${dependenciaSeleccionada === normalizarNombreDependencia(dependencia) ? 'selected' : ''}>${escaparHTML(dependencia)}</option>`).join('')}
                <option value="Riesgo" ${dependenciaSeleccionada === normalizarNombreDependencia('Riesgo') ? 'selected' : ''}>Riesgo</option>
            </select>
            <label>Sede o ubicación</label><input name="sede" maxlength="100" placeholder="Ej: Centro de convivencia" value="${escaparHTML(printer?.ubicacion || '')}">
            <label>Marca</label><input name="marca" required maxlength="50" value="${escaparHTML(printer?.marca || '')}">
            <label>Modelo</label><input name="modelo" required maxlength="100" value="${escaparHTML(printer?.modelo || '')}">
            <label>Descripción</label><input name="descripcion" maxlength="100" value="${escaparHTML(printer?.descripcion || 'Impresora')}">
            <label>Características</label><textarea name="caracteristicas" maxlength="255" rows="2" placeholder="Impresora, fotocopiadora, escáner...">${escaparHTML(printer?.caracteristicas || '')}</textarea>
            <label>Referencia de tinta o tóner</label><input name="toner" maxlength="100" value="${escaparHTML(printer?.toner || '')}">
            <label>Responsable</label><input name="responsable" maxlength="100" value="${escaparHTML(printer?.responsable === 'Sin asignar' ? '' : printer?.responsable || '')}">
            <label>Técnico responsable</label><select name="tecnico_responsable" required>
                <option value="">Seleccione un técnico...</option>
                ${tecnicosActivos.map(tecnico => `<option value="${escaparHTML(tecnico.nombre)}" ${printer?.tecnicoResponsable === tecnico.nombre ? 'selected' : ''}>${escaparHTML(tecnico.nombre)}</option>`).join('')}
            </select>
            <label>Condición</label><select name="condicion">
                <option ${printer?.estado === 'Operativo' ? 'selected' : ''}>Operativo</option>
                <option ${printer?.estado === 'Defectuoso' ? 'selected' : ''}>Defectuoso</option>
                <option ${printer?.estado === 'En reparación' ? 'selected' : ''}>En reparación</option>
                <option ${printer?.estado === 'Baja' ? 'selected' : ''}>Baja</option>
            </select>
            <label>Observaciones</label><textarea name="observacion" maxlength="5000" rows="3">${escaparHTML(printer?.observacion || '')}</textarea>
            <button type="submit" class="btn-primario">${printer ? 'Guardar Cambios' : 'Guardar Impresora'}</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

function editarImpresora(id) {
    return abrirFormImpresora(id);
}

async function guardarImpresora(evento, id = null) {
    evento.preventDefault();
    const printer = Object.fromEntries(new FormData(evento.target));
    try {
        const response = await fetch('backend/api.php?action=impresoras', {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify(id ? { ...printer, id } : printer)
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            if (manejarSesionNoAutenticada(response)) return;
            alert(result.error || `No se pudo ${id ? 'actualizar' : 'guardar'} la impresora.`);
            return;
        }
    } catch (error) {
        alert(`No se pudo conectar con el servidor para ${id ? 'actualizar' : 'guardar'} la impresora.`);
        return;
    }

    cerrarModal();
    try {
        await Promise.all([cargarInventarioDesdeBackend(), cargarResumenImpresorasDesdeBackend()]);
        cargarDashboard();
    } catch (error) {
        alert(`La impresora se ${id ? 'actualizó' : 'guardó'}, pero no se pudo actualizar la lista. Recarga el inventario.`);
    }
}

async function cargarAiresDesdeBackend() {
    const response = await fetch('backend/api.php?action=aires', {
        credentials: 'same-origin',
        cache: 'no-store'
    });
    const result = await response.json();
    if (!response.ok || !result.ok || !Array.isArray(result.data)) {
        throw new Error(result.error || 'No se pudo leer el inventario de aires acondicionados.');
    }
    airesInventario = result.data.map(aire => ({
        id: aire.codigo,
        aireId: Number(aire.id),
        tipo: aire.tipo,
        marca: aire.marca,
        modelo: aire.modelo,
        capacidad: aire.capacidad,
        serial: aire.serial || '',
        dependencia: aire.dependencia,
        sede: aire.sede,
        responsable: aire.responsable,
        tecnicoResponsable: aire.tecnico_responsable,
        estado: aire.condicion,
        observacion: aire.observacion
    }));
    cargarAires(document.getElementById('buscar-aire')?.value || '');
}

function filtrarAires() {
    cargarAires(document.getElementById('buscar-aire')?.value || '');
}

function cargarAires(filtro = '') {
    const tabla = document.getElementById('tabla-aires');
    if (!tabla) return;
    const termino = filtro.trim().toLowerCase();
    let datos = [...airesInventario];
    if (termino) {
        datos = datos.filter(aire => [
            aire.id, aire.tipo, aire.marca, aire.modelo, aire.capacidad,
            aire.serial, aire.sede, aire.dependencia, aire.responsable,
            aire.tecnicoResponsable, aire.estado
        ].some(valor => String(valor || '').toLowerCase().includes(termino)));
    }
    tabla.innerHTML = datos.map(aire => `
        <tr>
            <td data-label="Código"><strong>${escaparHTML(aire.id)}</strong></td>
            <td data-label="Tipo">${escaparHTML(aire.tipo)}</td>
            <td data-label="Marca">${escaparHTML(aire.marca)}</td>
            <td data-label="Modelo">${escaparHTML(aire.modelo)}</td>
            <td data-label="Capacidad">${escaparHTML(aire.capacidad)}</td>
            <td data-label="Ubicación">${escaparHTML(aire.sede)}</td>
            <td data-label="Dependencia">${escaparHTML(aire.dependencia)}</td>
            <td data-label="Responsable">${escaparHTML(aire.responsable)}</td>
            <td data-label="Técnico responsable">${escaparHTML(aire.tecnicoResponsable || 'Sin asignar')}</td>
            <td data-label="Estado">${etiquetaEstado(aire.estado)}</td>
            <td data-label="Acciones">
                <button class="btn-text" type="button" onclick="abrirFormAire(${aire.aireId})">Editar</button>
                <button class="btn-text btn-eliminar" type="button" onclick="eliminarAire(${aire.aireId})">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

async function abrirFormAire(id = null) {
    const aire = id ? airesInventario.find(item => item.aireId === Number(id)) : null;
    if (id && !aire) return alert('No se encontró el aire acondicionado seleccionado.');
    let tecnicosActivos;
    try {
        tecnicosActivos = await cargarTecnicosDesdeBackend();
    } catch (error) {
        alert(error.message || 'No se pudieron cargar los técnicos habilitados.');
        return;
    }
    if (!tecnicosActivos?.length) return alert('No hay técnicos habilitados para asignar.');
    const dependencias = obtenerDependenciasEquipo();
    const dependenciaSeleccionada = normalizarNombreDependencia(aire?.dependencia);

    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>${aire ? 'Editar Aire Acondicionado' : 'Registrar Aire Acondicionado'}</h2>
        <form onsubmit="guardarAire(event, ${aire ? aire.aireId : 'null'})">
            <label>Código</label><input name="codigo" required maxlength="50" value="${escaparHTML(aire?.id || '')}" ${aire ? 'readonly' : ''}>
            <label>Tipo</label><select name="tipo" required>
                ${['Split', 'Cassette', 'Piso-techo', 'Ventana', 'Central'].map(tipo => `<option ${aire?.tipo === tipo ? 'selected' : ''}>${tipo}</option>`).join('')}
            </select>
            <label>Marca</label><input name="marca" required maxlength="50" value="${escaparHTML(aire?.marca || '')}">
            <label>Modelo</label><input name="modelo" required maxlength="100" value="${escaparHTML(aire?.modelo || '')}">
            <label>Serial</label><input name="serial" maxlength="100" value="${escaparHTML(aire?.serial || '')}">
            <label>Capacidad</label><input name="capacidad" required maxlength="50" placeholder="Ej: 24.000 BTU" value="${escaparHTML(aire?.capacidad || '')}">
            <label>Dependencia</label><select name="dependencia" required>
                <option value="">Seleccione una dependencia...</option>
                ${dependencias.map(dependencia => `<option value="${escaparHTML(dependencia)}" ${dependenciaSeleccionada === normalizarNombreDependencia(dependencia) ? 'selected' : ''}>${escaparHTML(dependencia)}</option>`).join('')}
            </select>
            <label>Sede o ubicación</label><input name="sede" maxlength="100" value="${escaparHTML(aire?.sede || '')}">
            <label>Responsable</label><input name="responsable" maxlength="100" value="${escaparHTML(aire?.responsable === 'Sin asignar' ? '' : aire?.responsable || '')}">
            <label>Técnico responsable</label><select name="tecnico_responsable" required>
                <option value="">Seleccione un técnico...</option>
                ${tecnicosActivos.map(tecnico => `<option value="${escaparHTML(tecnico.nombre)}" ${aire?.tecnicoResponsable === tecnico.nombre ? 'selected' : ''}>${escaparHTML(tecnico.nombre)}</option>`).join('')}
            </select>
            <label>Estado</label><select name="condicion">
                ${['Operativo', 'En reparación', 'Defectuoso', 'Baja'].map(estado => `<option ${aire?.estado === estado ? 'selected' : ''}>${estado}</option>`).join('')}
            </select>
            <label>Observaciones</label><textarea name="observacion" maxlength="5000" rows="3">${escaparHTML(aire?.observacion || '')}</textarea>
            <button type="submit" class="btn-primario">${aire ? 'Guardar Cambios' : 'Guardar Aire'}</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

async function guardarAire(evento, id = null) {
    evento.preventDefault();
    const aire = Object.fromEntries(new FormData(evento.target));
    try {
        const response = await fetch('backend/api.php?action=aires', {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify(id ? { ...aire, id } : aire)
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            if (manejarSesionNoAutenticada(response)) return;
            alert(result.error || `No se pudo ${id ? 'actualizar' : 'guardar'} el aire acondicionado.`);
            return;
        }
        cerrarModal();
        await cargarAiresDesdeBackend();
    } catch (error) {
        alert(`No se pudo conectar con el servidor para ${id ? 'actualizar' : 'guardar'} el aire acondicionado.`);
    }
}

async function eliminarAire(id) {
    if (!confirm('¿Eliminar este aire acondicionado? Esta acción no se puede deshacer.')) return;
    try {
        const response = await fetch('backend/api.php?action=aires', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ id })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            if (manejarSesionNoAutenticada(response)) return;
            alert(result.error || 'No se pudo eliminar el aire acondicionado.');
            return;
        }
        await cargarAiresDesdeBackend();
    } catch (error) {
        alert('No se pudo conectar con el servidor para eliminar el aire acondicionado.');
    }
}

async function cargarSillasDesdeBackend() {
    const response = await fetch('backend/api.php?action=sillas', {
        credentials: 'same-origin',
        cache: 'no-store'
    });
    const result = await response.json();
    if (!response.ok || !result.ok || !Array.isArray(result.data)) {
        throw new Error(result.error || 'No se pudo leer el inventario de sillas.');
    }
    sillasInventario = result.data.map(silla => ({
        id: silla.codigo,
        sillaId: Number(silla.id),
        tipo: silla.tipo,
        material: silla.material || '',
        color: silla.color || '',
        dependencia: silla.dependencia,
        sede: silla.sede || '',
        responsable: silla.responsable || '',
        estado: silla.condicion,
        observacion: silla.observacion || ''
    }));
    cargarSillas(document.getElementById('buscar-silla')?.value || '');
}

function filtrarSillas() {
    cargarSillas(document.getElementById('buscar-silla')?.value || '');
}

function cargarSillas(filtro = '') {
    const tabla = document.getElementById('tabla-sillas');
    if (!tabla) return;
    const termino = filtro.trim().toLowerCase();
    let datos = [...sillasInventario];
    if (termino) {
        datos = datos.filter(silla => [
            silla.id, silla.tipo, silla.material, silla.color,
            silla.dependencia, silla.sede, silla.responsable,
            silla.estado, silla.observacion
        ].some(valor => String(valor || '').toLowerCase().includes(termino)));
    }
    tabla.innerHTML = datos.map(silla => `
        <tr>
            <td data-label="Código"><strong>${escaparHTML(silla.id)}</strong></td>
            <td data-label="Tipo">${escaparHTML(silla.tipo)}</td>
            <td data-label="Material">${escaparHTML(silla.material)}</td>
            <td data-label="Color">${escaparHTML(silla.color)}</td>
            <td data-label="Ubicación">${escaparHTML(silla.sede)}</td>
            <td data-label="Dependencia">${escaparHTML(silla.dependencia)}</td>
            <td data-label="Responsable">${escaparHTML(silla.responsable)}</td>
            <td data-label="Estado">${etiquetaEstado(silla.estado)}</td>
            <td data-label="Observaciones">${escaparHTML(silla.observacion)}</td>
            <td data-label="Acciones">
                <button class="btn-text" type="button" onclick="abrirFormSilla(${silla.sillaId})">Editar</button>
                <button class="btn-text btn-eliminar" type="button" onclick="eliminarSilla(${silla.sillaId})">Eliminar</button>
            </td>
        </tr>
    `).join('');
}

function abrirFormSilla(id = null) {
    const silla = id ? sillasInventario.find(item => item.sillaId === Number(id)) : null;
    if (id && !silla) return alert('No se encontró la silla seleccionada.');
    const dependencias = obtenerDependenciasEquipo();
    const dependenciaSeleccionada = normalizarNombreDependencia(silla?.dependencia);
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>${silla ? 'Editar Silla' : 'Registrar Nueva Silla'}</h2>
        <form onsubmit="guardarSilla(event, ${silla ? silla.sillaId : 'null'})">
            <label>Código</label><input name="codigo" required maxlength="50" value="${escaparHTML(silla?.id || '')}">
            <label>Tipo</label><select name="tipo" required>
                ${['Oficina', 'Ergonómica', 'Visitante', 'Plástica', 'Con brazos', 'Otro'].map(tipo => `<option ${silla?.tipo === tipo ? 'selected' : ''}>${tipo}</option>`).join('')}
            </select>
            <label>Material</label><input name="material" maxlength="100" placeholder="Ej: metal y tela" value="${escaparHTML(silla?.material || '')}">
            <label>Color</label><input name="color" maxlength="50" value="${escaparHTML(silla?.color || '')}">
            <label>Dependencia</label><select name="dependencia" required>
                <option value="">Seleccione una dependencia...</option>
                ${dependencias.map(dependencia => `<option value="${escaparHTML(dependencia)}" ${dependenciaSeleccionada === normalizarNombreDependencia(dependencia) ? 'selected' : ''}>${escaparHTML(dependencia)}</option>`).join('')}
            </select>
            <label>Sede o ubicación</label><input name="sede" maxlength="100" value="${escaparHTML(silla?.sede || '')}">
            <label>Responsable</label><input name="responsable" maxlength="100" value="${escaparHTML(silla?.responsable || '')}">
            <label>Estado</label><select name="condicion">
                ${['Operativo', 'En reparación', 'Defectuoso', 'Baja'].map(estado => `<option ${silla?.estado === estado ? 'selected' : ''}>${estado}</option>`).join('')}
            </select>
            <label>Observaciones</label><textarea name="observacion" maxlength="5000" rows="3">${escaparHTML(silla?.observacion || '')}</textarea>
            <button type="submit" class="btn-primario">${silla ? 'Guardar Cambios' : 'Guardar Silla'}</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

async function guardarSilla(evento, id = null) {
    evento.preventDefault();
    const silla = Object.fromEntries(new FormData(evento.target));
    let response;
    let result;
    try {
        response = await fetch('backend/api.php?action=sillas', {
            method: id ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify(id ? { ...silla, id } : silla)
        });
        result = await response.json();
    } catch (error) {
        alert(`No se pudo conectar con el servidor para ${id ? 'actualizar' : 'guardar'} la silla.`);
        return;
    }
    if (!response.ok || !result.ok) {
        if (manejarSesionNoAutenticada(response)) return;
        alert(result.error || `No se pudo ${id ? 'actualizar' : 'guardar'} la silla.`);
        return;
    }
    cerrarModal();
    try {
        await cargarSillasDesdeBackend();
    } catch (error) {
        alert(`La silla se ${id ? 'actualizó' : 'guardó'}, pero no se pudo actualizar la lista. Recarga el inventario.`);
    }
}

async function eliminarSilla(id) {
    if (!confirm('¿Eliminar esta silla? Esta acción no se puede deshacer.')) return;
    let response;
    let result;
    try {
        response = await fetch('backend/api.php?action=sillas', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ id })
        });
        result = await response.json();
    } catch (error) {
        alert('No se pudo conectar con el servidor para eliminar la silla.');
        return;
    }
    if (!response.ok || !result.ok) {
        if (manejarSesionNoAutenticada(response)) return;
        alert(result.error || 'No se pudo eliminar la silla.');
        return;
    }
    try {
        await cargarSillasDesdeBackend();
    } catch (error) {
        alert('La silla se eliminó, pero no se pudo actualizar la lista. Recarga el inventario.');
    }
}

async function abrirFormEquipo() {
    let tecnicosActivos;
    try {
        tecnicosActivos = await cargarTecnicosDesdeBackend();
    } catch (error) {
        alert(error.message || 'No se pudieron cargar los técnicos habilitados.');
        return;
    }
    if (!tecnicosActivos) return;
    if (!tecnicosActivos.length) return alert('No hay técnicos habilitados para asignar.');
    const dependencias = obtenerDependenciasEquipo();
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Registrar Nuevo Equipo</h2><form onsubmit="guardarEquipo(event)">
        <label>Código</label><input name="id" required placeholder="Ej: PC-ARJ-001">
        <label>Tipo</label><select name="tipo" required>
            <option>PC escritorio</option><option>Laptop</option><option>All-in-One</option>
            <option>Monitor</option><option>Otro</option>
        </select>
        <label>Marca</label><input name="marca" required>
        <label>Modelo</label><input name="modelo">
        <label>Serial</label><input name="serial" required>
        <label>Dependencia</label><select name="dependencia" required>
            <option value="">Seleccione una dependencia...</option>
            ${dependencias.map(dependencia=>`<option value="${escaparHTML(dependencia)}">${escaparHTML(dependencia)}</option>`).join('')}
            <option value="Riesgo">Riesgo</option>
        </select>
        <label>Responsable</label><input name="responsable" required>
        <label>Técnico responsable</label><select name="tecnico_responsable" required>
            <option value="">Seleccione un técnico...</option>
            ${tecnicosActivos.map(tecnico=>`<option value="${escaparHTML(tecnico.nombre)}">${escaparHTML(tecnico.nombre)}</option>`).join('')}
        </select>
        <label>Ubicación</label><input name="ubicacion" required>
        <label>Estado</label><select name="estado" required>
            <option>Operativo</option><option>En reparación</option>
            <option>En espera de repuesto</option><option>Obsoleto</option><option>Baja</option>
        </select>
        <button type="submit" class="btn-primario">Guardar Equipo</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}
async function editarEquipo(codigo) {
    const equipo = DB.inventario.find(item => item.id === codigo);
    if (!equipo) return alert('No se encontró el equipo seleccionado.');
    let tecnicosActivos;
    try {
        tecnicosActivos = await cargarTecnicosDesdeBackend();
    } catch (error) {
        alert(error.message || 'No se pudieron cargar los técnicos habilitados.');
        return;
    }
    if (!tecnicosActivos) return;
    if (equipo.tecnicoResponsable && !tecnicosActivos.some(tecnico => tecnico.nombre === equipo.tecnicoResponsable)) {
        tecnicosActivos.push({ nombre: equipo.tecnicoResponsable });
    }
    const dependencias = obtenerDependenciasEquipo();
    const tipos = ['PC escritorio', 'Laptop', 'All-in-One', 'Monitor', 'Otro'];
    const esImpresoraLegacy = String(equipo.tipo || '').trim().toLocaleLowerCase('es') === 'impresora';
    if (equipo.tipo && !esImpresoraLegacy && !tipos.includes(equipo.tipo)) tipos.unshift(equipo.tipo);
    const estados = ['Operativo', 'En reparación', 'En espera de repuesto', 'Obsoleto', 'Baja'];
    if (equipo.estado && !estados.includes(equipo.estado)) estados.unshift(equipo.estado);
    const opciones = (items, seleccionado) => items.map(item =>
        `<option value="${escaparHTML(item)}" ${item === seleccionado ? 'selected' : ''}>${escaparHTML(item)}</option>`
    ).join('');
    const campoTipo = esImpresoraLegacy
        ? `<input type="hidden" name="tipo" value="${escaparHTML(equipo.tipo)}"><p>Este registro anterior se conserva como impresora. Las nuevas impresoras se registran en su módulo.</p>`
        : `<select name="tipo" required>${opciones(tipos, equipo.tipo)}</select>`;

    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Editar Equipo</h2><form onsubmit="guardarEquipo(event, ${argumentoSeguroHTML(equipo.id)})">
        <label>Código</label><input name="id" required value="${escaparHTML(equipo.id)}" readonly>
        <label>Tipo</label>${campoTipo}
        <label>Marca</label><input name="marca" required value="${escaparHTML(equipo.marca)}">
        <label>Modelo</label><input name="modelo" required value="${escaparHTML(equipo.modelo)}">
        <label>Serial</label><input name="serial" required value="${escaparHTML(equipo.serial)}">
        <label>Dependencia</label><select name="dependencia" required>
            <option value="">Seleccione una dependencia...</option>
            ${opciones(dependencias, equipo.dependencia)}
            <option value="Riesgo" ${equipo.dependencia === 'Riesgo' ? 'selected' : ''}>Riesgo</option>
        </select>
        <input type="hidden" name="riesgo" value="${escaparHTML(equipo.riesgo || '')}">
        <label>Responsable</label><input name="responsable" required value="${escaparHTML(equipo.responsable)}">
        <label>Técnico responsable</label><select name="tecnico_responsable" required>
            <option value="">Seleccione un técnico...</option>
            ${tecnicosActivos.map(tecnico=>`<option value="${escaparHTML(tecnico.nombre)}" ${tecnico.nombre === equipo.tecnicoResponsable ? 'selected' : ''}>${escaparHTML(tecnico.nombre)}</option>`).join('')}
        </select>
        <label>Ubicación</label><input name="ubicacion" required value="${escaparHTML(equipo.ubicacion)}">
        <label>Estado</label><select name="estado" required>${opciones(estados, equipo.estado)}</select>
        <button type="submit" class="btn-primario">Guardar Cambios</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

async function guardarEquipo(e, codigoOriginal = '') {
    e.preventDefault();
    const f = new FormData(e.target);
    const eq = Object.fromEntries(f);
    if(!codigoOriginal && DB.inventario.some(x => String(x.id).trim().toLowerCase() === String(eq.id).trim().toLowerCase())) {
        return alert('Ya existe un equipo con ese código. Ingresa un código diferente.');
    }

    try {
        const editando = Boolean(codigoOriginal);
        const response = await fetch('backend/api.php?action=inventario', {
            method: editando ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({
                codigo: codigoOriginal || eq.id,
                tipo: eq.tipo,
                marca: eq.marca,
                modelo: eq.modelo,
                serial: eq.serial,
                dependencia: eq.dependencia,
                responsable: eq.responsable,
                tecnico_responsable: eq.tecnico_responsable,
                ubicacion: eq.ubicacion,
                estado: eq.estado,
                riesgo: eq.riesgo
            })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            if (manejarSesionNoAutenticada(response)) return;
            alert(result.error || 'No se pudo guardar el equipo.');
            return;
        }
    } catch (error) {
        alert('No se pudo conectar con el servidor.');
        return;
    }

    if (codigoOriginal) {
        const indice = DB.inventario.findIndex(item => item.id === codigoOriginal);
        if (indice >= 0) DB.inventario[indice] = { ...DB.inventario[indice], ...eq, tecnicoResponsable: eq.tecnico_responsable, id: codigoOriginal };
    } else {
        DB.inventario.push({ ...eq, tecnicoResponsable: eq.tecnico_responsable, valor: 0 });
    }
    const filtroActual = document.getElementById('buscar-equipo')?.value || '';
    guardarDB(); cerrarModal(); cargarInventario(filtroActual); cargarDashboard();
}
async function verEquipo(id) {
    const e = getEquipo(id);
    const ordenes = DB.ordenes.filter(o => o.equipo === id);
    let historial = [];
    let documentos = [];
    try {
        const response = await fetch(`backend/api.php?action=historial&equipo=${encodeURIComponent(id)}`, { credentials: 'same-origin' });
        const result = await response.json();
        if (result.ok) historial = result.data || [];
    } catch (error) {
        console.warn('No se pudo cargar el historial del equipo.', error);
    }
    try {
        const response = await fetch(`backend/api.php?action=documentos&equipo=${encodeURIComponent(id)}`, { credentials: 'same-origin' });
        const result = await response.json();
        if (result.ok) documentos = result.data || [];
    } catch (error) {
        console.warn('No se pudieron cargar los documentos del equipo.', error);
    }
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Hoja de Vida — ${escaparHTML(e.id)}</h2>
        <div style="columns:2; gap:2rem;">
        <div><p><strong>Marca/Modelo:</strong> ${escaparHTML(e.marca)} ${escaparHTML(e.modelo)}</p>
        <p><strong>Serial:</strong> ${escaparHTML(e.serial)}</p>
        <p><strong>Dependencia:</strong> ${escaparHTML(e.dependencia)}</p>
        <p><strong>Riesgo:</strong> ${escaparHTML(e.riesgo || 'No registrado')}</p>
        <p><strong>Responsable:</strong> ${escaparHTML(e.responsable)}</p>
        <p><strong>Ubicación:</strong> ${escaparHTML(e.ubicacion)}</p>
        <p><strong>Estado:</strong> ${etiquetaEstado(e.estado)}</p></div>
        <div><p><strong>Procesador:</strong> ${escaparHTML(e.procesador||'—')}</p>
        <p><strong>RAM:</strong> ${escaparHTML(e.ram||'—')}</p>
        <p><strong>Disco:</strong> ${escaparHTML(e.disco||'—')}</p>
        <p><strong>Sistema Operativo:</strong> ${escaparHTML(e.so || e.sistema_operativo || '—')}</p>
        <p><strong>Office:</strong> ${escaparHTML(e.office || '—')}</p>
        <p><strong>Programas instalados:</strong> ${escaparHTML(e.programas || '—')}</p></div></div>
        <h3 style="margin-top:1.5rem;">Historial de Órdenes (${ordenes.length})</h3>
        ${ordenes.length ? `<table><thead><tr><th>N°</th><th>Fecha</th><th>Tipo</th><th>Estado</th></tr></thead>
        ${ordenes.map(o=>`<tr><td data-label="N° Orden">${escaparHTML(o.id)}</td><td data-label="Fecha">${escaparHTML(o.solicitud)}</td><td data-label="Tipo">${escaparHTML(o.tipo)}</td><td data-label="Estado">${etiquetaEstado(o.estado)}</td></tr>`).join('')}</table>` : '<p>Sin órdenes registradas</p>'}
        <h3 style="margin-top:1.5rem;">Trazabilidad del equipo</h3>
        ${historial.length ? `<div class="timeline-list">${historial.map(item => `<div class="timeline-item"><strong>${escaparHTML(item.accion)}</strong><span>${escaparHTML(item.descripcion)}</span><small>${escaparHTML(item.created_at)} · ${escaparHTML(item.usuario)}</small></div>`).join('')}</div>` : '<p>Sin movimientos registrados</p>'}
        <h3 style="margin-top:1.5rem;">Documentos y evidencias</h3>
        <form class="document-upload" onsubmit="subirDocumento(event, ${argumentoSeguroHTML(e.id)})"><input type="file" name="archivo" accept=".pdf,.jpg,.jpeg,.png,.xlsx" required><button class="btn-secundario" type="submit">Adjuntar documento</button></form>
        ${documentos.length ? `<div class="document-list">${documentos.map(doc => `<div><strong>${escaparHTML(doc.nombre_archivo)}</strong><small>${escaparHTML(doc.tipo)} · ${Math.ceil(doc.tamano / 1024)} KB · ${escaparHTML(doc.created_at)}</small></div>`).join('')}</div>` : '<p>Sin documentos adjuntos</p>'}
        <button class="btn-primario" onclick="cerrarModal()" style="margin-top:1rem;">Cerrar</button>`;
    document.getElementById('modal').classList.add('active');
}

async function subirDocumento(evento, equipo) {
    evento.preventDefault();
    const datos = new FormData(evento.target);
    datos.append('equipo', equipo);
    const response = await fetch('backend/api.php?action=documentos', { method: 'POST', headers: { 'X-CSRF-Token': csrfToken }, body: datos, credentials: 'same-origin' });
    const result = await response.json();
    if (!response.ok || !result.ok) return alert(result.error || 'No se pudo adjuntar el documento.');
    verEquipo(equipo);
}
function nuevaOrdenDesdeEquipo(id) {
    cerrarModal(); setTimeout(() => abrirFormOrden(id), 100);
}

// ======================================================
// ÓRDENES DE TRABAJO
// ======================================================
function getRolOrdenActual() {
    const activo = document.querySelector('.module-btn.active');
    return activo ? activo.dataset.role : 'administrador';
}
function normalizarNombreTecnico(nombre) {
    const texto = String(nombre || '').trim();
    const minusculas = texto.toLowerCase();
    if (minusculas === 'juan diaz') return 'Juan Diaz Pardo';
    if (minusculas === 'jairo jose simancas cogollo') return 'Jairo Simancas Cogollo';
    return texto;
}
function cargarSelectorTecnicos() {
    const selector = document.getElementById('tecnico-asignado');
    if (!selector) return;
    const tecnicoAnterior = selector.value;
    const usuario = JSON.parse(localStorage.getItem('MantTI_User') || 'null');
    const tecnicosActivos = DB.tecnicos.filter(tecnico => tecnico.activo);
    selector.replaceChildren(...tecnicosActivos.map(tecnico => new Option(tecnico.nombre, tecnico.nombre)));
    const tecnicoUsuario = tecnicosActivos.find(tecnico => tecnico.nombre === usuario?.name);
    selector.value = tecnicosActivos.some(tecnico => tecnico.nombre === tecnicoAnterior)
        ? tecnicoAnterior
        : tecnicoUsuario?.nombre || tecnicosActivos[0]?.nombre || '';
}
function cargarOrdenes() {
    const rol = getRolOrdenActual();
    let datos = DB.ordenes;
    if(document.getElementById('filtro-cerradas')?.checked)
        datos = datos.filter(o => o.estado !== 'Cerrado');

    if (rol === 'tecnico') {
        const selectorTecnico = document.getElementById('tecnico-asignado');
        const usuario = JSON.parse(localStorage.getItem('MantTI_User') || 'null');
        if (selectorTecnico && !selectorTecnico.options.length) {
            cargarSelectorTecnicos();
        }
        const tecnicoActual = selectorTecnico?.value || usuario?.name || '';
        const tecnicoNormalizado = normalizarNombreTecnico(tecnicoActual);
        datos = datos.filter(o => normalizarNombreTecnico(o.tecnico) === tecnicoNormalizado);
        const planesTecnico = DB.preventivos.filter(plan => normalizarNombreTecnico(plan.tecnico) === tecnicoNormalizado);
        document.getElementById('tabla-ordenes-tecnico').innerHTML = datos.map(o => `
            <tr>
                <td data-label="N° Orden"><strong>${escaparHTML(o.id)}</strong><br><small>${escaparHTML(o.solicitud)}</small></td>
                <td data-label="Equipo">${escaparHTML(o.equipo)}</td>
                <td data-label="Tipo">${escaparHTML(o.tipo)}</td>
                <td data-label="Prioridad"><span class="etiqueta ${o.prioridad==='Alta'?'vencido':o.prioridad==='Media'?'programado':'cerrado'}">${escaparHTML(o.prioridad)}</span></td>
                <td data-label="Falla">${escaparHTML(o.falla.substring(0, 45))}${o.falla.length > 45 ? '...' : ''}</td>
                <td data-label="Estado">${etiquetaEstado(o.estado)}</td>
                <td data-label="Acciones">
                    ${o.estado === 'Programado' ? `<button class="btn-icon" onclick="iniciarOrden(${argumentoSeguroHTML(o.id)})" title="Iniciar Orden">🔄</button>` : ''}
                    ${o.estado !== 'Cerrado' ? `<button class="btn-icon" onclick="cerrarOrden(${argumentoSeguroHTML(o.id)})" title="Cerrar Orden">✅</button>` : ''}
                </td>
            </tr>`).join('');
        document.getElementById('totales-tecnico').textContent = String(DB.ordenes.filter(o => normalizarNombreTecnico(o.tecnico) === tecnicoNormalizado).length);
        document.getElementById('pendientes-tecnico').textContent = String(DB.ordenes.filter(o => normalizarNombreTecnico(o.tecnico) === tecnicoNormalizado && o.estado !== 'Cerrado').length);
        document.getElementById('planes-preventivos-tecnico').textContent = String(planesTecnico.length);
        document.getElementById('tabla-preventivos-tecnico').innerHTML = planesTecnico.length ? planesTecnico.map(plan => {
            const equipo = getEquipo(plan.equipo);
            return `<tr>
                <td data-label="ID Plan"><strong>${escaparHTML(plan.id)}</strong></td>
                <td data-label="Equipo">${escaparHTML(plan.equipo)}</td>
                <td data-label="Nombre del equipo">${equipo ? escaparHTML(`${equipo.tipo} ${equipo.marca} ${equipo.modelo}`.trim()) : '-'}</td>
                <td data-label="Frecuencia">${escaparHTML(plan.frecuencia)}</td>
                <td data-label="Próximo mantenimiento">${escaparHTML(plan.proximo || '-')}</td>
                <td data-label="Estado">${etiquetaEstado(plan.estado)}</td>
            </tr>`;
        }).join('') : '<tr><td colspan="6" data-label="Planes">No hay planes preventivos asignados a este tecnico.</td></tr>';
        return;
    }

    document.getElementById('tabla-ordenes').innerHTML = datos.map(o => `
        <tr>
            <td data-label="N° Orden"><strong>${escaparHTML(o.id)}</strong><br><small>${escaparHTML(o.solicitud)}</small></td>
            <td data-label="Equipo">${escaparHTML(o.equipo)}</td>
            <td data-label="Tipo">${escaparHTML(o.tipo)}</td>
            <td data-label="Prioridad"><span class="etiqueta ${o.prioridad==='Alta'?'vencido':o.prioridad==='Media'?'programado':'cerrado'}">${escaparHTML(o.prioridad)}</span></td>
            <td data-label="Técnico">${escaparHTML(o.tecnico)}</td>
            <td data-label="Estado">${etiquetaEstado(o.estado)}</td>
            <td data-label="Acciones">
                ${o.estado!=='Cerrado'?`<button class="btn-icon" onclick="cerrarOrden(${argumentoSeguroHTML(o.id)})" title="Cerrar Orden">✅</button>`:''}
                <button class="btn-icon" onclick="eliminarOrden(${argumentoSeguroHTML(o.id)})" title="Eliminar Orden" aria-label="Eliminar orden ${escaparHTML(o.id)}">Eliminar</button>
            </td>
        </tr>`).join('');
}
async function eliminarOrden(id) {
    if (!confirm(`\u00bfEliminar la orden de trabajo ${id}? Esta acci\u00f3n no se puede deshacer.`)) return;
    try {
        const response = await fetch('backend/api.php?action=ordenes', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ codigo: id })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) return alert(result.error || 'No se pudo eliminar la orden.');
    } catch {
        return alert('No se pudo conectar con el servidor.');
    }
    DB.ordenes = DB.ordenes.filter(orden => orden.id !== id);
    guardarDB();
    cargarOrdenes();
    cargarDashboard();
}

async function iniciarOrden(id) {
    const orden = DB.ordenes.find(x => x.id === id);
    if(!orden) return;
    const response = await fetch('backend/api.php?action=ordenes', { method: 'PUT', headers: {'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken}, credentials: 'same-origin', body: JSON.stringify({ codigo: id, estado: 'En proceso', fecha_cierre: '' }) });
    const result = await response.json();
    if (!response.ok || !result.ok) return alert(result.error || 'No se pudo iniciar la orden.');
    orden.estado = 'En proceso';
    guardarDB(); cargarOrdenes(); cargarDashboard();
}
function filtrarEquiposPorDependencia(dependencia, equipoPreseleccionado = '') {
    const selectorEquipo = document.getElementById('orden-equipo-seleccionado');
    if (!selectorEquipo) return;
    const equipos = DB.inventario.filter(equipo => equipo.dependencia === dependencia);
    selectorEquipo.replaceChildren(
        new Option('Seleccione un equipo...', ''),
        ...equipos.map(equipo => new Option(`${equipo.id} — ${equipo.marca} ${equipo.modelo}`, equipo.id))
    );
    if (equipos.some(equipo => equipo.id === equipoPreseleccionado)) {
        selectorEquipo.value = equipoPreseleccionado;
    }
}

function actualizarDependenciaEquipoSeleccionado(equipoId, campoId = 'preventivo-dependencia-equipo') {
    const textoDependencia = document.getElementById(campoId);
    if (!textoDependencia) return;
    if (equipoId === '__TODOS__') {
        textoDependencia.textContent = `Se generaran planes para ${DB.inventario.length} equipos del inventario`;
        return;
    }
    textoDependencia.textContent = getEquipo(equipoId)?.dependencia || 'Seleccione un equipo';
}

async function cargarTecnicosDesdeBackend() {
    const response = await fetch('backend/api.php?action=catalogos', { credentials: 'same-origin' });
    if (manejarSesionNoAutenticada(response)) return null;
    const result = await response.json();
    if (!response.ok || !result.ok || !Array.isArray(result.data?.tecnicos)) {
        throw new Error(result.error || 'No se pudo cargar el catálogo de técnicos.');
    }
    DB.tecnicos = result.data.tecnicos;
    return DB.tecnicos.filter(tecnico => Number(tecnico.activo) === 1);
}

async function abrirFormOrden(equipoPreseleccionado='') {
    let tecnicosActivos;
    try {
        tecnicosActivos = await cargarTecnicosDesdeBackend();
    } catch (error) {
        alert(error.message || 'No se pudieron cargar los técnicos habilitados.');
        return;
    }
    if (!tecnicosActivos) return;
    if (!tecnicosActivos.length) {
        alert('No hay técnicos habilitados para asignar.');
        return;
    }

    const dependenciaPreseleccionada = getEquipo(equipoPreseleccionado)?.dependencia || '';
    const dependencias = [...new Set(DB.inventario.map(equipo => equipo.dependencia).filter(Boolean))];
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Nueva Orden de Trabajo</h2><form onsubmit="guardarOrden(event)">
        <label>Dependencia</label><select id="orden-dependencia-seleccionada" required onchange="filtrarEquiposPorDependencia(this.value)">
            <option value="">Seleccione una dependencia...</option>
            ${dependencias.map(dependencia=>`<option value="${escaparHTML(dependencia)}" ${dependencia===dependenciaPreseleccionada?'selected':''}>${escaparHTML(dependencia)}</option>`).join('')}
            <option value="Riesgo">Riesgo</option>
        </select>
        <label>Equipo</label><select id="orden-equipo-seleccionado" name="equipo" required>
            <option value="">Seleccione primero una dependencia...</option>
        </select>
        <label>Tipo de Mantenimiento</label><select name="tipo" required>
            <option>Correctivo</option><option>Preventivo</option><option>Mejora / actualización</option>
        </select>
        <label>Prioridad</label><select name="prioridad" required>
            <option>Alta</option><option selected>Media</option><option>Baja</option>
        </select>
        <label>Fecha Programada</label><input type="date" name="programada" required value="${hoy()}">
        <label>Técnico Asignado</label><select name="tecnico" required>
            ${tecnicosActivos.map(t=>`<option>${escaparHTML(t.nombre)}</option>`).join('')}
        </select>
        <label>Falla / Motivo</label><textarea name="falla" required rows="3"></textarea>
        <label>Diagnóstico Inicial</label><textarea name="diagnostico" rows="2"></textarea>
        <button type="submit" class="btn-primario">Crear Orden</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
    filtrarEquiposPorDependencia(dependenciaPreseleccionada, equipoPreseleccionado);
}
async function guardarOrden(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const nuevaOrden = {
        id: generarIDOrden(),
        solicitud: hoy(),
        programada: f.get('programada'),
        cierre: '',
        equipo: f.get('equipo'),
        tipo: f.get('tipo'),
        prioridad: f.get('prioridad'),
        solicitante: 'Usuario actual',
        dependenciaSol: getEquipo(f.get('equipo'))?.dependencia || '',
        tecnico: f.get('tecnico'),
        falla: f.get('falla'),
        diagnostico: f.get('diagnostico'),
        actividades: '',
        repuestos: '',
        horas: 0,
        costo: 0,
        diagnosticoFinal: '',
        estadoEquipoCierre: '',
        observaciones: '',
        estado: 'Programado'
    };
    try {
        const response = await fetch('backend/api.php?action=ordenes', {
            method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken }, credentials: 'same-origin',
            body: JSON.stringify({
                codigo: nuevaOrden.id, equipo_codigo: nuevaOrden.equipo, tipo: nuevaOrden.tipo,
                prioridad: nuevaOrden.prioridad, solicitante: nuevaOrden.solicitante,
                dependencia_solicitante: nuevaOrden.dependenciaSol, tecnico: nuevaOrden.tecnico,
                falla: nuevaOrden.falla, diagnostico_inicial: nuevaOrden.diagnostico,
                fecha_solicitud: nuevaOrden.solicitud, fecha_programada: nuevaOrden.programada
            })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) return alert(result.error || 'No se pudo guardar la orden.');
    } catch (error) {
        return alert('No se pudo conectar con el servidor.');
    }
    DB.ordenes.unshift(nuevaOrden);
    guardarDB(); cerrarModal(); cargarOrdenes(); cargarDashboard();
}
function cerrarOrden(id) {
    const o = DB.ordenes.find(x => x.id === id);
    if(!o) return;
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Cerrar Orden ${escaparHTML(id)}</h2><form onsubmit="confirmarCierre(event, ${argumentoSeguroHTML(id)})">
        <label>Actividades Realizadas</label><textarea name="actividades" required rows="3">${escaparHTML(o.actividades)}</textarea>
        <label>Repuestos / Materiales</label><textarea name="repuestos" rows="2"></textarea>
        <label>Tiempo Total (horas)</label><input type="number" step="0.5" name="horas" min="0">
        <label>Diagnóstico Final</label><textarea name="diagnosticoFinal" required rows="2"></textarea>
        <label>Estado del Equipo al Cierre</label><select name="estadoEquipo" required>
            <option>Operativo</option><option>En reparación</option><option>En espera de repuesto</option><option>Obsoleto</option>
        </select>
        <label>Observaciones / Recomendaciones</label><textarea name="observaciones" rows="2"></textarea>
        <button type="submit" class="btn-primario">Confirmar Cierre</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}
async function confirmarCierre(e, id) {
    e.preventDefault();
    const f = new FormData(e.target);
    const orden = DB.ordenes.find(x => x.id === id);
    const datos = {
        codigo: id, estado: 'Cerrado', fecha_cierre: hoy(), actividades: f.get('actividades'),
        repuestos: f.get('repuestos'), horas: parseFloat(f.get('horas')) || 0,
        diagnostico_final: f.get('diagnosticoFinal'), estado_equipo_cierre: f.get('estadoEquipo'), observaciones: f.get('observaciones')
    };
    const response = await fetch('backend/api.php?action=ordenes', { method: 'PUT', headers: {'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken}, credentials: 'same-origin', body: JSON.stringify(datos) });
    const result = await response.json();
    if (!response.ok || !result.ok) return alert(result.error || 'No se pudo cerrar la orden.');
    orden.estado = 'Cerrado';
    orden.cierre = hoy();
    orden.actividades = f.get('actividades');
    orden.repuestos = f.get('repuestos');
    orden.horas = parseFloat(f.get('horas')) || 0;
    orden.diagnosticoFinal = f.get('diagnosticoFinal');
    orden.estadoEquipoCierre = f.get('estadoEquipo');
    orden.observaciones = f.get('observaciones');
    const eq = getEquipo(orden.equipo);
    if(eq) eq.estado = f.get('estadoEquipo');
    guardarDB(); cerrarModal(); cargarOrdenes(); cargarDashboard();
}

// ======================================================
// PREVENTIVOS
// ======================================================
function cargarPreventivos() {
    document.getElementById('tabla-preventivos').innerHTML = DB.preventivos.map((p, indice) => {
        const equipo = getEquipo(p.equipo);
        const d = diasEntre(p.proximo);
        const primerPlanDelGrupo = p.grupo && DB.preventivos.findIndex(plan => plan.grupo === p.grupo) === indice;
        let claseDias = '';
        if(d === null || isNaN(d)) claseDias = '';
        else if(d < 0) claseDias = 'vencido';
        else if(d <= 7) claseDias = 'advertencia';
        return `<tr>
            <td data-label="ID Plan"><strong>${escaparHTML(p.id)}</strong></td>
            <td data-label="Seleccionar"><input type="checkbox" ${preventivosSeleccionados.has(p.id)?'checked':''} onchange="cambiarSeleccionPreventivo(${argumentoSeguroHTML(p.id)}, this.checked)" aria-label="Seleccionar plan ${escaparHTML(p.id)}"></td>
            <td data-label="Equipo">${escaparHTML(p.equipo)}</td>
            <td data-label="Nombre del equipo">${equipo ? escaparHTML(`${equipo.tipo} ${equipo.marca} ${equipo.modelo}`.trim()) : '—'}</td>
            <td data-label="Dependencia">${escaparHTML(equipo?.dependencia || p.dependencia || '—')}</td>
            <td data-label="Responsable">${escaparHTML(equipo?.responsable || 'Sin asignar')}</td>
            <td data-label="Técnico responsable">${escaparHTML(p.tecnico || 'Sin asignar')}</td>
            <td data-label="Frecuencia">${escaparHTML(p.frecuencia)}</td>
            <td data-label="Último">${escaparHTML(p.ultimo||'—')}</td>
            <td data-label="Próximo">${escaparHTML(p.proximo)}</td>
            <td data-label="Días restantes" class="${claseDias}">${d===null||isNaN(d)?'—':d<0?`${d} días`:`${d} días`}</td>
            <td data-label="Estado">${etiquetaEstado(d<0 && p.estado==='Programado'?'Vencido':p.estado)}</td>
            <td data-label="Firma">
                <select aria-label="Firma del plan ${escaparHTML(p.id)}" data-firma="${escaparHTML(p.firma || 'No')}" onchange="guardarFirmaPreventivo(${argumentoSeguroHTML(p.id)}, this.value, this)">
                    <option value="Sí" ${(p.firma || 'No') === 'Sí' ? 'selected' : ''}>Sí firmó</option>
                    <option value="No" ${(p.firma || 'No') === 'No' ? 'selected' : ''}>No firmó</option>
                </select>
            </td>
            <td data-label="Acciones">
                <label class="checkbox-inline"><input type="checkbox" ${p.estado==='Realizado'?'checked':''} onchange="cambiarEstadoPreventivo(${argumentoSeguroHTML(p.id)}, this.checked, this)" aria-label="Marcar plan ${escaparHTML(p.id)} como realizado"> Realizado</label>
                <button class="btn-text" onclick="editarPreventivo(${argumentoSeguroHTML(p.id)})" title="Editar plan">Editar</button>
                ${primerPlanDelGrupo?`<button class="btn-text btn-danger" onclick="eliminarPreventivo(${argumentoSeguroHTML(p.id)})" title="Eliminar todo el grupo de planes">Eliminar todo el plan</button>`:''}
                ${!p.grupo?`<button class="btn-text btn-danger" onclick="eliminarPreventivo(${argumentoSeguroHTML(p.id)})" title="Eliminar plan">Eliminar plan</button>`:''}
            </td>
        </tr>`;
    }).join('');
    actualizarBotonEliminarPreventivos();
}
function actualizarBotonEliminarPreventivos() {
    const boton = document.getElementById('btn-eliminar-preventivos-seleccionados');
    if (!boton) return;
    boton.textContent = `Eliminar seleccionados (${preventivosSeleccionados.size})`;
    boton.disabled = preventivosSeleccionados.size === 0;
}
function cambiarSeleccionPreventivo(id, seleccionado) {
    if (seleccionado) preventivosSeleccionados.add(id);
    else preventivosSeleccionados.delete(id);
    actualizarBotonEliminarPreventivos();
}
function limpiarSeleccionPreventivos() {
    preventivosSeleccionados.clear();
    cargarPreventivos();
}
function seleccionarTodosPreventivos() {
    DB.preventivos.forEach(plan => preventivosSeleccionados.add(plan.id));
    cargarPreventivos();
}
async function eliminarPreventivosSeleccionados() {
    const codigos = [...preventivosSeleccionados].filter(id => DB.preventivos.some(plan => plan.id === id));
    if (!codigos.length) return alert('Selecciona al menos un plan para eliminar.');
    if (!confirm(`Eliminar los ${codigos.length} planes seleccionados? Esta accion no se puede deshacer.`)) return;
    try {
        const response = await fetch('backend/api.php?action=preventivos', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ codigos })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) return alert(result.error || 'No se pudieron eliminar los planes.');
    } catch {
        return alert('No se pudo conectar con el servidor.');
    }
    codigos.forEach(id => preventivosSeleccionados.delete(id));
    DB.preventivos = DB.preventivos.filter(plan => !codigos.includes(plan.id));
    guardarDB(); cargarPreventivos(); cargarDashboard();
}
async function abrirFormPreventivo() {
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Nuevo Plan de Mantenimiento Preventivo</h2><form onsubmit="guardarPreventivo(event)">
        <label>Equipo o impresora</label><select id="preventivo-equipo-seleccionado" name="equipo" required onchange="actualizarDependenciaEquipoSeleccionado(this.value, 'preventivo-dependencia-equipo')">
            <option value="__TODOS__">Todos los equipos e impresoras</option>
            ${DB.inventario.map(e=>`<option value="${escaparHTML(e.id)}">${escaparHTML(e.id)} — ${escaparHTML(e.tipo)} — ${escaparHTML(e.marca)} ${escaparHTML(e.modelo)}</option>`).join('')}
        </select>
        <p id="preventivo-alcance-ayuda">Seleccione un equipo o todos los equipos.</p>
        <p>Dependencia: <strong id="preventivo-dependencia-equipo">${escaparHTML(DB.inventario[0]?.dependencia || 'Seleccione un equipo')}</strong></p>
        <label>Frecuencia</label><select id="preventivo-frecuencia" name="frecuencia" required onchange="actualizarProximaFechaPreventivo()">
            <option>Mensual</option><option selected>Trimestral</option><option>Semestral</option><option>Anual</option>
        </select>
        <label>Fecha Último Mantenimiento</label><input id="preventivo-ultimo" type="date" name="ultimo" value="${hoy()}" required onchange="actualizarProximaFechaPreventivo()">
        <label>Próximo mantenimiento (fecha proyectada)</label><input id="preventivo-proximo" type="date" name="proximo" required readonly>
        <p class="form-hint">Se conservará el técnico activo del inventario; los activos sin técnico quedarán como «Sin asignar».</p>
        <label>Actividades Estándar</label><textarea name="actividades" required rows="3">Limpieza interna y externa, actualización SO y antivirus, revisión de disco y RAM</textarea>
        <button type="submit" class="btn-primario">Crear Plan</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
    actualizarDependenciaEquipoSeleccionado(document.getElementById('preventivo-equipo-seleccionado')?.value || '', 'preventivo-dependencia-equipo');
    actualizarProximaFechaPreventivo();
}
function actualizarProximaFechaPreventivo() {
    const fechaUltimo = document.getElementById('preventivo-ultimo')?.value;
    const frecuencia = document.getElementById('preventivo-frecuencia')?.value || 'Trimestral';
    const campoProximo = document.getElementById('preventivo-proximo');
    if (campoProximo) campoProximo.value = fechaUltimo ? sumarMeses(fechaUltimo, mesesPorFrecuencia(frecuencia)) : '';
}
async function guardarPreventivo(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const equipoSeleccionado = f.get('equipo');
    const equipos = equipoSeleccionado === '__TODOS__'
        ? DB.inventario
        : [getEquipo(equipoSeleccionado)].filter(Boolean);
    if (!equipos.length) return alert('No hay equipos en el inventario para crear el plan.');

    let tecnicosActivos;
    try {
        tecnicosActivos = await cargarTecnicosDesdeBackend();
    } catch (error) {
        return alert(error.message || 'No se pudieron validar los técnicos asignados en el inventario.');
    }
    if (tecnicosActivos === null) return;
    const nombresTecnicosActivos = new Set((tecnicosActivos || []).map(tecnico => tecnico.nombre));
    const equiposConTecnicoInactivo = equipos.filter(equipo => {
        const tecnico = String(equipo.tecnicoResponsable || '').trim();
        return tecnico && !nombresTecnicosActivos.has(tecnico);
    });
    if (equiposConTecnicoInactivo.length) {
        const codigos = equiposConTecnicoInactivo.map(equipo => equipo.id).join(', ');
        return alert(`Actualiza el técnico responsable en el inventario; no está activo para: ${codigos}.`);
    }

    const siguienteNumero = DB.preventivos.reduce((mayor, plan) => {
        const numero = Number(String(plan.id).match(/^PR-(\d+)$/)?.[1] || 0);
        return Math.max(mayor, numero);
    }, 0) + 1;
    const grupoCodigo = equipoSeleccionado === '__TODOS__' ? `PG-${crypto.randomUUID()}` : '';
    const datosComunes = {
        frecuencia: f.get('frecuencia'),
        ultimo: f.get('ultimo') || '',
        proximo: f.get('proximo'),
        actividades: f.get('actividades')
    };
    const nuevosPlanes = equipos.map((equipo, indice) => {
        return {
            id: `PR-${String(siguienteNumero + indice).padStart(3, '0')}`,
            equipo: equipo.id,
            dependencia: equipo.dependencia || '',
            grupo: grupoCodigo,
            tecnico: String(equipo.tecnicoResponsable || '').trim() || null,
            ...datosComunes,
            estado: 'Programado',
            firma: 'No',
            observaciones: ''
        };
    });

    try {
        const response = await fetch('backend/api.php?action=preventivos', {
            method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken }, credentials: 'same-origin',
            body: JSON.stringify({
                planes: nuevosPlanes.map(plan => ({ codigo: plan.id, equipo_codigo: plan.equipo, dependencia: plan.dependencia, tecnico: plan.tecnico })),
                grupo_codigo: grupoCodigo || null,
                frecuencia: datosComunes.frecuencia,
                ultimo_mantenimiento: datosComunes.ultimo,
                proximo_mantenimiento: datosComunes.proximo,
                actividades: datosComunes.actividades
            })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) return alert(result.error || 'No se pudo guardar el plan.');
    } catch (error) {
        return alert('No se pudo conectar con el servidor.');
    }
    DB.preventivos.unshift(...nuevosPlanes);
    guardarDB(); cerrarModal(); cargarPreventivos(); cargarDashboard();
}
async function editarPreventivo(id) {
    const plan = DB.preventivos.find(item => item.id === id);
    if (!plan) return;
    let tecnicosActivos;
    try { tecnicosActivos = await cargarTecnicosDesdeBackend(); }
    catch (error) { return alert(error.message || 'No se pudieron cargar los técnicos habilitados.'); }
    if (tecnicosActivos === null) return;
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Editar Plan ${escaparHTML(plan.id)}</h2><form onsubmit="guardarEdicionPreventivo(event, ${argumentoSeguroHTML(plan.id)})">
        <label>Equipo o impresora</label><select id="preventivo-equipo-seleccionado" name="equipo" required onchange="actualizarDependenciaEquipoSeleccionado(this.value, 'preventivo-dependencia-equipo')">
            ${DB.inventario.map(e=>`<option value="${escaparHTML(e.id)}" ${e.id===plan.equipo?'selected':''}>${escaparHTML(e.id)} — ${escaparHTML(e.tipo)} — ${escaparHTML(e.marca)} ${escaparHTML(e.modelo)}</option>`).join('')}
        </select>
        <p>Dependencia: <strong id="preventivo-dependencia-equipo">${escaparHTML(plan.dependencia || '')}</strong></p>
        <label>Frecuencia</label><select name="frecuencia" required>${['Mensual','Trimestral','Semestral','Anual'].map(f=>`<option ${plan.frecuencia===f?'selected':''}>${f}</option>`).join('')}</select>
        <label>Fecha último mantenimiento</label><input type="date" name="ultimo" value="${escaparHTML(plan.ultimo || '')}">
        <label>Próximo mantenimiento</label><input type="date" name="proximo" value="${escaparHTML(plan.proximo)}" required>
        <label>Técnico responsable</label><select name="tecnico">
            <option value="" ${plan.tecnico ? '' : 'selected'}>Sin asignar</option>
            ${tecnicosActivos.map(t=>`<option value="${escaparHTML(t.nombre)}" ${t.nombre===plan.tecnico?'selected':''}>${escaparHTML(t.nombre)}</option>`).join('')}
        </select>
        <label>Actividades estándar</label><textarea name="actividades" required rows="3">${escaparHTML(plan.actividades || '')}</textarea>
        <button type="submit" class="btn-primario">Guardar cambios</button></form>`;
    document.getElementById('modal').classList.add('active');
}
async function guardarEdicionPreventivo(e, id) {
    e.preventDefault();
    const f = new FormData(e.target);
    const equipo = getEquipo(f.get('equipo'));
    const plan = DB.preventivos.find(item => item.id === id);
    const actualizado = { codigo: id, equipo_codigo: f.get('equipo'), dependencia: equipo?.dependencia || '',
        frecuencia: f.get('frecuencia'), ultimo_mantenimiento: f.get('ultimo') || '', proximo_mantenimiento: f.get('proximo'),
        tecnico: f.get('tecnico'), actividades: f.get('actividades'), operacion: 'editar' };
    try {
        const response = await fetch('backend/api.php?action=preventivos', { method: 'PUT', headers: {'Content-Type':'application/json','X-CSRF-Token':csrfToken}, credentials:'same-origin', body:JSON.stringify(actualizado) });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) return alert(result.error || 'No se pudo actualizar el plan.');
    } catch { return alert('No se pudo conectar con el servidor.'); }
    Object.assign(plan, { equipo:actualizado.equipo_codigo, dependencia:actualizado.dependencia, frecuencia:actualizado.frecuencia,
        ultimo:actualizado.ultimo_mantenimiento, proximo:actualizado.proximo_mantenimiento, tecnico:actualizado.tecnico, actividades:actualizado.actividades });
    guardarDB(); cerrarModal(); cargarPreventivos(); cargarDashboard();
}
async function eliminarPreventivo(id) {
    const plan = DB.preventivos.find(item => item.id === id);
    if (!plan) return;
    const grupo = plan.grupo || '';
    const cantidad = grupo ? DB.preventivos.filter(item => item.grupo === grupo).length : 1;
    const mensaje = grupo
        ? `Eliminar los ${cantidad} planes de este grupo? Esta accion no se puede deshacer.`
        : `Eliminar el plan preventivo ${id}? Esta accion no se puede deshacer.`;
    if (!confirm(mensaje)) return;
    try {
        const response = await fetch('backend/api.php?action=preventivos', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify(grupo ? { grupo_codigo: grupo } : { codigo: id })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) return alert(result.error || 'No se pudo eliminar el plan.');
    } catch {
        return alert('No se pudo conectar con el servidor.');
    }
    const eliminados = grupo ? DB.preventivos.filter(item => item.grupo === grupo).map(item => item.id) : [id];
    eliminados.forEach(codigo => preventivosSeleccionados.delete(codigo));
    DB.preventivos = grupo
        ? DB.preventivos.filter(item => item.grupo !== grupo)
        : DB.preventivos.filter(item => item.id !== id);
    guardarDB(); cargarPreventivos(); cargarDashboard();
}
async function guardarFirmaPreventivo(id, firma, selector) {
    const firmaAnterior = selector.dataset.firma || 'No';
    selector.disabled = true;
    try {
        const response = await fetch('backend/api.php?action=preventivos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ codigo: id, firma })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            selector.value = firmaAnterior;
            alert(result.error || 'No se pudo guardar la firma.');
            return;
        }
        const plan = DB.preventivos.find(item => item.id === id);
        if (plan) plan.firma = firma;
        selector.dataset.firma = firma;
        guardarDB();
    } catch (error) {
        selector.value = firmaAnterior;
        alert('No se pudo conectar con el servidor para guardar la firma.');
    } finally {
        selector.disabled = false;
    }
}
async function cambiarEstadoPreventivo(id, realizado, checkbox) {
    const plan = DB.preventivos.find(item => item.id === id);
    if (!plan) return;
    if (!realizado && !confirm(`Reabrir el plan ${id}?`)) {
        checkbox.checked = true;
        return;
    }
    const anterior = { estado: plan.estado, ultimo: plan.ultimo, proximo: plan.proximo };
    plan.estado = realizado ? 'Realizado' : 'Programado';
    if (realizado) {
        plan.ultimo = hoy();
        plan.proximo = sumarMeses(plan.ultimo, mesesPorFrecuencia(plan.frecuencia));
    }
    checkbox.disabled = true;
    try {
        const response = await fetch('backend/api.php?action=preventivos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ codigo: id, estado: plan.estado, ultimo_mantenimiento: plan.ultimo, proximo_mantenimiento: plan.proximo })
        });
        if (manejarSesionNoAutenticada(response)) throw new Error('La sesion no esta activa.');
        const result = await response.json();
        if (!response.ok || !result.ok) throw new Error(result.error || 'No se pudo actualizar el preventivo.');
        guardarDB(); cargarPreventivos(); cargarDashboard();
    } catch (error) {
        Object.assign(plan, anterior);
        checkbox.checked = anterior.estado === 'Realizado';
        alert(error.message || 'No se pudo conectar con el servidor.');
    } finally {
        checkbox.disabled = false;
    }
}
async function cargarCatalogos() {
    try {
        const response = await fetch('backend/api.php?action=tecnicos', { credentials: 'same-origin' });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok || !Array.isArray(result.data)) {
            throw new Error(result.error || 'No se pudo actualizar el catálogo de técnicos.');
        }
        DB.tecnicos = result.data;
    } catch (error) {
        alert(error.message || 'No se pudo actualizar el catálogo de técnicos.');
    }
    document.getElementById('tabla-dependencias').innerHTML = DB.dependencias.map(d => `
        <tr><td data-label="Dependencia">${escaparHTML(d.nombre)}</td><td data-label="Responsable">${escaparHTML(d.responsable)}</td><td data-label="Correo">${escaparHTML(d.correo)}</td><td data-label="Teléfono">${escaparHTML(d.telefono)}</td><td data-label="Acciones">—</td></tr>`).join('');
    document.getElementById('tabla-tecnicos').innerHTML = DB.tecnicos.map(t => `
        <tr><td data-label="Técnico">${escaparHTML(t.nombre)}</td><td data-label="Cargo">${escaparHTML(t.cargo)}</td><td data-label="Correo">${escaparHTML(t.correo)}</td><td data-label="Activo">${Number(t.activo) === 1?'✅':'❌'}</td>
        <td data-label="Acciones">
            <button class="btn-icon" type="button" onclick="cambiarEstadoTecnico(${Number(t.id)}, ${Number(t.activo) !== 1})" title="${Number(t.activo) === 1?'Deshabilitar':'Habilitar'} técnico">${Number(t.activo) === 1?'⛔':'✅'}</button>
            <button class="btn-icon" type="button" onclick="eliminarTecnico(${Number(t.id)})" title="Eliminar técnico">🗑️</button>
        </td></tr>`).join('');
    document.getElementById('tabla-repuestos').innerHTML = DB.repuestos.map(r => `
        <tr><td data-label="Repuesto">${escaparHTML(r.nombre)}</td><td data-label="Unidad">${escaparHTML(r.unidad)}</td><td data-label="Costo unitario">$${Number(r.costo).toLocaleString()}</td><td data-label="Existencia">${Number(r.existencia)}</td><td data-label="Acciones">—</td></tr>`).join('');
}

async function cambiarEstadoTecnico(id, activo) {
    try {
        const response = await fetch('backend/api.php?action=tecnicos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ id, activo })
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            alert(result.error || 'No se pudo actualizar el estado del técnico.');
            return;
        }
        const index = DB.tecnicos.findIndex(tecnico => Number(tecnico.id) === Number(id));
        if (index !== -1) DB.tecnicos[index] = result.data;
        guardarDB();
        await cargarCatalogos();
    } catch (error) {
        alert('No se pudo conectar con el servidor para actualizar el técnico.');
    }
}

async function eliminarTecnico(id) {
    const tecnico = DB.tecnicos.find(item => Number(item.id) === Number(id));
    if (!tecnico || !confirm(`¿Eliminar al técnico ${tecnico.nombre} del catálogo? Esta acción no se puede deshacer.`)) return;
    try {
        const response = await fetch('backend/api.php?action=tecnicos', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({ id })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) {
            alert(result.error || 'No se pudo eliminar el técnico.');
            return;
        }
        DB.tecnicos = DB.tecnicos.filter(item => Number(item.id) !== Number(id));
        guardarDB();
        await cargarCatalogos();
    } catch (error) {
        alert('No se pudo conectar con el servidor para eliminar el técnico.');
    }
}

function cargarReportes() {
    const total = DB.inventario.length;
    const operativos = DB.inventario.filter(e => e.estado === 'Operativo').length;
    const noOperativos = DB.inventario.filter(e => ['En reparación','En espera de repuesto','Obsoleto'].includes(e.estado)).length;
    const pendientes = DB.ordenes.filter(o => o.estado !== 'Cerrado').length;
    const porVencer = DB.preventivos.filter(p => {
        const d = diasEntre(p.proximo);
        return p.estado === 'Programado' && d !== null && d >= 0 && d <= 15;
    }).length;
    const disponibilidad = total ? Math.round((operativos / total) * 100) : 0;

    document.getElementById('report-disponibilidad').textContent = `${disponibilidad}%`;
    document.getElementById('report-vencer').textContent = String(porVencer);
    document.getElementById('report-operativos').textContent = String(operativos);
    document.getElementById('report-no-operativos').textContent = String(noOperativos);

    document.getElementById('report-list').innerHTML = `
        <div class="report-item"><span>Equipos registrados</span><strong>${total}</strong></div>
        <div class="report-item"><span>Órdenes abiertas</span><strong>${pendientes}</strong></div>
        <div class="report-item"><span>Preventivos próximos</span><strong>${porVencer}</strong></div>
        <div class="report-item"><span>Inventario crítico</span><strong>${noOperativos}</strong></div>
    `;
}

function imprimirReporte() {
    const reporte = document.getElementById('reportes');
    if (!reporte) return;
    document.body.classList.add('printing-report');
    window.print();
    setTimeout(() => document.body.classList.remove('printing-report'), 500);
}
function abrirFormDependencia() {
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Nueva Dependencia</h2>
        <form onsubmit="guardarDependencia(event)">
            <label>Nombre de la dependencia</label>
            <input type="text" name="nombre" required placeholder="Ej: Contraloría">
            <label>Responsable</label>
            <input type="text" name="responsable" required placeholder="Ej: Ana Gómez">
            <label>Correo institucional</label>
            <input type="email" name="correo" required placeholder="correo@arjona-bolivar.gov.co">
            <label>Teléfono</label>
            <input type="text" name="telefono" required placeholder="(605) 123 4567">
            <button type="submit" class="btn-primario">Guardar dependencia</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

function guardarDependencia(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const nombre = String(f.get('nombre') || '').trim();
    if (!nombre) return;
    if (DB.dependencias.some(d => d.nombre.toLowerCase() === nombre.toLowerCase())) {
        alert('La dependencia ya existe.');
        return;
    }
    DB.dependencias.push({
        nombre,
        responsable: String(f.get('responsable') || '').trim(),
        correo: String(f.get('correo') || '').trim(),
        telefono: String(f.get('telefono') || '').trim()
    });
    guardarDB(); cerrarModal(); cargarCatalogos();
}

function abrirFormTecnico() {
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Nuevo Técnico</h2>
        <form onsubmit="guardarTecnico(event)">
            <label>Nombre completo</label>
            <input type="text" name="nombre" required placeholder="Ej: Laura Pérez">
            <label>Cargo</label>
            <input type="text" name="cargo" required placeholder="Ej: Técnico de soporte">
            <label>Correo</label>
            <input type="email" name="correo" required placeholder="tecnico@arjona-bolivar.gov.co">
            <label>Teléfono</label>
            <input type="text" name="telefono" required placeholder="310 000 0000">
            <label>Estado</label>
            <select name="activo">
                <option value="true" selected>Activo</option>
                <option value="false">Inactivo</option>
            </select>
            <button type="submit" class="btn-primario">Guardar técnico</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

async function guardarTecnico(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const nombre = String(f.get('nombre') || '').trim();
    if (!nombre) return;
    try {
        const response = await fetch('backend/api.php?action=tecnicos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken },
            credentials: 'same-origin',
            body: JSON.stringify({
                nombre,
                cargo: String(f.get('cargo') || '').trim(),
                correo: String(f.get('correo') || '').trim(),
                telefono: String(f.get('telefono') || '').trim(),
                activo: f.get('activo') === 'true'
            })
        });
        if (manejarSesionNoAutenticada(response)) return;
        const result = await response.json();
        if (!response.ok || !result.ok) {
            alert(result.error || 'No se pudo guardar el técnico.');
            return;
        }
        DB.tecnicos = [result.data, ...DB.tecnicos.filter(tecnico => tecnico.id !== result.data.id)];
        guardarDB();
        cerrarModal();
        await cargarCatalogos();
    } catch (error) {
        alert('No se pudo conectar con el servidor para guardar el técnico.');
    }
}

function abrirFormRepuesto() {
    document.getElementById('modal-cuerpo').innerHTML = `
        <h2>Nuevo Repuesto</h2>
        <form onsubmit="guardarRepuesto(event)">
            <label>Nombre del repuesto</label>
            <input type="text" name="nombre" required placeholder="Ej: Disco SSD 240 GB">
            <label>Descripción</label>
            <textarea name="descripcion" rows="2" required placeholder="Detalle técnico del insumo"></textarea>
            <label>Unidad</label>
            <select name="unidad" required>
                <option value="Unidad">Unidad</option>
                <option value="Caja">Caja</option>
                <option value="Kit">Kit</option>
                <option value="Paquete">Paquete</option>
            </select>
            <label>Costo unitario</label>
            <input type="number" name="costo" min="0" step="1000" required placeholder="120000">
            <label>Proveedor</label>
            <input type="text" name="proveedor" required placeholder="Nombre del proveedor">
            <label>Existencia inicial</label>
            <input type="number" name="existencia" min="0" step="1" required value="0">
            <button type="submit" class="btn-primario">Guardar repuesto</button>
        </form>`;
    document.getElementById('modal').classList.add('active');
}

function guardarRepuesto(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const nombre = String(f.get('nombre') || '').trim();
    const costo = Number(f.get('costo')) || 0;
    const existencia = Number(f.get('existencia')) || 0;
    if (!nombre) return;
    if (DB.repuestos.some(r => r.nombre.toLowerCase() === nombre.toLowerCase())) {
        alert('El repuesto ya existe.');
        return;
    }
    DB.repuestos.push({
        id: `REP-${String(DB.repuestos.length + 1).padStart(3, '0')}`,
        nombre,
        descripcion: String(f.get('descripcion') || '').trim(),
        unidad: String(f.get('unidad') || 'Unidad'),
        costo,
        proveedor: String(f.get('proveedor') || '').trim(),
        existencia
    });
    guardarDB(); cerrarModal(); cargarCatalogos();
}

// ======================================================
// MODAL
// ======================================================
function cerrarModal() {
    const modal = document.getElementById('modal');
    if (modal) modal.classList.remove('active');
}
document.getElementById('modal')?.addEventListener('click', e => {
    if(e.target === document.getElementById('modal')) cerrarModal();
});

// ======================================================
// INICIO — Carga automática al abrir
// ======================================================
function actualizarEtiquetasTablasResponsive(root = document) {
    root.querySelectorAll('table').forEach(tabla => {
        const encabezados = [...tabla.querySelectorAll('thead th')]
            .map(encabezado => encabezado.textContent.replace(/\s+/g, ' ').trim());
        if (!encabezados.length) return;
        tabla.querySelectorAll('tbody tr').forEach(fila => {
            [...fila.cells].forEach((celda, indice) => {
                if (celda.tagName === 'TD' && encabezados[indice] && celda.dataset.label !== encabezados[indice]) {
                    celda.dataset.label = encabezados[indice];
                }
            });
        });
    });
}

actualizarEtiquetasTablasResponsive();
const observadorTablasResponsive = new MutationObserver(() => actualizarEtiquetasTablasResponsive());
observadorTablasResponsive.observe(document.body, { childList: true, subtree: true });

aplicarTema();
cargarDB();
const usuarioGuardado = JSON.parse(localStorage.getItem('MantTI_User') || 'null');
if (usuarioGuardado) {
    mostrarApp().catch(error => {
        localStorage.removeItem('MantTI_User');
        cambiarUsuario();
        if (error.code !== 'SESSION_EXPIRED') {
            alert(error.message || 'No se pudo validar la conexión con la aplicación. Comprueba tu conexión e inicia sesión nuevamente.');
        }
    });
} else {
    document.getElementById('login-screen')?.classList.remove('hidden');
    document.getElementById('app-shell')?.classList.add('hidden');
}
console.log('✅ ManténTI Arjona cargado — Datos guardados automáticamente');
