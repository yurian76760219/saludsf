// ============================
// DATA STORE
// ============================
let currentRole = 'admin';
let currentUser = '';

let pacientes = [];

let citas = [];

let usuarios = [];

const panelPacientes = [
    {hora:'08:00',paciente:'María Elena García López',motivo:'Control hipertensión',estado:'Atendido',inicio:'08:05',fin:'08:28'},
    {hora:'08:30',paciente:'Pedro Salas Vega',motivo:'Resfrío común',estado:'Atendido',inicio:'08:32',fin:'08:48'},
    {hora:'09:00',paciente:'Luisa Mamani Cruz',motivo:'Dolor abdominal',estado:'En atención',inicio:'09:02',fin:''},
    {hora:'09:30',paciente:'Roberto Flores Díaz',motivo:'Control diabetes',estado:'En espera',inicio:'',fin:''},
    {hora:'10:00',paciente:'Carmen Ríos Salinas',motivo:'Presión alta',estado:'En espera',inicio:'',fin:''},
    {hora:'10:30',paciente:'Hugo Quispe Lima',motivo:'Tos persistente',estado:'En espera',inicio:'',fin:''},
    {hora:'11:00',paciente:'Norma Castro Vega',motivo:'Control general',estado:'No asistió',inicio:'',fin:''},
    {hora:'11:30',paciente:'Felipe Torres Arce',motivo:'Fiebre',estado:'Pendiente',inicio:'',fin:''},
];

let notificaciones = [];

let historialClinico = [];

// ============================
// LOGIN
// ============================
function selectRole(btn, role) {
    currentRole = role;

    document.querySelectorAll('.role-btn').forEach(b => {
        b.classList.remove('active');
    });

    btn.classList.add('active');

    const labels = {
        admin: 'Administrador',
        staff: 'Administrativo',
        doctor: 'Médico'
    };

    const hint = document.getElementById('hintRole');
    if (hint) hint.textContent = labels[role];
}

function doLogin() {
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value;

    if (!user || pass.length < 6) {
        showToast('Ingresa usuario y contraseña de mínimo 6 caracteres', 'error');
        return;
    }

    currentUser = user.split('@')[0];

    let pageToOpen = 'dashboard';
    let userName = 'Administrador';
    let userInitial = 'A';

    if (currentRole === 'admin') {
        pageToOpen = 'dashboard';
        userName = 'Administrador';
        userInitial = 'A';
    }

    if (currentRole === 'staff') {  
        pageToOpen = 'pacientes';
        userName = 'Administrativo';
        userInitial = 'P';
    }

    if (currentRole === 'doctor') {
        pageToOpen = 'panel';
        userName = 'Médico';
        userInitial = 'M';
    }

    document.getElementById('userName').textContent = userName;
    document.getElementById('userInitial').textContent = userInitial;

    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('appMain').classList.add('active');

    initApp();

    const navItem = document.querySelector(`[onclick*="showPage('${pageToOpen}'"]`);
    showPage(pageToOpen, navItem);

    window.scrollTo(0, 0);

    showToast('Bienvenido al sistema SaludSF - Rol: ' + userName, 'success');
}
function doLogout() {
    document.getElementById('appMain').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
}

// ============================
// NAVEGACIÓN
// ============================
async function showPage(name, navEl) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    const page = document.getElementById('page-' + name);
    if (page) page.classList.add('active');

    if (navEl) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        navEl.classList.add('active');
    }

    if (name === 'citas') {
        await populatePacientesSelect();
    }

    if (name === 'notificaciones') {
        populateNotifSelect();
    }

    if (name === 'disponibilidad') {
        await renderSchedule();
    }

    if (name === 'reportes') {
        await initReportes();
    }
}


// ============================
// INIT
// ============================
async function initApp() {
    const now = new Date();
    const today = document.getElementById('todayDate');

    if (today) {
        today.textContent = now.toLocaleDateString('es-PE', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    await cargarPacientes();
    await cargarCitas();
    await cargarNotificaciones();
    await cargarHistorialClinico();
    await cargarPanelMedico();
    await cargarUsuarios();

    renderDashChart();
    renderDashCitas();
    renderActividad();
    renderNotifList();
    renderReporteEsp();
    renderReporteChart();
    renderTablaReporte();
    initPanel();
    setFechaDefaults();
}

function setFechaDefaults() {
    const today = new Date().toISOString().split('T')[0];

    ['c_fecha', 'r_inicio', 'r_fin'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = today;
    });
}
// ============================
// HU-01 PACIENTES
// ============================

function formatearCodigoPaciente(id) {
    return "PAC-" + String(id).padStart(3, "0");
}

async function cargarPacientes() {
    try {
        pacientes = await listarPacientesDB();
        renderPacientes();
        populatePacientesSelect();
    } catch (error) {
        console.error(error);
        showToast("Error al cargar pacientes: " + error.message, "error");
    }
}

async function registrarPaciente() {
    const nombre = document.getElementById("p_nombre").value.trim();
    const apellido = document.getElementById("p_apellido").value.trim();
    const dni = document.getElementById("p_dni").value.trim();
    const tel = document.getElementById("p_tel").value.trim();
    const sexo = document.getElementById("p_sexo").value;
    const email = document.getElementById("p_email").value.trim();
    const dir = document.getElementById("p_dir").value.trim();
    const fechaNacimiento = document.getElementById("p_fecha").value;

    if (!nombre || !apellido || !dni || !tel) {
        showAlert("alertPaciente", "error", "⚠️ Completa los campos obligatorios: nombres, apellidos, DNI y teléfono.");
        return;
    }

    if (dni.length !== 8 || !/^\d+$/.test(dni)) {
        showAlert("alertPaciente", "error", "⚠️ El DNI debe tener exactamente 8 dígitos.");
        return;
    }

    const nuevoPaciente = {
        nombre: nombre + " " + apellido,
        dni: dni,
        tel: tel,
        sexo: sexo || "—",
        estado: "Activo",
        email: email,
        dir: dir,
        fecha_nac: fechaNacimiento || null
    };

    try {
        const pacienteGuardado = await crearPacienteDB(nuevoPaciente);

        await cargarPacientes();

        showAlert(
            "alertPaciente",
            "success",
            `✅ Paciente registrado con código <b>${formatearCodigoPaciente(pacienteGuardado.id)}</b>`
        );

        showToast("Paciente registrado correctamente", "success");

        ["p_nombre", "p_apellido", "p_dni", "p_tel", "p_email", "p_dir", "p_fecha"].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = "";
        });

        const sexoInput = document.getElementById("p_sexo");
        if (sexoInput) sexoInput.value = "";

    } catch (error) {
        console.error(error);
        showAlert("alertPaciente", "error", "⚠️ " + error.message);
    }
}

