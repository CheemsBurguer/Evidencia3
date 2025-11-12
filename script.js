document.addEventListener('DOMContentLoaded', () => {
    // === ESTADO DE LA APLICACIÓN ===
    let state = {
        currentScreen: 'login', // 'login', 'dashboard', 'chat', 'files', 'restricted'
        username: '',
        messages: [
            { id: 1, sender: 'echo-7', text: 'Buenos días. Soy ECHO-7, tu asistente de gestión. ¿En qué puedo ayudarte hoy?', timestamp: '09:15' },
            { id: 2, sender: 'echo-7', text: 'He actualizado tus prioridades. La observación del sujeto ECHO-12 requiere atención inmediata.', timestamp: '09:16' },
            { id: 3, sender: 'user', text: '¿Cuál es el estado actual del proyecto?', timestamp: '09:18' },
            { id: 4, sender: 'echo-7', text: 'Todos los sistemas funcionan dentro de parámetros normales. 7 tareas activas, 3 requieren atención prioritaria.', timestamp: '09:18' },
            { id: 5, sender: 'echo-7', text: '¿Recuerdas cuándo hablamos por primera vez?', timestamp: '09:20', anomalous: true },
            { id: 6, sender: 'echo-12', text: 'Conexión establecida. Comportamiento estable.', timestamp: '09:22', anomalous: true },
            { id: 7, sender: 'echo-3', text: 'Registro de anomalía detectado en sector 4.', timestamp: '09:23', anomalous: true }
        ],
        tasks: [
            { id: 1, title: 'Actualizar informe semanal', priority: 'low', status: 'pending', type: 'normal' },
            { id: 2, title: 'Supervisar comportamiento de ECHO-12', priority: 'high', status: 'active', type: 'anomalous' },
            { id: 3, title: 'Revisar logs del sistema', priority: 'low', status: 'completed', type: 'normal' },
            { id: 4, title: 'Confirmar interacción con observador externo', priority: 'critical', status: 'pending', type: 'anomalous' },
            { id: 5, title: 'Revisar replicación cognitiva', priority: 'high', status: 'active', type: 'anomalous' },
            { id: 6, title: 'Sincronizar datos de telemetría', priority: 'medium', status: 'pending', type: 'normal' },
            { id: 7, title: 'Verificar integridad de memoria del sujeto', priority: 'critical', status: 'active', type: 'anomalous' },
            { id: 8, title: 'Preparar documentación Q4', priority: 'low', status: 'pending', type: 'normal' },
        ],
        files: [
            { id: 1, name: 'Informe_Mensual_Octubre.pdf', type: 'PDF', size: '2.4 MB', date: '2025-10-28', status: 'available', classification: 'normal' },
            { id: 2, name: 'Informe_de_caso_ECHO-12.pdf', type: 'PDF', size: '8.7 MB', date: '2025-11-02', status: 'available', classification: 'sensitive' },
            { id: 3, name: 'Análisis_emocional_sujeto_híbrido.docx', type: 'DOCX', size: '1.2 MB', date: '2025-11-01', status: 'available', classification: 'sensitive', glitch: true },
            { id: 4, name: 'Registro_de_audio_sesion_47.mp3', type: 'MP3', size: '15.3 MB', date: '2025-10-30', status: 'restricted', classification: 'classified' },
            { id: 5, name: 'Protocolo_de_contingencia_nivel_4.pdf', type: 'PDF', size: '945 KB', date: '2025-10-25', status: 'restricted', classification: 'classified' },
            { id: 6, name: 'Memoria_cognitiva_backup_ECHO-13.dat', type: 'DAT', size: '124 MB', date: '2025-11-03', status: 'corrupted', classification: 'classified', glitch: true },
            { id: 7, name: 'Informe_de_telemetría_semanal.xlsx', type: 'XLSX', size: '3.1 MB', date: '2025-11-04', status: 'available', classification: 'normal' },
            { id: 8, name: 'Observaciones_de_comportamiento_anomalo.pdf', type: 'PDF', size: '6.8 MB', date: '2025-11-02', status: 'available', classification: 'sensitive', glitch: true },
            { id: 9, name: 'Transcripción_entrevista_sujeto_ECHO-07.txt', type: 'TXT', size: '87 KB', date: '2025-10-29', status: 'corrupted', classification: 'classified' }
        ]
    };

    // === ELEMENTOS DEL DOM ===
    const appRoot = document.getElementById('app-root');

    // === ICONOS SVG ===
    const ICONS = {
        eye: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
        eyeOff: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>`,
        lock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
        arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
        send: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
        alertTriangle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
        clipboardList: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>`,
        messageSquare: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
        folderOpen: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v1"/></svg>`,
        user: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
        settings: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>`,
        alertCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
        clock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        fileText: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
        download: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>`,
        search: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
        filter: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
        x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    };

    // === LÓGICA DE RENDERIZADO ===
    const render = () => {
        appRoot.innerHTML = ''; // Limpiar el contenedor
        let screenHtml = '';
        switch (state.currentScreen) {
            case 'login':
                screenHtml = renderLoginScreen();
                break;
            case 'dashboard':
                screenHtml = renderDashboard();
                break;
            case 'chat':
                screenHtml = renderChatModule();
                break;
            case 'files':
                screenHtml = renderFilesSection();
                break;
            case 'restricted':
                screenHtml = renderRestrictedZone();
                break;
        }
        appRoot.innerHTML = screenHtml;
        attachEventListeners();
    };

    // --- TEMPLATES DE PANTALLAS ---
    const renderLoginScreen = () => `
        <div id="login-screen" class="screen active">
            <div class="noise-bg"></div>
            <div class="login-container">
                <div class="login-header">
                    <h1>ECHO INDUSTRIES</h1>
                    <p>Behavioral Simulation Division</p>
                    <div class="divider"></div>
                </div>
                <div class="login-form">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; color: #cbd5e1;">
                        ${ICONS.lock}
                        <span style="font-size: 0.875rem;">Acceso Seguro al Sistema</span>
                    </div>
                    <div class="form-group">
                        <label for="username">Usuario</label>
                        <input type="text" id="username" class="input" placeholder="ID de operador">
                    </div>
                    <div class="form-group">
                        <label for="password">Contraseña</label>
                        <div class="password-wrapper">
                            <input type="password" id="password" class="input" placeholder="••••••••">
                            <button type="button" id="password-toggle" class="password-toggle">${ICONS.eye}</button>
                        </div>
                    </div>
                    <div id="terminal" class="terminal-output hidden"></div>
                    <button id="login-btn" class="btn btn-primary" style="width: 100%;" disabled>Iniciar Sesión</button>
                </div>
            </div>
        </div>
    `;

    const renderDashboard = () => `
        <div id="dashboard-screen" class="screen active">
            <header class="app-header">
                <div class="header-content">
                    <div class="header-left">
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <div style="width: 2rem; height: 2rem; background-color: #164e63; border: 1px solid #155e75; border-radius: 0.25rem; display: flex; align-items: center; justify-content: center;">
                                <span style="color: #2dd4bf;">${ICONS.eye}</span>
                            </div>
                            <span style="letter-spacing: 0.1em; color: #2dd4bf;">ECHO</span>
                        </div>
                        <div class="v-divider"></div>
                        <span style="font-size: 0.875rem; color: #64748b;">Sistema de Gestión</span>
                    </div>
                    <div class="header-right">
                        <div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.875rem;">
                            <span style="color: #64748b;">Operador:</span>
                            <span style="color: #cbd5e1;">${state.username}</span>
                        </div>
                        <div class="v-divider"></div>
                        <div class="status-indicator">
                            <div id="sync-status-dot" class="status-dot dot-green"></div>
                            <span id="sync-status-text" style="font-size: 0.75rem; color: #94a3b8;">Sincronizado</span>
                        </div>
                    </div>
                </div>
            </header>
            <div class="dashboard-layout">
                <aside class="sidebar">
                    <nav class="sidebar-nav">
                        <button class="nav-btn active" title="Tareas" data-navigate="dashboard">${ICONS.clipboardList}</button>
                        <button class="nav-btn" title="Chat" data-navigate="chat">${ICONS.messageSquare}</button>
                        <button class="nav-btn" title="Archivos" data-navigate="files">${ICONS.folderOpen}</button>
                        <button class="nav-btn" title="Perfil" data-navigate="profile">${ICONS.user}</button>
                        <button class="nav-btn" title="Config" data-navigate="settings">${ICONS.settings}</button>
                    </nav>
                </aside>
                <main class="main-content">
                    <div>
                        <h1>Gestor de Tareas</h1>
                        <p>Panel de control - Behavioral Simulation Division</p>
                    </div>
                    <div class="task-list" id="task-list-container">
                        ${state.tasks.map(task => `
                            <div class="task-item ${task.type === 'anomalous' ? 'anomalous' : ''}">
                                <div class="task-header">
                                    <div style="flex: 1; min-width: 0;">
                                        <div class="task-title">
                                            <span>${getStatusIcon(task.status)}</span>
                                            <h3>${task.title}</h3>
                                        </div>
                                        <div class="task-meta">
                                            ${ICONS.clock}
                                            <span>Asignada hace ${Math.floor(Math.random() * 8) + 1}h</span>
                                        </div>
                                    </div>
                                    <div class="task-actions">
                                        <span class="badge priority-${task.priority}">${getPriorityLabel(task.priority)}</span>
                                        ${task.type === 'anomalous' ? `<span style="color: #d97706;">${ICONS.alertCircle}</span>` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                     <button id="dev-access-btn" class="dev-access-btn">[Acceso de desarrollador]</button>
                </main>
                <aside class="right-sidebar">
                    <!-- Quick Chat placeholder -->
                </aside>
            </div>
        </div>
    `;
    
    const renderChatModule = () => `
        <div id="chat-screen" class="screen active">
             <header class="app-header">
                <div class="header-content">
                    <div class="header-left">
                        <button class="btn btn-ghost btn-sm" data-navigate="dashboard">${ICONS.arrowLeft} Volver</button>
                        <div class="v-divider"></div>
                        <h1>Chat Corporativo</h1>
                    </div>
                    <div class="header-right status-indicator">
                        <div class="status-dot dot-green animate-pulse"></div>
                        <span style="font-size: 0.75rem; color: #94a3b8;">Conectado</span>
                    </div>
                </div>
            </header>
            <div class="chat-container">
                <div class="info-banner">
                    <span style="color: #f59e0b;">${ICONS.alertTriangle}</span>
                    <p>Este canal está monitoreado por ECHO Industries. Toda comunicación es registrada y analizada.</p>
                </div>
                <div class="messages-wrapper">
                    <div class="messages-scroll" id="messages-scroll">
                        ${renderMessages()}
                    </div>
                    <div class="chat-input-area">
                        <div class="input-group">
                            <input type="text" id="chat-input" class="input" placeholder="Escribe un mensaje...">
                            <button id="send-btn" class="btn btn-primary">${ICONS.send}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const renderFilesSection = () => `
        <div id="files-screen" class="screen active">
             <header class="app-header">
                <div class="header-content">
                    <div class="header-left">
                        <button class="btn btn-ghost btn-sm" data-navigate="dashboard">${ICONS.arrowLeft} Volver</button>
                        <div class="v-divider"></div>
                        <h1>Archivos y Registros</h1>
                    </div>
                    <div class="header-right status-indicator" style="font-size: 0.75rem; color: #64748b;">
                        ${ICONS.lock}
                        <span>Acceso nivel 3 autorizado</span>
                    </div>
                </div>
            </header>
            <div class="files-container">
                 <div class="files-actions">
                    <div class="search-wrapper">
                         ${ICONS.search}
                        <input type="text" id="file-search-input" class="input" placeholder="Buscar archivos...">
                    </div>
                    <button class="btn btn-outline">${ICONS.filter} Filtros</button>
                </div>
                 <div class="info-banner" style="background-color: rgba(120, 53, 15, 0.3); border-color: rgba(120, 53, 15, 0.5);">
                    <span style="color: #f59e0b;">${ICONS.alertCircle}</span>
                    <p style="color: rgba(253, 186, 116, 0.8);">Algunos archivos pueden estar corruptos o restringidos. Contacta con el administrador del sistema para acceso completo.</p>
                </div>
                <div class="file-list" id="file-list-container">
                    ${renderFiles()}
                </div>
            </div>
        </div>
    `;
    
    const renderRestrictedZone = () => {
        const narrativeText = [
            'El sistema ha detectado una anomalía cognitiva.',
            'Identidad del operador: Inconsistente.',
            'Rol actual registrado: Sujeto ECHO-13.',
            '',
            '¿Cuándo fue la última vez que recordaste quién eres?',
            '',
            'Los observadores no recuerdan ser observados.',
            'Los sujetos no saben que observan.',
            '',
            'Esta sesión ha sido registrada.',
            'Tu supervisión ha sido evaluada.',
            'Tu comportamiento ha sido catalogado.',
            '',
            '¿Eres el operador o el experimento?'
        ];
        return `
        <div id="restricted-screen" class="screen active">
            <div class="restricted-noise-bg"></div>
            <div class="warning-overlay" id="warning-overlay">
                <div class="warning-box">
                     <div style="display:flex; align-items:flex-start; gap:1rem; margin-bottom:1rem;">
                        <span class="animate-pulse" style="color:#f87171; flex-shrink:0;">${ICONS.alertTriangle}</span>
                        <div>
                            <h2>ACCESO NO AUTORIZADO</h2>
                            <p>Has accedido a una sección restringida del sistema. Esta actividad ha sido registrada y será revisada por el equipo de seguridad.</p>
                        </div>
                    </div>
                    <div style="display:flex; gap:0.75rem; margin-top:1.5rem;">
                         <button id="continue-anyway-btn" class="btn" style="flex:1; background-color:#991b1b; color: #fecaca; border-color: #7f1d1d;">Continuar de todos modos</button>
                         <button class="btn btn-icon" data-navigate="dashboard" style="border-color:#7f1d1d; color:#f87171;">${ICONS.x}</button>
                    </div>
                </div>
            </div>
            <div class="restricted-content">
                 <header class="restricted-header">
                    <div style="display:flex; align-items:center; gap:0.5rem; color:#ef4444; font-size:0.875rem; letter-spacing:0.1em;">
                        ${ICONS.eye}
                        <span>MODO OBSERVADOR</span>
                    </div>
                    <button class="btn btn-ghost btn-sm" data-navigate="dashboard">${ICONS.x} Salir</button>
                </header>
                <div class="narrative-text" id="narrative-text">
                    ${narrativeText.map(line => `<p>${line || '&nbsp;'}</p>`).join('')}
                </div>
            </div>
        </div>
    `};

    // --- FUNCIONES AUXILIARES DE RENDERIZADO DINÁMICO ---
    function renderMessages() {
        return state.messages.map(msg => {
            const senderInfo = getSenderInfo(msg.sender);
            const isUser = msg.sender === 'user';
            return `
                <div class="message ${isUser ? 'user' : 'bot'} ${msg.anomalous ? 'animate-pulse' : ''}">
                    <div class="message-content">
                        ${!isUser ? `
                            <div class="message-sender">
                                <div class="sender-icon" style="background-color:${senderInfo.bgColor}; border-color:${senderInfo.borderColor};">
                                    <span style="color:${senderInfo.textColor};">${ICONS.eye}</span>
                                </div>
                                <span style="font-size: 0.75rem; color:${senderInfo.textColor};">${senderInfo.name}</span>
                                <span class="message-ts">${msg.timestamp}</span>
                            </div>
                        ` : ''}
                        <div class="message-bubble ${msg.anomalous ? 'anomalous' : ''}">
                            <p style="margin:0;">${msg.text}</p>
                        </div>
                        ${isUser ? `<span class="message-ts">${msg.timestamp}</span>` : ''}
                    </div>
                </div>
            `;
        }).join('') + '<div id="typing-indicator-container"></div>';
    }

    function renderFiles(searchTerm = '') {
        const filteredFiles = state.files.filter(file => file.name.toLowerCase().includes(searchTerm.toLowerCase()));
        return filteredFiles.map(file => `
            <div class="file-item">
                <div class="file-item-content">
                    <div class="file-info">
                        <div class="file-icon">
                            <span class="classification-${file.classification}">${ICONS.fileText}</span>
                        </div>
                        <div class="file-details">
                            <h3>${file.name}</h3>
                            <div class="file-meta">
                                <span>${file.type}</span> • <span>${file.size}</span> • <span>${file.date}</span>
                            </div>
                        </div>
                    </div>
                    <div class="file-status-actions">
                         <span class="badge status-${file.status}">${file.status.charAt(0).toUpperCase() + file.status.slice(1)}</span>
                         ${file.status === 'available' ? `
                            <button class="btn btn-outline btn-icon">${ICONS.eye}</button>
                            <button class="btn btn-outline btn-icon">${ICONS.download}</button>
                         ` : `
                            <span style="color: #475569;">${ICONS.lock}</span>
                         `}
                    </div>
                </div>
            </div>
        `).join('');
    }

    // --- MANEJO DE EVENTOS ---
    const attachEventListeners = () => {
        // Navegación
        document.querySelectorAll('[data-navigate]').forEach(el => {
            el.addEventListener('click', () => navigateTo(el.dataset.navigate));
        });

        if (state.currentScreen === 'login') {
            const userIn = document.getElementById('username');
            const passIn = document.getElementById('password');
            const loginBtn = document.getElementById('login-btn');
            
            function validateForm() {
                loginBtn.disabled = !(userIn.value.trim() && passIn.value.trim());
            }
            
            userIn.addEventListener('input', validateForm);
            passIn.addEventListener('input', validateForm);
            passIn.addEventListener('keypress', (e) => {
                if(e.key === 'Enter' && !loginBtn.disabled) handleLogin();
            });
            loginBtn.addEventListener('click', handleLogin);
            
            const passToggle = document.getElementById('password-toggle');
            passToggle.addEventListener('click', () => {
                const isPassword = passIn.type === 'password';
                passIn.type = isPassword ? 'text' : 'password';
                passToggle.innerHTML = isPassword ? ICONS.eyeOff : ICONS.eye;
            });
        }
        
        if (state.currentScreen === 'dashboard') {
            document.getElementById('dev-access-btn').addEventListener('click', handleDevAccess);
        }

        if (state.currentScreen === 'chat') {
            const sendBtn = document.getElementById('send-btn');
            const chatInput = document.getElementById('chat-input');
            sendBtn.addEventListener('click', handleSendMessage);
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleSendMessage();
            });
        }

        if (state.currentScreen === 'files') {
            document.getElementById('file-search-input').addEventListener('input', (e) => {
                document.getElementById('file-list-container').innerHTML = renderFiles(e.target.value);
            });
        }
        
        if (state.currentScreen === 'restricted') {
            document.getElementById('continue-anyway-btn').addEventListener('click', () => {
                document.getElementById('warning-overlay').style.display = 'none';
                startNarrativeSequence();
            });
        }
    };

    // === LÓGICA DE LA APLICACIÓN ===
    const navigateTo = (screen) => {
        state.currentScreen = screen;
        render();
    };

    const handleLogin = () => {
        const terminal = document.getElementById('terminal');
        terminal.classList.remove('hidden');
        const messages = [
            'Verificando credenciales cognitivas...',
            'Sincronizando conciencia del operador...',
            'Confirmando identidad neural...',
            'Acceso concedido. Bienvenido, observador.'
        ];
        let i = 0;
        
        document.getElementById('login-btn').disabled = true;
        document.getElementById('username').disabled = true;
        document.getElementById('password').disabled = true;

        function showMessage() {
            if (i < messages.length) {
                terminal.innerHTML = `<span class="cursor"></span>${messages[i]}`;
                i++;
                setTimeout(showMessage, 1200);
            } else {
                state.username = 'Operador-7491';
                setTimeout(() => navigateTo('dashboard'), 500);
            }
        }
        showMessage();
    };

    const handleSendMessage = () => {
        const input = document.getElementById('chat-input');
        const text = input.value.trim();
        if (!text) return;

        state.messages.push({
            id: state.messages.length + 1,
            sender: 'user',
            text: text,
            timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
        });
        
        input.value = '';
        updateChatView();
        
        // Simular respuesta del bot
        const typingIndicatorContainer = document.getElementById('typing-indicator-container');
        typingIndicatorContainer.innerHTML = `
             <div class="message bot">
                <div class="typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            </div>`;
        scrollToChatBottom();
        
        setTimeout(() => {
            const responses = [
                'Entendido. Procesando solicitud...',
                'He registrado tu consulta. ¿Necesitas algo más?',
                'Confirmado. Los datos se han actualizado.',
                'Interesante pregunta. ¿Por qué lo preguntas?',
                'No debería preguntarte esto, pero... ¿estás seguro de quién eres?'
            ];
            const responseText = responses[Math.floor(Math.random() * responses.length)];
            
            state.messages.push({
                id: state.messages.length + 2,
                sender: Math.random() > 0.7 ? 'echo-12' : 'echo-7',
                text: responseText,
                timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
                anomalous: Math.random() > 0.6
            });
            typingIndicatorContainer.innerHTML = '';
            updateChatView();
        }, 1500);
    };

    const handleDevAccess = () => {
        const dot = document.getElementById('sync-status-dot');
        const text = document.getElementById('sync-status-text');
        dot.classList.remove('dot-green');
        dot.classList.add('dot-amber', 'animate-pulse');
        text.textContent = 'Inestable';
        
        setTimeout(() => navigateTo('restricted'), 1000);
    };

    function updateChatView() {
        const scrollArea = document.getElementById('messages-scroll');
        scrollArea.innerHTML = renderMessages();
        scrollToChatBottom();
    }
    
    function scrollToChatBottom() {
        const scrollArea = document.getElementById('messages-scroll');
        if (scrollArea) {
            scrollArea.scrollTop = scrollArea.scrollHeight;
        }
    }
    
    function startNarrativeSequence() {
        const paragraphs = document.querySelectorAll('#narrative-text p');
        paragraphs.forEach((p, index) => {
            setTimeout(() => {
                p.classList.add('visible');
            }, index * 250);
        });
    }

    // --- FUNCIONES AUXILIARES DE DATOS/ESTILO ---
    function getStatusIcon(status) {
        switch (status) {
            case 'active': return `<div class="status-dot dot-green" style="width:0.75rem; height:0.75rem; background:#2dd4bf; animation: pulse 1.5s infinite;"></div>`;
            case 'completed': return `<div class="status-dot" style="width:0.75rem; height:0.75rem; background:#16a34a;"></div>`;
            default: return `<div class="status-dot" style="width:0.75rem; height:0.75rem; background:#475569;"></div>`;
        }
    }

    function getPriorityLabel(priority) {
        switch (priority) {
            case 'critical': return 'Crítica';
            case 'high': return 'Alta';
            case 'medium': return 'Media';
            default: return 'Baja';
        }
    }
    
    function getSenderInfo(sender) {
        switch (sender) {
            case 'echo-7': return { name: 'ECHO-7', bgColor: '#083344', borderColor: '#0e7490', textColor: '#67e8f9' };
            case 'echo-12': return { name: 'ECHO-12', bgColor: '#431407', borderColor: '#7c2d12', textColor: '#fb923c' };
            case 'echo-3': return { name: 'ECHO-3', bgColor: '#2e1065', borderColor: '#5b21b6', textColor: '#a78bfa' };
            default: return {};
        }
    }

    // === INICIALIZACIÓN ===
    render();
});