function renderPacientes(lista) {
    lista = lista || pacientes;

    const tbody = document.getElementById("tbodyPacientes");
    if (!tbody) return;

    if (lista.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding:18px;">
          Todavía no hay pacientes registrados.
        </td>
      </tr>
    `;
        return;
    }

    tbody.innerHTML = lista.map(p => `
    <tr>
      <td><b style="color:var(--teal)">${formatearCodigoPaciente(p.id)}</b></td>
      <td><b>${p.nombre}</b></td>
      <td>${p.dni}</td>
      <td>${p.tel || "No registrado"}</td>
      <td>${p.sexo || "—"}</td>
      <td>
        <span class="badge badge-${p.estado === "Activo" ? "success" : "muted"}">
          ${p.estado || "Activo"}
        </span>
      </td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="verHistorialModal(${p.id})">📋 Historial</button>
        <button class="btn btn-sm btn-outline" onclick="editarPaciente(${p.id})">✏️ Editar</button>
        <button class="btn btn-sm btn-danger" onclick="eliminarPaciente(${p.id})">🗑</button>
      </td>
    </tr>
  `).join("");
}

function filtrarPacientes() {
    const input = document.getElementById("buscarPaciente");
    if (!input) return;

    const q = input.value.toLowerCase();

    const filtrados = pacientes.filter(p =>
        p.nombre.toLowerCase().includes(q) || p.dni.includes(q)
    );

    renderPacientes(filtrados);
}

async function editarPaciente(id) {
    const paciente = pacientes.find(p => Number(p.id) === Number(id));

    if (!paciente) {
        showToast("No se encontró el paciente seleccionado", "error");
        return;
    }

    const nombre = prompt("Nombre completo:", paciente.nombre || "");
    if (nombre === null) return;

    const dni = prompt("DNI:", paciente.dni || "");
    if (dni === null) return;

    const tel = prompt("Teléfono:", paciente.tel || "");
    if (tel === null) return;

    const sexo = prompt("Sexo:", paciente.sexo || "");
    if (sexo === null) return;

    const estado = prompt("Estado: Activo o Inactivo", paciente.estado || "Activo");
    if (estado === null) return;

    const email = prompt("Email:", paciente.email || "");
    if (email === null) return;

    const dir = prompt("Dirección:", paciente.dir || "");
    if (dir === null) return;

    const fechaNacimiento = prompt("Fecha de nacimiento YYYY-MM-DD:", paciente.fecha_nac || "");
    if (fechaNacimiento === null) return;

    const pacienteActualizado = {
        nombre: nombre.trim(),
        dni: dni.trim(),
        tel: tel.trim(),
        sexo: sexo.trim(),
        estado: estado.trim() || "Activo",
        email: email.trim(),
        dir: dir.trim(),
        fecha_nac: fechaNacimiento.trim() || null
    };

    try {
        await actualizarPacienteDB(id, pacienteActualizado);
        await cargarPacientes();
        showToast("Paciente actualizado correctamente", "success");
    } catch (error) {
        console.error(error);
        showToast("Error al actualizar paciente: " + error.message, "error");
    }
}

async function eliminarPaciente(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este paciente?");
    if (!confirmar) return;

    try {
        await eliminarPacienteDB(id);
        await cargarPacientes();
        showToast("Paciente eliminado", "info");
    } catch (error) {
        console.error(error);
        showToast("Error al eliminar paciente: " + error.message, "error");
    }
}

async function verHistorialModal(id) {
    const p = pacientes.find(x => Number(x.id) === Number(id));
    if (!p) return;

    const codigoPaciente = formatearCodigoPaciente(p.id);
    await cargarHistorialClinico();

    const hist = historialClinico.filter(h =>
        Number(h.pacienteId) === Number(p.id)
    );
    const contenedor = document.getElementById("modalHistorialContent");

    contenedor.innerHTML = `
    <div style="margin-bottom:16px;padding:14px;background:var(--teal-light);border-radius:10px">
      <b>${p.nombre}</b> · DNI: ${p.dni} · Tel: ${p.tel || "No registrado"}
    </div>

    ${
        hist.length === 0
            ? `<div class="alert alert-error">Este paciente todavía no tiene historial clínico registrado.</div>`
            : hist.map(h => `
          <div class="card" style="margin-bottom:12px">
            <b>${h.fecha}</b> · ${h.medico}<br>
            <b>Motivo:</b> ${h.motivo}<br>
            <b>Diagnóstico:</b> ${h.diagnostico}<br>
            <b>Receta:</b> ${h.receta}
          </div>
        `).join("")
    }
  `;

    document.getElementById("modalHistorial").classList.add("open");
}

// =====================================================
// PACIENTES - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarPacientesDB() {
    const response = await fetch("/api/pacientes");

    if (!response.ok) {
        throw new Error("No se pudieron cargar los pacientes.");
    }

    return await response.json();
}

async function crearPacienteDB(paciente) {
    const response = await fetch("/api/pacientes", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(paciente)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo registrar el paciente.");
    }

    return data;
}

async function actualizarPacienteDB(id, paciente) {
    const response = await fetch("/api/pacientes/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(paciente)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo actualizar el paciente.");
    }

    return data;
}

async function eliminarPacienteDB(id) {
    const response = await fetch("/api/pacientes/" + id, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo eliminar el paciente.");
    }

    return true;
}
// ============================
// HU-02 CITAS
// ============================

function formatearCodigoCita(id) {
    return "CIT-" + String(id).padStart(3, "0");
}

async function cargarCitas() {
    try {
        citas = await listarCitasDB();
        renderCitas();
        renderDashCitas();
        renderActividad();
    } catch (error) {
        console.error(error);
        showToast("Error al cargar citas: " + error.message, "error");
    }
}

async function populatePacientesSelect() {
    const sel = document.getElementById("c_paciente");
    if (!sel) return;

    try {
        if (!pacientes || pacientes.length === 0) {
            pacientes = await listarPacientesDB();
        }

        sel.innerHTML = '<option value="">Seleccionar paciente...</option>';

        pacientes.forEach(p => {
            const option = document.createElement("option");
            option.value = p.nombre;
            option.textContent = `${p.nombre} (${p.dni})`;
            sel.appendChild(option);
        });

    } catch (error) {
        console.error(error);
        showToast("Error al cargar pacientes en citas: " + error.message, "error");
    }
}

function actualizarEspecialidad() {
    const medicoSelect = document.getElementById("c_medico");
    const especialidadInput = document.getElementById("c_esp");

    if (!medicoSelect || !especialidadInput) return;

    const medicoNombre = medicoSelect.value;

    let especialidad = "";

    if (typeof medicosRegistrados !== "undefined" && Array.isArray(medicosRegistrados)) {
        const medicoEncontrado = medicosRegistrados.find(m => m.nombre === medicoNombre);

        if (medicoEncontrado) {
            especialidad = medicoEncontrado.especialidad || "";
        }
    }

    const mapaAnterior = {
        "Dr. Carlos Ramos": "Medicina General",
        "Dra. Ana Huanca": "Pediatría",
        "Dr. Luis Quispe": "Odontología"
    };

    especialidadInput.value = especialidad || mapaAnterior[medicoNombre] || "";
}

async function registrarCita() {
    const pac = document.getElementById("c_paciente").value;
    const med = document.getElementById("c_medico").value;
    const fecha = document.getElementById("c_fecha").value;
    const hora = document.getElementById("c_hora").value;
    const esp = document.getElementById("c_esp").value;
    const motivo = document.getElementById("c_motivo").value.trim();

    if (!pac || !med || !fecha || !hora) {
        showAlert("alertCita", "error", "⚠️ Completa paciente, médico, fecha y hora.");
        return;
    }

    const existeCruce = citas.find(c =>
        c.medico === med &&
        c.fecha === fecha &&
        c.hora === hora &&
        c.estado !== "Cancelada"
    );

    if (existeCruce) {
        showAlert("alertCita", "error", "⚠️ El médico ya tiene una cita en ese horario.");
        return;
    }

    const nuevaCita = {
        paciente: pac,
        medico: med,
        fecha: fecha,
        hora: hora,
        esp: esp,
        motivo: motivo,
        estado: "Pendiente"
    };

    try {
        const citaGuardada = await crearCitaDB(nuevaCita);

        await cargarCitas();

        renderComprobante(citaGuardada);

        showAlert(
            "alertCita",
            "success",
            `✅ Cita registrada: <b>${formatearCodigoCita(citaGuardada.id)}</b>`
        );

        showToast("Cita asignada correctamente", "success");

        const motivoInput = document.getElementById("c_motivo");
        if (motivoInput) motivoInput.value = "";

    } catch (error) {
        console.error(error);
        showAlert("alertCita", "error", "⚠️ " + error.message);
    }
}

function renderCitas(lista) {
    lista = lista || citas;

    const tbody = document.getElementById("tablaCitas");
    if (!tbody) return;

    if (lista.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="7" style="text-align:center; padding:18px;">
          Todavía no hay citas registradas.
        </td>
      </tr>
    `;
        return;
    }

    const estadoClass = {
        Confirmada: "success",
        Pendiente: "warn",
        Cancelada: "danger",
        Atendida: "success",
        "No asistió": "danger"
    };

    tbody.innerHTML = lista.map(c => `
    <tr>
      <td><b style="color:var(--teal)">${formatearCodigoCita(c.id)}</b></td>
      <td>${c.paciente}</td>
      <td>${c.medico}</td>
      <td>${c.fecha} · <b>${c.hora}</b></td>
      <td>${c.esp}</td>
      <td>
        <span class="badge badge-${estadoClass[c.estado] || "muted"}">
          ${c.estado}
        </span>
      </td>
      <td>
        ${
        c.estado !== "Cancelada"
            ? `<button class="btn btn-sm btn-danger" onclick="cancelarCita(${c.id})">Cancelar</button>`
            : ""
    }

        ${
        c.estado === "Pendiente"
            ? `<button class="btn btn-sm btn-teal" onclick="confirmarCita(${c.id})">✓</button>`
            : ""
    }
      </td>
    </tr>
  `).join("");
}

async function confirmarCita(id) {
    const cita = citas.find(c => Number(c.id) === Number(id));

    if (!cita) {
        showToast("No se encontró la cita seleccionada", "error");
        return;
    }

    try {
        await actualizarCitaDB(id, {
            ...cita,
            estado: "Confirmada"
        });

        await cargarCitas();

        showToast("Cita confirmada", "success");
    } catch (error) {
        console.error(error);
        showToast("Error al confirmar cita: " + error.message, "error");
    }
}

async function cancelarCita(id) {
    const cita = citas.find(c => Number(c.id) === Number(id));

    if (!cita) {
        showToast("No se encontró la cita seleccionada", "error");
        return;
    }

    try {
        await actualizarCitaDB(id, {
            ...cita,
            estado: "Cancelada"
        });

        await cargarCitas();

        showToast("Cita cancelada — turno liberado", "info");
    } catch (error) {
        console.error(error);
        showToast("Error al cancelar cita: " + error.message, "error");
    }
}

function filtrarCitas() {
    const est = document.getElementById("filtroEstadoCita").value;

    renderCitas(est ? citas.filter(c => c.estado === est) : citas);
}

function renderComprobante(cita) {
    const vacio = document.getElementById("comprobanteVacio");
    const comprobante = document.getElementById("comprobante");
    const data = document.getElementById("comprobanteData");

    if (!vacio || !comprobante || !data) return;

    vacio.style.display = "none";
    comprobante.style.display = "block";

    data.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;font-size:12px;text-align:left">
      <div><b>ID:</b> ${formatearCodigoCita(cita.id)}</div>
      <div><b>Estado:</b> ${cita.estado}</div>
      <div><b>Paciente:</b> ${cita.paciente}</div>
      <div><b>Médico:</b> ${cita.medico}</div>
      <div><b>Fecha:</b> ${cita.fecha}</div>
      <div><b>Hora:</b> ${cita.hora}</div>
      <div style="grid-column:span 2"><b>Especialidad:</b> ${cita.esp}</div>
    </div>
  `;
}

// =====================================================
// CITAS - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarCitasDB() {
    const response = await fetch("/api/citas");

    if (!response.ok) {
        throw new Error("No se pudieron cargar las citas.");
    }

    return await response.json();
}

async function crearCitaDB(cita) {
    const response = await fetch("/api/citas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cita)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo registrar la cita.");
    }

    return data;
}

async function actualizarCitaDB(id, cita) {
    const response = await fetch("/api/citas/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(cita)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo actualizar la cita.");
    }

    return data;
}

async function eliminarCitaDB(id) {
    const response = await fetch("/api/citas/" + id, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo eliminar la cita.");
    }

    return true;
}
// ============================
// HU-03 NOTIFICACIONES
// ============================

async function cargarNotificaciones() {
    try {
        notificaciones = await listarNotificacionesDB();
        renderNotifList();

        const contador = document.getElementById('notifEnviadas');
        if (contador) contador.textContent = notificaciones.length;

    } catch (error) {
        console.error(error);
        showToast("Error al cargar notificaciones: " + error.message, "error");
    }
}

async function populateNotifSelect() {
    const sel = document.getElementById('n_paciente');
    if (!sel) return;

    try {
        if (!pacientes || pacientes.length === 0) {
            pacientes = await listarPacientesDB();
        }

        sel.innerHTML = '<option value="">Seleccionar paciente...</option>';

        pacientes.forEach(p => {
            const option = document.createElement("option");
            option.value = p.nombre;
            option.textContent = `${p.nombre} (${p.dni})`;
            sel.appendChild(option);
        });

    } catch (error) {
        console.error(error);
        showToast("Error al cargar pacientes en notificaciones: " + error.message, "error");
    }
}

async function enviarNotificacion() {
    const pac = document.getElementById('n_paciente').value;
    const tipo = document.getElementById('n_tipo').value;
    const canal = document.getElementById('n_whatsapp').checked ? 'WhatsApp' : 'SMS';

    if (!pac) {
        showToast('Selecciona un paciente', 'error');
        return;
    }

    const pacienteEncontrado = pacientes.find(p => p.nombre === pac);

    const nuevaNotificacion = {
        tipo: tipo,
        paciente: pac,
        tel: pacienteEncontrado ? pacienteEncontrado.tel : '9XXXXXXXX',
        fecha: new Date().toLocaleDateString('es-PE'),
        hora: '—',
        estado: 'Enviada',
        canal: canal,
        enviado: new Date().toLocaleTimeString('es-PE', {
            hour: '2-digit',
            minute: '2-digit'
        })
    };

    try {
        await crearNotificacionDB(nuevaNotificacion);

        await cargarNotificaciones();

        showToast(`Notificación enviada a ${pac}`, 'success');

    } catch (error) {
        console.error(error);
        showToast("Error al enviar notificación: " + error.message, "error");
    }
}

function renderNotifList() {
    const list = document.getElementById('listNotifs');
    if (!list) return;

    if (!notificaciones || notificaciones.length === 0) {
        list.innerHTML = `
            <div style="text-align:center; padding:18px; color:var(--muted);">
                Todavía no hay notificaciones enviadas.
            </div>
        `;
        return;
    }

    const estados = {
        Confirmada: '✅',
        Cancelada: '❌',
        'Sin respuesta': '⏳',
        Enviada: '📤'
    };

    const colores = {
        Confirmada: 'badge-success',
        Cancelada: 'badge-danger',
        'Sin respuesta': 'badge-warn',
        Enviada: 'badge-info'
    };

    list.innerHTML = notificaciones.map(n => `
        <div class="notif-item ${n.estado === 'Sin respuesta' ? 'unread' : ''}">
            <div class="notif-icon">${estados[n.estado] || '🔔'}</div>

            <div style="flex:1">
                <div class="notif-msg">
                    ${n.paciente} · ${n.canal}
                    <span class="badge ${colores[n.estado] || 'badge-muted'}">${n.estado}</span>
                </div>

                <div class="notif-meta">
                    ${n.tipo} · ${n.fecha} ${n.hora} · enviado: ${n.enviado}
                </div>
            </div>
        </div>
    `).join('');
}

function toggleConfig(input, tipo) {
    const estado = input.checked ? 'activado' : 'desactivado';
    showToast(`Recordatorio ${tipo} ${estado}`, 'info');
}

// =====================================================
// NOTIFICACIONES - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarNotificacionesDB() {
    const response = await fetch("/api/notificaciones");

    if (!response.ok) {
        throw new Error("No se pudieron cargar las notificaciones.");
    }

    return await response.json();
}

async function crearNotificacionDB(notificacion) {
    const response = await fetch("/api/notificaciones", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(notificacion)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo enviar la notificación.");
    }

    return data;
}

async function eliminarNotificacionDB(id) {
    const response = await fetch("/api/notificaciones/" + id, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo eliminar la notificación.");
    }

    return true;
}
// ============================
// HU-04 DISPONIBILIDAD
// ============================
async function showPage(name, navEl) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    const page = document.getElementById('page-' + name);
    if (page) page.classList.add('active');

    if (navEl) {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        navEl.classList.add('active');
    }

    if (name === 'citas') {
        await populatePacientesSelect();
    }

    if (name === 'notificaciones') {
        await populateNotifSelect();
        await cargarNotificaciones();
    }

    if (name === 'disponibilidad') {
        await renderSchedule();
    }
    if (name === 'panel') {
        await cargarPanelMedico();
        initPanel();
    }
    if (name === 'usuarios') {
        await cargarUsuarios();
    }

    if (name === 'reportes') {
        initReportes();
    }
}

let horariosMedicos = [];
let bloqueosHorarios = [];

function obtenerConfiguracionHorarios() {
    return horariosMedicos;
}

function obtenerBloqueosHorarios() {
    return bloqueosHorarios;
}

function normalizarDia(valor) {
    const mapa = {
        lunes: "Lun",
        martes: "Mar",
        miercoles: "Mié",
        miércoles: "Mié",
        jueves: "Jue",
        viernes: "Vie",
        sabado: "Sáb",
        sábado: "Sáb",
        lun: "Lun",
        mar: "Mar",
        mie: "Mié",
        mié: "Mié",
        jue: "Jue",
        vie: "Vie",
        sab: "Sáb",
        sáb: "Sáb"
    };

    return mapa[String(valor || "").toLowerCase()] || valor;
}

function obtenerDiaDeFecha(fecha) {
    const dias = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const date = new Date(fecha + "T00:00:00");
    return dias[date.getDay()];
}

function horaEnMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
}

function turnoPermiteHora(turno, hora) {
    const minutos = horaEnMinutos(hora);

    if (!turno || turno === "completo") return true;
    if (turno === "ausente") return false;
    if (turno === "manana") return minutos >= 8 * 60 && minutos < 12 * 60;
    if (turno === "tarde") return minutos >= 12 * 60 && minutos <= 17 * 60 + 30;

    return true;
}

function existeCitaEnHorario(medico, dia, hora) {
    return citas.some(cita =>
        cita.medico === medico &&
        obtenerDiaDeFecha(cita.fecha) === dia &&
        cita.hora === hora &&
        cita.estado !== "Cancelada"
    );
}

function existeBloqueoManual(medico, dia, hora) {
    return bloqueosHorarios.some(b =>
        b.medico === medico &&
        b.dia === dia &&
        b.hora === hora
    );
}

async function cargarDisponibilidadDB() {
    horariosMedicos = await listarHorariosMedicosDB();
    bloqueosHorarios = await listarBloqueosHorariosDB();

    if (!citas || citas.length === 0) {
        citas = await listarCitasDB();
    }
}

async function renderSchedule() {
    const grid = document.getElementById("scheduleGrid");
    if (!grid) return;

    try {
        await cargarDisponibilidadDB();
    } catch (error) {
        console.error(error);
        showToast("Error al cargar disponibilidad: " + error.message, "error");
    }

    const medicoSeleccionado = document.getElementById("h_medico")?.value || "";

    const dias = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
    const horas = [
        "08:00", "08:30", "09:00", "09:30",
        "10:00", "10:30", "11:00", "11:30",
        "12:00", "12:30", "13:00", "13:30",
        "14:00", "14:30", "15:00", "15:30",
        "16:00", "16:30", "17:00", "17:30"
    ];

    const configuraciones = obtenerConfiguracionHorarios();

    let html = `<div class="sg-header">Hora</div>`;

    dias.forEach(dia => {
        html += `<div class="sg-header">${dia}</div>`;
    });

    horas.forEach(hora => {
        html += `<div class="sg-time">${hora}</div>`;

        dias.forEach(dia => {
            let clase = "sg-available";
            let texto = "Disponible";
            let tipoBloqueo = "";

            const configDia = configuraciones.find(c =>
                c.medico === medicoSeleccionado &&
                c.dia === dia
            );

            const turno = configDia ? configDia.turno : "completo";

            if (!medicoSeleccionado) {
                clase = "sg-blocked";
                texto = "Seleccione médico";
                tipoBloqueo = "sin-medico";
            } else if (!turnoPermiteHora(turno, hora)) {
                clase = "sg-blocked";
                texto = "Fuera de turno";
                tipoBloqueo = "turno";
            } else if (existeCitaEnHorario(medicoSeleccionado, dia, hora)) {
                clase = "sg-booked";
                texto = "Ocupado";
                tipoBloqueo = "cita";
            } else if (existeBloqueoManual(medicoSeleccionado, dia, hora)) {
                clase = "sg-blocked";
                texto = "Bloqueado";
                tipoBloqueo = "manual";
            }

            html += `
                <div 
                    class="sg-slot ${clase}" 
                    data-bloqueo="${tipoBloqueo}"
                    onclick="clickSlot(this, '${hora}', '${dia}')">
                    ${texto}
                </div>
            `;
        });
    });

    grid.innerHTML = html;
}

async function clickSlot(el, hora, dia) {
    const medico = document.getElementById("h_medico")?.value || "";

    if (!medico) {
        showToast("Primero selecciona un médico.", "error");
        return;
    }

    const tipoBloqueo = el.dataset.bloqueo;

    if (tipoBloqueo === "cita") {
        showToast("Este horario está ocupado por una cita registrada.", "info");
        return;
    }

    if (tipoBloqueo === "turno") {
        showToast("Este horario está fuera del turno configurado.", "info");
        return;
    }

    try {
        const respuesta = await alternarBloqueoHorarioDB({
            medico: medico,
            dia: dia,
            hora: hora
        });

        showToast(respuesta.mensaje, "success");

        await renderSchedule();

    } catch (error) {
        console.error(error);
        showToast("Error al bloquear/liberar horario: " + error.message, "error");
    }
}

async function guardarHorario() {
    const med = document.getElementById("h_medico")?.value;
    const diaValor = document.getElementById("h_dia")?.value;
    const turno = document.getElementById("h_turno")?.value;

    if (!med || !diaValor || !turno) {
        showToast("Selecciona médico, día y turno.", "error");
        return;
    }

    const dia = normalizarDia(diaValor);

    const horario = {
        medico: med,
        dia: dia,
        turno: turno
    };

    try {
        await guardarHorarioMedicoDB(horario);

        const etiquetas = {
            manana: "Mañana",
            tarde: "Tarde",
            completo: "Completo",
            ausente: "Ausente"
        };

        showToast(`Horario guardado: ${med} · ${dia} · ${etiquetas[turno] || turno}`, "success");

        await renderSchedule();

    } catch (error) {
        console.error(error);
        showToast("Error al guardar horario: " + error.message, "error");
    }
}

// =====================================================
// DISPONIBILIDAD - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarHorariosMedicosDB() {
    const response = await fetch("/api/disponibilidad/horarios");

    if (!response.ok) {
        throw new Error("No se pudieron cargar los horarios médicos.");
    }

    return await response.json();
}

async function guardarHorarioMedicoDB(horario) {
    const response = await fetch("/api/disponibilidad/horarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(horario)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo guardar el horario médico.");
    }

    return data;
}

async function listarBloqueosHorariosDB() {
    const response = await fetch("/api/disponibilidad/bloqueos");

    if (!response.ok) {
        throw new Error("No se pudieron cargar los bloqueos de horarios.");
    }

    return await response.json();
}

async function alternarBloqueoHorarioDB(bloqueo) {
    const response = await fetch("/api/disponibilidad/bloqueos/alternar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(bloqueo)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo actualizar el bloqueo.");
    }

    return data;
}
// ============================
// HU-05 HISTORIAL
// ============================

async function cargarHistorialClinico() {
    try {
        historialClinico = await listarHistorialClinicoDB();
    } catch (error) {
        console.error(error);
        showToast("Error al cargar historial clínico: " + error.message, "error");
    }
}

async function buscarHistorial() {
    const q = document.getElementById('h_buscar').value.toLowerCase();
    const diagFiltro = document.getElementById('h_diag').value.toLowerCase();

    try {
        if (!pacientes || pacientes.length === 0) {
            pacientes = await listarPacientesDB();
        }

        await cargarHistorialClinico();

    } catch (error) {
        console.error(error);
        showToast("Error al buscar historial: " + error.message, "error");
        return;
    }

    const encontrados = pacientes.filter(p =>
        p.nombre.toLowerCase().includes(q) || p.dni.includes(q)
    );

    const div = document.getElementById('historialResult');
    if (!div) return;

    if (!encontrados.length) {
        div.innerHTML = '<div class="alert alert-error">No se encontraron pacientes con esa búsqueda.</div>';
        return;
    }

    div.innerHTML = encontrados.map(p => {
        let hist = historialClinico.filter(h =>
            Number(h.pacienteId) === Number(p.id)
        );

        if (diagFiltro) {
            hist = hist.filter(h =>
                h.diagnostico.toLowerCase().includes(diagFiltro) ||
                h.motivo.toLowerCase().includes(diagFiltro)
            );
        }

        return `
            <div class="card">
                <div class="card-header">
                    <span class="card-title">👤 ${p.nombre} — ${formatearCodigoPaciente(p.id)}</span>
                    <span style="font-size:12px;color:var(--muted)">
                        DNI: ${p.dni} · Tel: ${p.tel || 'No registrado'}
                    </span>
                </div>

                <div class="card-body" style="padding:0">
                    ${
            hist.length === 0
                ? '<p style="padding:16px;color:var(--muted)">Sin atenciones para este filtro</p>'
                : `
                                <table>
                                    <thead>
                                        <tr>
                                            <th>Fecha</th>
                                            <th>Médico</th>
                                            <th>Motivo</th>
                                            <th>Diagnóstico</th>
                                            <th>Receta</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        ${hist.map(h => `
                                            <tr>
                                                <td>${h.fecha}</td>
                                                <td>${h.medico}</td>
                                                <td>${h.motivo}</td>
                                                <td><b>${h.diagnostico}</b></td>
                                                <td>${h.receta || '—'}</td>
                                            </tr>
                                        `).join('')}
                                    </tbody>
                                </table>
                            `
        }
                </div>
            </div>
        `;
    }).join('');
}

// =====================================================
// HISTORIAL CLÍNICO - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarHistorialClinicoDB() {
    const response = await fetch("/api/historial");

    if (!response.ok) {
        throw new Error("No se pudo cargar el historial clínico.");
    }

    return await response.json();
}

async function crearHistorialClinicoDB(historial) {
    const response = await fetch("/api/historial", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(historial)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo registrar el historial clínico.");
    }

    return data;
}

async function actualizarHistorialClinicoDB(id, historial) {
    const response = await fetch("/api/historial/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(historial)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo actualizar el historial clínico.");
    }

    return data;
}

async function eliminarHistorialClinicoDB(id) {
    const response = await fetch("/api/historial/" + id, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo eliminar el historial clínico.");
    }

    return true;
}
// ============================
// HU-06 PANEL MÉDICO
// ============================

let citaDiagnosticoActualId = null;

async function cargarPanelMedico() {
    try {
        if (!citas || citas.length === 0) {
            citas = await listarCitasDB();
        }

        if (!pacientes || pacientes.length === 0) {
            pacientes = await listarPacientesDB();
        }

        renderPanel();

    } catch (error) {
        console.error(error);
        showToast("Error al cargar panel médico: " + error.message, "error");
    }
}

function obtenerCitasPanel() {
    return citas
        .filter(c => c.estado !== "Cancelada")
        .sort((a, b) => {
            const fa = `${a.fecha} ${a.hora}`;
            const fb = `${b.fecha} ${b.hora}`;
            return fa.localeCompare(fb);
        });
}

function renderPanel() {
    const table = document.getElementById('panelTable');
    if (!table) return;

    const lista = obtenerCitasPanel();

    const estadoClass = {
        Atendido: 'badge-success',
        Atendida: 'badge-success',
        'En atención': 'badge-info',
        'En espera': 'badge-warn',
        'No asistió': 'badge-danger',
        Pendiente: 'badge-muted',
        Confirmada: 'badge-success'
    };

    if (lista.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:18px;">
                    No hay citas activas para el panel médico.
                </td>
            </tr>
        `;

        updatePanelStats();
        return;
    }

    table.innerHTML = lista.map(c => `
        <tr>
            <td><b>${c.hora}</b></td>
            <td>${c.paciente}</td>
            <td>${c.motivo || 'Consulta médica'}</td>
            <td>
                <span class="badge ${estadoClass[c.estado] || 'badge-muted'}">
                    ${c.estado}
                </span>
            </td>
            <td>${c.estado === 'En atención' ? c.hora : '—'}</td>
            <td>${c.estado === 'Atendido' || c.estado === 'Atendida' ? new Date().toTimeString().slice(0, 5) : '—'}</td>
            <td>
                <button class="btn btn-sm btn-teal" onclick="cambiarEstadoPanel(${c.id}, 'En atención')">Iniciar</button>
                <button class="btn btn-sm btn-outline" onclick="cambiarEstadoPanel(${c.id}, 'Atendido')">Finalizar</button>
                <button class="btn btn-sm btn-danger" onclick="cambiarEstadoPanel(${c.id}, 'No asistió')">Ausente</button>
                <button class="btn btn-sm btn-outline" onclick="abrirModalDiag(${c.id})">Diagnóstico</button>
            </td>
        </tr>
    `).join('');

    updatePanelStats();
}

async function cambiarEstadoPanel(id, estado) {
    const cita = citas.find(c => Number(c.id) === Number(id));

    if (!cita) {
        showToast("No se encontró la cita seleccionada.", "error");
        return;
    }

    try {
        await actualizarCitaDB(id, {
            ...cita,
            estado: estado
        });

        await cargarCitas();
        renderPanel();

        showToast(`Estado actualizado: ${cita.paciente} → ${estado}`, 'success');

    } catch (error) {
        console.error(error);
        showToast("Error al actualizar estado: " + error.message, "error");
    }
}

function updatePanelStats() {
    const total = document.getElementById('pTotal');
    const atendidos = document.getElementById('pAtendidos');
    const espera = document.getElementById('pEspera');
    const ausentes = document.getElementById('pAusentes');

    const lista = obtenerCitasPanel();

    if (total) total.textContent = lista.length;

    if (atendidos) {
        atendidos.textContent = lista.filter(p =>
            p.estado === 'Atendido' || p.estado === 'Atendida'
        ).length;
    }

    if (espera) {
        espera.textContent = lista.filter(p =>
            p.estado === 'En espera' ||
            p.estado === 'En atención' ||
            p.estado === 'Pendiente' ||
            p.estado === 'Confirmada'
        ).length;
    }

    if (ausentes) {
        ausentes.textContent = lista.filter(p =>
            p.estado === 'No asistió'
        ).length;
    }
}

function abrirModalDiag(citaId) {
    const cita = citas.find(c => Number(c.id) === Number(citaId));

    if (!cita) {
        showToast("No se encontró la cita para registrar diagnóstico.", "error");
        return;
    }

    citaDiagnosticoActualId = citaId;

    document.getElementById('diag_paciente').value = cita.paciente;
    document.getElementById('diag_cod').value = '';
    document.getElementById('diag_desc').value = cita.motivo || '';
    document.getElementById('diag_receta').value = '';

    document.getElementById('modalDiag').classList.add('open');
}

async function guardarDiagnostico() {
    const pac = document.getElementById('diag_paciente').value;
    const diagnostico = document.getElementById('diag_cod').value || 'Sin clasificar';
    const motivo = document.getElementById('diag_desc').value || 'Atención médica';
    const receta = document.getElementById('diag_receta').value || '';

    const cita = citas.find(c => Number(c.id) === Number(citaDiagnosticoActualId));
    const pacienteEncontrado = pacientes.find(p => p.nombre === pac);

    if (!pacienteEncontrado) {
        showToast("No se encontró el paciente para guardar el historial.", "error");
        return;
    }

    const nuevoHistorial = {
        pacienteId: pacienteEncontrado.id,
        fecha: cita ? cita.fecha : new Date().toISOString().split('T')[0],
        medico: cita ? cita.medico : 'No registrado',
        motivo: motivo,
        diagnostico: diagnostico,
        receta: receta
    };

    try {
        await crearHistorialClinicoDB(nuevoHistorial);

        if (cita) {
            await actualizarCitaDB(cita.id, {
                ...cita,
                estado: 'Atendido'
            });
        }

        await cargarHistorialClinico();
        await cargarCitas();

        renderPanel();
        cerrarModal('modalDiag');

        showToast(`Diagnóstico guardado para ${pac}`, 'success');

    } catch (error) {
        console.error(error);
        showToast("Error al guardar diagnóstico: " + error.message, "error");
    }
}

let panelInterval;
let panelCountdown = 300;

function initPanel() {
    const panelTime = document.getElementById('panelTime');
    if (!panelTime) return;

    panelTime.textContent = new Date().toTimeString().slice(0, 5);

    clearInterval(panelInterval);

    panelInterval = setInterval(() => {
        panelCountdown--;

        const m = Math.floor(panelCountdown / 60);
        const s = panelCountdown % 60;

        const el = document.getElementById('countdownTimer');

        if (el) {
            el.textContent = `${m}:${String(s).padStart(2, '0')}`;
        }

        if (panelCountdown <= 0) {
            panelCountdown = 300;
            panelTime.textContent = new Date().toTimeString().slice(0, 5);
        }
    }, 1000);
}

// ============================
// USUARIOS
// ============================

async function cargarUsuarios() {
    try {
        usuarios = await listarUsuariosDB();
        renderUsuarios();
    } catch (error) {
        console.error(error);
        showToast("Error al cargar usuarios: " + error.message, "error");
    }
}

async function crearUsuario() {
    const nombre = document.getElementById('u_nombre').value.trim();
    const email = document.getElementById('u_email').value.trim();
    const rol = document.getElementById('u_rol').value;
    const pass = document.getElementById('u_pass').value;

    if (!nombre || !email || !rol || pass.length < 8) {
        showAlert('alertUsuario', 'error', '⚠️ Completa todos los campos. La contraseña debe tener mínimo 8 caracteres.');
        return;
    }

    const nuevoUsuario = {
        nombre: nombre,
        email: email,
        rol: rol,
        ultimo: 'Nunca',
        estado: 'Activo'
    };

    try {
        await crearUsuarioDB(nuevoUsuario);

        await cargarUsuarios();

        document.getElementById('u_nombre').value = '';
        document.getElementById('u_email').value = '';
        document.getElementById('u_rol').value = '';
        document.getElementById('u_pass').value = '';

        showAlert('alertUsuario', 'success', '✅ Usuario creado correctamente.');
        showToast('Usuario creado', 'success');

    } catch (error) {
        console.error(error);
        showAlert('alertUsuario', 'error', '⚠️ ' + error.message);
    }
}

function renderUsuarios() {
    const tbody = document.getElementById('tablaUsuarios');
    if (!tbody) return;

    if (!usuarios || usuarios.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:18px;">
                    Todavía no hay usuarios registrados.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = usuarios.map(u => `
        <tr>
            <td><b>${u.nombre}</b></td>
            <td>${u.email}</td>
            <td>${u.rol}</td>
            <td>${u.ultimo || 'Nunca'}</td>
            <td>
                <span class="badge badge-${u.estado === 'Activo' ? 'success' : 'muted'}">
                    ${u.estado}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-outline" onclick="toggleUsuario(${u.id})">
                    ${u.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                </button>
            </td>
        </tr>
    `).join('');
}

async function toggleUsuario(id) {
    try {
        await cambiarEstadoUsuarioDB(id);
        await cargarUsuarios();

        showToast('Estado de usuario actualizado', 'info');

    } catch (error) {
        console.error(error);
        showToast("Error al cambiar estado: " + error.message, "error");
    }
}

// =====================================================
// USUARIOS - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarUsuariosDB() {
    const response = await fetch("/api/usuarios");

    if (!response.ok) {
        throw new Error("No se pudieron cargar los usuarios.");
    }

    return await response.json();
}

async function crearUsuarioDB(usuario) {
    const response = await fetch("/api/usuarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo crear el usuario.");
    }

    return data;
}

async function actualizarUsuarioDB(id, usuario) {
    const response = await fetch("/api/usuarios/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo actualizar el usuario.");
    }

    return data;
}

async function cambiarEstadoUsuarioDB(id) {
    const response = await fetch("/api/usuarios/" + id + "/estado", {
        method: "PUT"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo cambiar el estado del usuario.");
    }

    return data;
}

async function eliminarUsuarioDB(id) {
    const response = await fetch("/api/usuarios/" + id, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo eliminar el usuario.");
    }

    return true;
}

// ============================
// DASHBOARD
// ============================
function renderDashChart() {
    const chart = document.getElementById('dashChart');
    const labels = document.getElementById('barLabels');

    if (!chart || !labels) return;

    const valores = [18, 24, 15, 30, 22, 28, 19];
    const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

    chart.innerHTML = valores.map(v => `
    <div class="bar" style="height:${v * 4}px"></div>
  `).join('');

    labels.innerHTML = dias.map(d => `
    <div class="bar-label">${d}</div>
  `).join('');
}

function renderDashCitas() {
    const contenedor = document.getElementById('dashCitas');
    if (!contenedor) return;

    const lista = citas.slice(0, 5);

    if (!lista.length) {
        contenedor.innerHTML = '<p style="padding:14px;color:var(--muted)">No hay citas registradas.</p>';
        return;
    }

    contenedor.innerHTML = lista.map(c => `
    <div style="padding:12px;border-bottom:1px solid var(--border)">
      <b>${c.hora}</b> · ${c.paciente}<br>
      <span style="font-size:12px;color:var(--muted)">
        ${c.medico} · ${c.estado}
      </span>
    </div>
  `).join('');
}

function renderActividad() {
    const contenedor = document.getElementById('actividadReciente');
    if (!contenedor) return;

    const actividad = [
        'Paciente registrado correctamente',
        'Cita médica asignada',
        'Notificación enviada al paciente',
        'Horario médico actualizado'
    ];

    contenedor.innerHTML = actividad.map(a => `
    <div class="notif-item">
      <div class="notif-icon">✅</div>
      <div>
        <div class="notif-msg">${a}</div>
        <div class="notif-meta">Hace unos minutos</div>
      </div>
    </div>
  `).join('');
}

// ============================
// REPORTES
// ============================

async function initReportes() {
    try {
        await cargarCitas();
        renderReporteEsp();
        renderReporteChart();
        renderTablaReporte();
    } catch (error) {
        console.error(error);
        showToast("Error al cargar reportes: " + error.message, "error");
    }
}

async function generarReporte() {
    try {
        await cargarCitas();

        renderReporteEsp();
        renderReporteChart();
        renderTablaReporte();

        const total = citas.length;
        const atendidas = citas.filter(c =>
            c.estado === 'Atendido' || c.estado === 'Atendida'
        ).length;

        const canceladas = citas.filter(c =>
            c.estado === 'Cancelada' || c.estado === 'No asistió'
        ).length;

        const ausentismo = total ? Math.round((canceladas / total) * 100) : 0;

        const totalCitas = document.getElementById('r_totalCitas');
        const rAtendidas = document.getElementById('r_atendidas');
        const rAusentismo = document.getElementById('r_ausentismo');
        const rEspera = document.getElementById('r_espera');

        if (totalCitas) totalCitas.textContent = total;
        if (rAtendidas) rAtendidas.textContent = atendidas;
        if (rAusentismo) rAusentismo.textContent = ausentismo + '%';
        if (rEspera) rEspera.textContent = '18 min';

        showToast('Reporte generado con datos reales', 'success');

    } catch (error) {
        console.error(error);
        showToast("Error al generar reporte: " + error.message, "error");
    }
}

function renderReporteEsp() {
    const contenedor = document.getElementById('reporteEsp');
    if (!contenedor) return;

    if (!citas || citas.length === 0) {
        contenedor.innerHTML = `
            <p style="padding:14px;color:var(--muted)">
                No hay citas registradas para reportar.
            </p>
        `;
        return;
    }

    const conteo = {};

    citas.forEach(c => {
        const especialidad = c.esp || 'Sin especialidad';
        conteo[especialidad] = (conteo[especialidad] || 0) + 1;
    });

    contenedor.innerHTML = Object.entries(conteo).map(([esp, total]) => `
        <div style="display:flex;justify-content:space-between;padding:10px;border-bottom:1px solid var(--border)">
            <span>${esp}</span>
            <b>${total}</b>
        </div>
    `).join('');
}

function renderReporteChart() {
    const chart = document.getElementById('reporteChart');
    if (!chart) return;

    const estados = {
        Pendiente: 0,
        Confirmada: 0,
        'En atención': 0,
        Atendido: 0,
        Cancelada: 0,
        'No asistió': 0
    };

    citas.forEach(c => {
        if (estados[c.estado] !== undefined) {
            estados[c.estado]++;
        }
    });

    const valores = Object.values(estados);
    const max = Math.max(...valores, 1);

    chart.innerHTML = valores.map(v => `
        <div class="bar" title="${v} citas" style="height:${Math.max((v / max) * 120, 8)}px"></div>
    `).join('');
}

function renderTablaReporte() {
    const tbody = document.getElementById('tablaReporte');
    if (!tbody) return;

    if (!citas || citas.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center; padding:18px;">
                    Todavía no hay datos para el reporte.
                </td>
            </tr>
        `;
        return;
    }

    const grupos = {};

    citas.forEach(c => {
        const fecha = c.fecha || 'Sin fecha';
        const medico = c.medico || 'Sin médico';
        const esp = c.esp || 'Sin especialidad';
        const clave = `${fecha}|${medico}|${esp}`;

        if (!grupos[clave]) {
            grupos[clave] = {
                fecha,
                medico,
                esp,
                total: 0,
                atendidas: 0,
                canceladas: 0
            };
        }

        grupos[clave].total++;

        if (c.estado === 'Atendido' || c.estado === 'Atendida') {
            grupos[clave].atendidas++;
        }

        if (c.estado === 'Cancelada' || c.estado === 'No asistió') {
            grupos[clave].canceladas++;
        }
    });

    tbody.innerHTML = Object.values(grupos).map(g => {
        const ausentismo = g.total ? Math.round((g.canceladas / g.total) * 100) : 0;

        return `
            <tr>
                <td>${g.fecha}</td>
                <td>${g.medico}</td>
                <td>${g.esp}</td>
                <td>${g.total}</td>
                <td>${g.atendidas}</td>
                <td>${ausentismo}%</td>
                <td>18 min</td>
            </tr>
        `;
    }).join('');
}

function exportarPDF() {
    showToast('Exportación PDF simulada', 'info');
}

function exportarExcel() {
    showToast('Exportación Excel simulada', 'info');
}
// ============================
// MODALES
// ============================
function cerrarModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('open');
}

// ============================
// ALERTAS
// ============================
function showAlert(containerId, type, message) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const className = type === 'success'
        ? 'alert-success'
        : type === 'error'
            ? 'alert-error'
            : 'alert-info';

    container.innerHTML = `
    <div class="alert ${className}">
      ${message}
    </div>
  `;

    setTimeout(() => {
        container.innerHTML = '';
    }, 4500);
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;

    toast.innerHTML = `
    <span>${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
    <span>${message}</span>
  `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}
// =====================================================
// HU-04 - REGISTRO Y LISTA DE MÉDICOS
// =====================================================

let medicosRegistrados = [];

document.addEventListener("DOMContentLoaded", function () {
    inicializarModuloMedicos();
});

async function inicializarModuloMedicos() {
    const formNuevoMedico = document.getElementById("formNuevoMedico");

    if (formNuevoMedico) {
        formNuevoMedico.addEventListener("submit", async function (e) {
            e.preventDefault();

            const nuevoMedico = {
                nombre: document.getElementById("medicoNombre").value.trim(),
                dni: document.getElementById("medicoDni").value.trim(),
                cmp: document.getElementById("medicoCmp").value.trim(),
                especialidad: document.getElementById("medicoEspecialidad").value,
                telefono: document.getElementById("medicoTelefono").value.trim(),
                correo: document.getElementById("medicoCorreo").value.trim(),
                consultorio: document.getElementById("medicoConsultorio").value.trim(),
                estado: document.getElementById("medicoEstado").value,
                turno_inicial: document.getElementById("medicoTurnoInicial").value
            };

            if (!nuevoMedico.nombre || !nuevoMedico.dni || !nuevoMedico.cmp || !nuevoMedico.especialidad) {
                mostrarMensajeMedico("Completa los campos obligatorios del médico", "error");
                return;
            }

            if (nuevoMedico.dni.length !== 8) {
                mostrarMensajeMedico("El DNI debe tener 8 dígitos", "error");
                return;
            }

            try {
                await crearMedicoDB(nuevoMedico);

                formNuevoMedico.reset();

                await cargarMedicosRegistrados();

                mostrarMensajeMedico("Médico registrado correctamente", "success");
            } catch (error) {
                console.error(error);
                mostrarMensajeMedico("Error al registrar médico: " + error.message, "error");
            }
        });
    }

    await cargarMedicosRegistrados();
}

async function cargarMedicosRegistrados() {
    try {
        medicosRegistrados = await listarMedicosDB();

        renderizarMedicosRegistrados();
        cargarMedicosEnSelects();
    } catch (error) {
        console.error(error);
        mostrarMensajeMedico("Error al cargar médicos: " + error.message, "error");
    }
}
function renderizarMedicosRegistrados() {
    const tbody = document.getElementById("tablaMedicosRegistrados");

    if (!tbody) return;

    if (medicosRegistrados.length === 0) {
        tbody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-medicos">
          Todavía no hay médicos registrados.
        </td>
      </tr>
    `;
        return;
    }

    tbody.innerHTML = "";

    medicosRegistrados.forEach((medico) => {
        const estadoClase = medico.estado === "Activo" ? "estado-activo" : "estado-inactivo";

        tbody.innerHTML += `
      <tr>
        <td>${limpiarHTML(medico.nombre)}</td>
        <td>${limpiarHTML(medico.dni)}</td>
        <td>${limpiarHTML(medico.cmp)}</td>
        <td>${limpiarHTML(medico.especialidad)}</td>
        <td>${medico.telefono ? limpiarHTML(medico.telefono) : "No registrado"}</td>
        <td>
          <span class="${estadoClase}">
            ${limpiarHTML(medico.estado || "Activo")}
          </span>
        </td>
        <td>
          <button class="btn-editar-medico" onclick="editarMedicoRegistrado(${medico.id})">
            Editar
          </button>

          <button class="btn-eliminar-medico" onclick="eliminarMedicoRegistrado(${medico.id})">
            Eliminar
          </button>
        </td>
      </tr>
    `;
    });
}

async function editarMedicoRegistrado(id) {
    const medico = medicosRegistrados.find((m) => Number(m.id) === Number(id));

    if (!medico) {
        mostrarMensajeMedico("No se encontró el médico seleccionado.", "error");
        return;
    }

    const nombre = prompt("Nombre del médico:", medico.nombre || "");
    if (nombre === null) return;

    const dni = prompt("DNI:", medico.dni || "");
    if (dni === null) return;

    const cmp = prompt("CMP:", medico.cmp || "");
    if (cmp === null) return;

    const especialidad = prompt("Especialidad:", medico.especialidad || "");
    if (especialidad === null) return;

    const telefono = prompt("Teléfono:", medico.telefono || "");
    if (telefono === null) return;

    const correo = prompt("Correo:", medico.correo || "");
    if (correo === null) return;

    const consultorio = prompt("Consultorio:", medico.consultorio || "");
    if (consultorio === null) return;

    const estado = prompt("Estado: Activo o Inactivo", medico.estado || "Activo");
    if (estado === null) return;

    const turnoInicial = prompt("Turno inicial:", medico.turno_inicial || "");
    if (turnoInicial === null) return;

    const medicoActualizado = {
        nombre: nombre.trim(),
        dni: dni.trim(),
        cmp: cmp.trim(),
        especialidad: especialidad.trim(),
        telefono: telefono.trim(),
        correo: correo.trim(),
        consultorio: consultorio.trim(),
        estado: estado.trim() || "Activo",
        turno_inicial: turnoInicial.trim()
    };

    try {
        await actualizarMedicoDB(id, medicoActualizado);

        await cargarMedicosRegistrados();

        mostrarMensajeMedico("Médico actualizado correctamente", "info");
    } catch (error) {
        console.error(error);
        mostrarMensajeMedico("Error al actualizar médico: " + error.message, "error");
    }
}

async function eliminarMedicoRegistrado(id) {
    const confirmar = confirm("¿Seguro que deseas eliminar este médico?");

    if (!confirmar) return;

    try {
        await eliminarMedicoDB(id);

        await cargarMedicosRegistrados();

        mostrarMensajeMedico("Médico eliminado correctamente", "info");
    } catch (error) {
        console.error(error);
        mostrarMensajeMedico("Error al eliminar médico: " + error.message, "error");
    }
}

function cargarMedicosEnSelects() {
    limpiarMedicosDinamicosEnSelects();

    medicosRegistrados.forEach((medico) => {
        if (medico.estado !== "Activo") return;

        agregarOpcionMedico("h_medico", medico.nombre, medico.nombre);
        agregarOpcionMedico("d_medico", medico.nombre, `${medico.nombre} — ${medico.especialidad}`);
        agregarOpcionMedico("c_medico", medico.nombre, medico.nombre);
        agregarOpcionMedico("panel_medico", medico.nombre, medico.nombre);
        agregarOpcionMedico("r_medico", medico.nombre, medico.nombre);
    });
}

function limpiarMedicosDinamicosEnSelects() {
    const selects = ["h_medico", "d_medico", "c_medico", "panel_medico", "r_medico"];

    selects.forEach((selectId) => {
        const select = document.getElementById(selectId);

        if (!select) return;

        select
            .querySelectorAll("option[data-medico-dinamico='true']")
            .forEach((option) => option.remove());
    });
}

function agregarOpcionMedico(selectId, value, text) {
    const select = document.getElementById(selectId);

    if (!select) return;

    const existe = Array.from(select.options).some(
        (option) => option.value === value || option.textContent === text
    );

    if (existe) return;

    const option = document.createElement("option");
    option.value = value;
    option.textContent = text;
    option.dataset.medicoDinamico = "true";

    select.appendChild(option);
}

function limpiarHTML(texto) {
    if (!texto) return "";

    return String(texto)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function mostrarMensajeMedico(mensaje, tipo = "info") {
    if (typeof showToast === "function") {
        showToast(mensaje, tipo);
    } else {
        alert(mensaje);
    }
}

// =====================================================
// MÉDICOS - API SPRING BOOT + POSTGRESQL
// =====================================================

async function listarMedicosDB() {
    const response = await fetch("/api/medicos");

    if (!response.ok) {
        throw new Error("No se pudieron cargar los médicos.");
    }

    return await response.json();
}

async function crearMedicoDB(medico) {
    const response = await fetch("/api/medicos", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(medico)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo registrar el médico.");
    }

    return data;
}

async function actualizarMedicoDB(id, medico) {
    const response = await fetch("/api/medicos/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(medico)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo actualizar el médico.");
    }

    return data;
}

async function eliminarMedicoDB(id) {
    const response = await fetch("/api/medicos/" + id, {
        method: "DELETE"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.mensaje || "No se pudo eliminar el médico.");
    }

    return true;
}