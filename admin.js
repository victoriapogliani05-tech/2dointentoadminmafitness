// ============================================================
// supabase-config.js — Supabase client initialization
// ============================================================

const SUPABASE_URL = 'https://xblsoprouwrdjfdjixia.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhibHNvcHJvdXdyZGpmZGppeGlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxOTA0MTcsImV4cCI6MjA4ODc2NjQxN30.4ZHfVUe8a-HcLB8JS1ZNB1ys-DeasMB34wT8WiDHTtg';

// Admin password (change this to your desired password)
const ADMIN_PASSWORD = 'mafitness2026';

// Initialize Supabase client with error protection
let supabaseClient = null;
window.supabaseApp = null; // We'll export it so other scripts can use it
try {
    if (window.supabase && window.supabase.createClient) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        window.supabaseApp = supabaseClient;
        console.log('Supabase client initialized successfully:', !!supabaseClient);
    } else {
        console.error('Supabase JS library not loaded. Check your internet connection.');
    }
} catch (err) {
    console.error('Error initializing Supabase client:', err.message);
}
// ============================================================
// data.js — Shared data layer for M.A. Fitness Gym Management
// Uses Supabase to persist data in the cloud.
// ============================================================

// ── Plan Definitions ──────────────────────────────────────────
const PLANS = {
    estandar: {
        id: 'estandar',
        name: 'Estándar',
        options: [
            { days: 2, fee: 32000, label: '2 días — $32.000' },
            { days: 3, fee: 36000, label: '3 días — $36.000' },
            { days: 4, fee: 40000, label: '4 días — $40.000' },
            { days: 5, fee: 45000, label: '5 días — $45.000' },
            { days: 'libre', fee: 48000, label: 'Pase Libre — $48.000' },
        ]
    },
    personalizado: {
        id: 'personalizado',
        name: 'Personalizado',
        options: [] // Fee set by admin
    },
    online: {
        id: 'online',
        name: 'Online',
        options: [] // Fee set by admin
    }
};

// ── Routines Library ──────────────────────────────────────────
const ROUTINES_LIBRARY = [
    {
        id: 'r1',
        name: 'Hipertrofia Tren Superior',
        level: 'Intermedio',
        days: 'Lunes / Miércoles / Viernes',
        exercises: [
            { name: 'Press de banca plano', sets: 4, reps: '10-12' },
            { name: 'Remo con barra', sets: 4, reps: '10-12' },
            { name: 'Press militar', sets: 3, reps: '10' },
            { name: 'Curl de bíceps', sets: 3, reps: '12' },
            { name: 'Tríceps en polea', sets: 3, reps: '12' },
            { name: 'Elevaciones laterales', sets: 3, reps: '15' },
        ]
    },
    {
        id: 'r2',
        name: 'Hipertrofia Tren Inferior',
        level: 'Intermedio',
        days: 'Martes / Jueves / Sábado',
        exercises: [
            { name: 'Sentadilla con barra', sets: 4, reps: '8-10' },
            { name: 'Prensa de piernas', sets: 4, reps: '12' },
            { name: 'Peso muerto rumano', sets: 3, reps: '10' },
            { name: 'Extensión de cuádriceps', sets: 3, reps: '12' },
            { name: 'Curl femoral', sets: 3, reps: '12' },
            { name: 'Elevación de gemelos', sets: 4, reps: '15' },
        ]
    },
    {
        id: 'r3',
        name: 'Full Body Principiante',
        level: 'Principiante',
        days: 'Lunes / Miércoles / Viernes',
        exercises: [
            { name: 'Sentadilla goblet', sets: 3, reps: '12' },
            { name: 'Press de pecho con mancuernas', sets: 3, reps: '12' },
            { name: 'Remo con mancuerna', sets: 3, reps: '12' },
            { name: 'Zancadas', sets: 3, reps: '10 c/lado' },
            { name: 'Plancha abdominal', sets: 3, reps: '30s' },
            { name: 'Elongación general', sets: 1, reps: '10 min' },
        ]
    },
    {
        id: 'r4',
        name: 'Quema de Grasa HIIT',
        level: 'Avanzado',
        days: 'Martes / Jueves / Sábado',
        exercises: [
            { name: 'Burpees', sets: 4, reps: '15' },
            { name: 'Mountain climbers', sets: 4, reps: '20' },
            { name: 'Kettlebell swings', sets: 4, reps: '15' },
            { name: 'Box jumps', sets: 3, reps: '12' },
            { name: 'Battle ropes', sets: 3, reps: '30s' },
            { name: 'Sprint en cinta', sets: 5, reps: '30s / 30s descanso' },
        ]
    },
    {
        id: 'r5',
        name: 'Funcional General',
        level: 'Intermedio',
        days: 'Lunes a Viernes',
        exercises: [
            { name: 'TRX rows', sets: 3, reps: '12' },
            { name: 'Thrusters', sets: 3, reps: '10' },
            { name: 'Planchas dinámicas', sets: 3, reps: '12' },
            { name: 'Salto al cajón', sets: 3, reps: '10' },
            { name: 'Wall balls', sets: 3, reps: '15' },
            { name: 'Farmer walk', sets: 3, reps: '30m' },
        ]
    },
    {
        id: 'r6',
        name: 'Fuerza Máxima',
        level: 'Avanzado',
        days: 'Lunes / Miércoles / Viernes',
        exercises: [
            { name: 'Sentadilla trasera', sets: 5, reps: '5' },
            { name: 'Press de banca', sets: 5, reps: '5' },
            { name: 'Peso muerto convencional', sets: 5, reps: '3' },
            { name: 'Press militar estricto', sets: 4, reps: '5' },
            { name: 'Dominadas lastradas', sets: 4, reps: '5' },
            { name: 'Remo pendlay', sets: 4, reps: '5' },
        ]
    },
];

// ── Field Mapping: JS camelCase ↔ DB snake_case ───────────────
function memberToDb(member) {
    const dbRow = {};
    if (member.name !== undefined) dbRow.name = member.name;
    if (member.dni !== undefined) dbRow.dni = member.dni;
    if (member.phone !== undefined) dbRow.phone = member.phone;
    if (member.plan !== undefined) dbRow.plan = member.plan;
    if (member.daysPerWeek !== undefined) dbRow.days_per_week = member.daysPerWeek;
    if (member.fee !== undefined) dbRow.fee = member.fee;
    if (member.paidMonth !== undefined) dbRow.paid_month = member.paidMonth;
    if (member.routine !== undefined) dbRow.routine = member.routine;
    if (member.registeredAt !== undefined) dbRow.registered_at = member.registeredAt;
    if (member.pathologies !== undefined) dbRow.pathologies = member.pathologies;
    return dbRow;
}

function dbToMember(row) {
    return {
        id: row.id,
        name: row.name,
        dni: row.dni,
        phone: row.phone,
        plan: row.plan,
        daysPerWeek: row.days_per_week,
        fee: row.fee,
        paidMonth: row.paid_month,
        routine: row.routine,
        registeredAt: row.registered_at,
        pathologies: row.pathologies,
    };
}

// ── Supabase Data Helpers (async) ─────────────────────────────
async function loadMembers() {
    const { data, error } = await window.supabaseApp
        .from('members')
        .select('*')
        .order('id', { ascending: true });

    if (error) {
        console.error('Error loading members:', error);
        return [];
    }
    return (data || []).map(dbToMember);
}

async function addMember(member) {
    const dbRow = memberToDb(member);
    const { data, error } = await window.supabaseApp
        .from('members')
        .insert([dbRow])
        .select()
        .single();

    if (error) {
        console.error('Error adding member:', error);
        return null;
    }
    return dbToMember(data);
}

async function updateMember(updatedMember) {
    const dbRow = memberToDb(updatedMember);
    const { error } = await window.supabaseApp
        .from('members')
        .update(dbRow)
        .eq('id', updatedMember.id);

    if (error) {
        console.error('Error updating member:', error);
    }
}

async function deleteMember(memberId) {
    const { error } = await window.supabaseApp
        .from('members')
        .delete()
        .eq('id', memberId);

    if (error) {
        console.error('Error deleting member:', error);
    }
}

async function getMemberByDni(dni) {
    const { data, error } = await window.supabaseApp
        .from('members')
        .select('*')
        .eq('dni', dni)
        .maybeSingle();

    if (error) {
        console.error('Error finding member:', error);
        return null;
    }
    return data ? dbToMember(data) : null;
}

function getRoutineById(id) {
    return ROUTINES_LIBRARY.find(r => r.id === id) || null;
}

async function resetDatabase() {
    const { error } = await window.supabaseApp
        .from('members')
        .delete()
        .neq('id', 0); // Delete all rows

    if (error) {
        console.error('Error resetting database:', error);
    }
}

async function togglePayment(memberId) {
    const members = await loadMembers();
    const member = members.find(m => m.id === memberId);
    if (!member) return;
    const month = getCurrentMonth();
    member.paidMonth = (member.paidMonth === month) ? null : month;
    await updateMember(member);
}

// ── Formatting Helpers ────────────────────────────────────────
function formatDate(dateString) {
    if (!dateString) return '—';
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(dateString + 'T12:00:00').toLocaleDateString('es-AR', options);
}

function formatCurrency(amount) {
    if (amount === null || amount === undefined || amount === 0) return 'Pendiente';
    return '$' + amount.toLocaleString('es-AR');
}

// ── Payment / Month Helpers ───────────────────────────────────
function getCurrentMonth() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

function isPaidThisMonth(member) {
    return member.paidMonth === getCurrentMonth();
}

function getDueDateDisplay() {
    // Dues always on the 10th of the current month
    const now = new Date();
    const dueDay = 10;
    let dueMonth = now.getMonth();
    let dueYear = now.getFullYear();
    // If we're past the 10th, show next month's due date
    if (now.getDate() > 10) {
        dueMonth += 1;
        if (dueMonth > 11) { dueMonth = 0; dueYear += 1; }
    }
    const dueDate = new Date(dueYear, dueMonth, dueDay);
    return formatDate(dueDate.toISOString().split('T')[0]);
}

function getInitials(name) {
    if (!name) return '?';
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function getPlanDisplayName(member) {
    const plan = PLANS[member.plan];
    if (!plan) return member.plan;
    let label = plan.name;
    if (member.plan === 'estandar' && member.daysPerWeek) {
        label += member.daysPerWeek === 'libre' ? ' (Pase Libre)' : ` (${member.daysPerWeek} días)`;
    }
    return label;
}

function getFeeDisplay(member) {
    if (member.plan === 'personalizado' || member.plan === 'online') {
        if (!member.fee || member.fee === 0) {
            return 'A confirmar por la profe';
        }
    }
    return formatCurrency(member.fee);
}
// ============================================================
// admin.js — Admin panel logic for M.A. Fitness (Supabase)
// ============================================================

const ROWS_PER_PAGE = 15;
const ROUTINE_ROWS = 10;
const ROUTINE_DAYS = 6;
const ROUTINE_FIELDS = ['Ejercicio', 'Series', 'Rep', 'Peso'];
let currentPage = 1;
let filteredMembers = [];

function initAdminApp() {
    console.log('[admin.js] Initializing admin app...');
    try {
        initAdminAuth();
        console.log('[admin.js] Auth initialized correctly.');
    } catch (err) {
        console.error('[admin.js] Error during initialization:', err);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdminApp);
} else {
    initAdminApp();
}

// ── Admin Authentication ──────────────────────────────────────
function initAdminAuth() {
    const overlay = document.getElementById('admin-login-overlay');
    const app = document.getElementById('admin-app');
    const passwordInput = document.getElementById('admin-password');
    const loginBtn = document.getElementById('btn-admin-login');
    const errorEl = document.getElementById('admin-login-error');

    // Check if already authenticated in this session
    if (sessionStorage.getItem('mafitness_admin_auth') === 'true') {
        overlay.style.display = 'none';
        app.style.display = '';
        initApp();
        return;
    }

    function attemptLogin() {
        const pw = passwordInput.value.trim();
        if (pw === ADMIN_PASSWORD) {
            sessionStorage.setItem('mafitness_admin_auth', 'true');
            overlay.style.display = 'none';
            app.style.display = '';
            initApp();
        } else {
            errorEl.textContent = 'Contraseña incorrecta.';
            errorEl.classList.add('shake');
            setTimeout(() => errorEl.classList.remove('shake'), 500);
            passwordInput.value = '';
            passwordInput.focus();
        }
    }

    loginBtn.addEventListener('click', attemptLogin);
    passwordInput.addEventListener('keypress', e => {
        if (e.key === 'Enter') attemptLogin();
    });
    passwordInput.focus();
}

function initApp() {
    initNav();
    refreshAll();
    bindEvents();
}

// ── Navigation ────────────────────────────────────────────────
function initNav() {
    const btns = document.querySelectorAll('.nav-btn[data-target]');
    const views = document.querySelectorAll('.view-section');
    const titles = {
        dashboard: { t: 'Dashboard', s: 'Resumen general del gimnasio.' },
        members: { t: 'Gestión de Socios', s: 'Administra socios, cuotas y rutinas.' },
        routines: { t: 'Biblioteca de Rutinas', s: 'Rutinas predefinidas disponibles para asignar.' },
    };

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            views.forEach(v => v.classList.remove('active'));
            btn.classList.add('active');
            const target = btn.dataset.target;
            document.getElementById(target).classList.add('active');
            document.getElementById('page-title').textContent = titles[target].t;
            document.getElementById('page-subtitle').textContent = titles[target].s;
        });
    });
}

// ── Refresh Everything ────────────────────────────────────────
async function refreshAll() {
    const members = await loadMembers();
    renderDashboard(members);
    await applyFiltersAndRender();
    renderRoutinesLibrary();
}

// ── Dashboard ─────────────────────────────────────────────────
function renderDashboard(members) {
    const total = members.length;
    const paid = members.filter(m => isPaidThisMonth(m)).length;
    const unpaid = total - paid;

    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-active').textContent = paid;
    document.getElementById('stat-overdue').textContent = unpaid;

    const recent = [...members].sort((a, b) => {
        const dateA = a.registeredAt ? new Date(a.registeredAt) : new Date(0);
        const dateB = b.registeredAt ? new Date(b.registeredAt) : new Date(0);
        return dateB - dateA;
    }).slice(0, 6);

    const recentList = document.getElementById('dash-recent');
    const emptyMsg = document.getElementById('dash-empty');

    if (recent.length === 0) {
        recentList.innerHTML = '';
        emptyMsg.style.display = 'block';
    } else {
        emptyMsg.style.display = 'none';
        recentList.innerHTML = recent.map(m => {
            const pd = isPaidThisMonth(m);
            return `
            <li class="expiration-item">
                <div class="expiration-user">
                    <div class="avatar">${getInitials(m.name)}</div>
                    <div class="user-details">
                        <h4>${m.name}</h4>
                        <p>${getPlanDisplayName(m)} · ${getFeeDisplay(m)}</p>
                    </div>
                </div>
                <span class="badge ${pd ? 'success' : 'danger'}">${pd ? 'Pagado' : 'No pagado'}</span>
            </li>`;
        }).join('');
    }

    const planCounts = {};
    members.forEach(m => {
        const planLabel = getPlanDisplayName(m);
        planCounts[planLabel] = (planCounts[planLabel] || 0) + 1;
    });

    const dashPlans = document.getElementById('dash-plans');
    if (Object.keys(planCounts).length === 0) {
        dashPlans.innerHTML = '<p class="text-muted" style="text-align:center;padding:20px;">Sin datos.</p>';
    } else {
        dashPlans.innerHTML = Object.entries(planCounts).map(([name, count]) => {
            const pct = total > 0 ? Math.round(count / total * 100) : 0;
            return `
            <div class="plan-bar-item">
                <div class="plan-bar-label"><span>${name}</span><span>${count} (${pct}%)</span></div>
                <div class="plan-bar-bg"><div class="plan-bar-fill" style="width:${pct}%"></div></div>
            </div>`;
        }).join('');
    }
}

// ── Members Table ─────────────────────────────────────────────
async function applyFiltersAndRender() {
    const members = await loadMembers();
    const search = document.getElementById('search-member').value.toLowerCase().trim();
    const planFilter = document.getElementById('filter-plan').value;
    const statusFilter = document.getElementById('filter-status').value;

    filteredMembers = members.filter(m => {
        const matchSearch = !search || m.name.toLowerCase().includes(search) || m.dni.includes(search);
        const matchPlan = !planFilter || m.plan === planFilter;
        let matchStatus = true;
        if (statusFilter === 'paid') matchStatus = isPaidThisMonth(m);
        else if (statusFilter === 'unpaid') matchStatus = !isPaidThisMonth(m);
        return matchSearch && matchPlan && matchStatus;
    });

    currentPage = 1;
    renderMembersPage();
}

function hasRoutineData(member) {
    if (!member.routine || !Array.isArray(member.routine)) return false;
    return member.routine.some(row =>
        row.some(day => day.ejercicio || day.series || day.rep || day.peso)
    );
}

function renderMembersPage() {
    const start = (currentPage - 1) * ROWS_PER_PAGE;
    const pageMembers = filteredMembers.slice(start, start + ROWS_PER_PAGE);
    const tbody = document.getElementById('members-tbody');
    const emptyMsg = document.getElementById('members-empty');
    const tableContainer = document.querySelector('.table-container');

    if (filteredMembers.length === 0) {
        tbody.innerHTML = '';
        if (tableContainer) tableContainer.style.display = 'none';
        emptyMsg.style.display = 'block';
        document.getElementById('pagination').innerHTML = '';
        return;
    }

    if (tableContainer) tableContainer.style.display = 'block';
    emptyMsg.style.display = 'none';

    tbody.innerHTML = pageMembers.map(m => {
        const pd = isPaidThisMonth(m);
        const hasRt = hasRoutineData(m);
        return `
        <tr>
            <td>
                <div class="table-user">
                    <div class="avatar sm">${getInitials(m.name)}</div>
                    <span>${m.name}</span>
                </div>
            </td>
            <td class="mono">${m.dni}</td>
            <td class="mono">${m.phone || '—'}</td>
            <td>${getPlanDisplayName(m)}</td>
            <td>${getFeeDisplay(m)}</td>
            <td>
                <button class="pay-toggle ${pd ? 'paid' : 'unpaid'}" onclick="handleTogglePayment(${m.id})">
                    <i class="fas ${pd ? 'fa-check-circle' : 'fa-times-circle'}"></i>
                    ${pd ? 'Pagado' : 'No pagado'}
                </button>
            </td>
            <td>${hasRt ? '<span class="routine-tag"><i class="fas fa-check"></i> Asignada</span>' : '<span class="text-muted">—</span>'}</td>
            <td>
                <div style="display:flex;gap:4px;">
                    <button class="icon-btn edit" title="Editar datos" onclick="openEditModal(${m.id})"><i class="fas fa-edit"></i></button>
                    <button class="icon-btn routine-btn" title="Editar rutina" onclick="openRoutineEditor(${m.id})"><i class="fas fa-dumbbell"></i></button>
                    <button class="icon-btn delete" title="Eliminar" onclick="confirmDelete(${m.id}, '${m.name.replace(/'/g, "\\'")}')""><i class="fas fa-trash"></i></button>
                </div>
            </td>
        </tr>`;
    }).join('');

    renderPagination();
}

async function handleTogglePayment(memberId) {
    await togglePayment(memberId);
    await refreshAll();
}

async function confirmDelete(id, name) {
    if (confirm(`¿Eliminar a ${name}? Esta acción no se puede deshacer.`)) {
        await deleteMember(id);
        await refreshAll();
    }
}

function renderPagination() {
    const totalPages = Math.ceil(filteredMembers.length / ROWS_PER_PAGE);
    if (totalPages <= 1) {
        document.getElementById('pagination').innerHTML = `<span class="page-info">${filteredMembers.length} socio${filteredMembers.length !== 1 ? 's' : ''}</span>`;
        return;
    }
    let html = '';
    html += `<button class="page-btn" ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})"><i class="fas fa-chevron-left"></i></button>`;
    let startP = Math.max(1, currentPage - 3);
    let endP = Math.min(totalPages, startP + 6);
    startP = Math.max(1, endP - 6);
    for (let i = startP; i <= endP; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    }
    html += `<button class="page-btn" ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})"><i class="fas fa-chevron-right"></i></button>`;
    html += `<span class="page-info">${filteredMembers.length} socios</span>`;
    document.getElementById('pagination').innerHTML = html;
}

function goToPage(page) {
    currentPage = page;
    renderMembersPage();
}

// ── Edit Modal (data only, no routine) ────────────────────────
async function openEditModal(memberId) {
    const members = await loadMembers();
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    document.getElementById('edit-id').value = member.id;
    document.getElementById('edit-name').value = member.name;
    document.getElementById('edit-dni').value = member.dni;
    document.getElementById('edit-phone').value = member.phone || '';
    document.getElementById('edit-plan').value = member.plan;
    document.getElementById('edit-days').value = member.daysPerWeek || '2';
    document.getElementById('edit-pathology').value = member.pathologies || 'No registra patologías ni lesiones previas.';

    if (member.plan === 'estandar') {
        const opt = PLANS.estandar.options.find(o => String(o.days) === String(member.daysPerWeek));
        document.getElementById('edit-fee').value = member.fee || (opt ? opt.fee : '');
    } else {
        document.getElementById('edit-fee').value = member.fee || '';
    }

    document.getElementById('modal-title').textContent = `Editar — ${member.name}`;
    document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
}

async function saveModal() {
    const id = parseInt(document.getElementById('edit-id').value);
    const members = await loadMembers();
    const member = members.find(m => m.id === id);
    if (!member) return;

    member.name = document.getElementById('edit-name').value.trim() || member.name;
    member.phone = document.getElementById('edit-phone').value.trim();
    member.plan = document.getElementById('edit-plan').value;
    member.daysPerWeek = document.getElementById('edit-days').value;

    if (member.plan === 'estandar') {
        const opt = PLANS.estandar.options.find(o => String(o.days) === String(member.daysPerWeek));
        const customFee = parseInt(document.getElementById('edit-fee').value);
        member.fee = customFee || (opt ? opt.fee : 0);
    } else {
        member.fee = parseInt(document.getElementById('edit-fee').value) || 0;
    }

    await updateMember(member);
    closeModal();
    await refreshAll();
}

// ── Full-Screen Routine Editor ────────────────────────────────
async function openRoutineEditor(memberId) {
    const members = await loadMembers();
    const member = members.find(m => m.id === memberId);
    if (!member) return;

    document.getElementById('routine-member-id').value = member.id;
    document.getElementById('routine-member-name').textContent = member.name;

    // Build table header: 2 rows (day names + sub-columns)
    let theadHtml = '<tr class="routine-day-header">';
    for (let d = 0; d < ROUTINE_DAYS; d++) {
        theadHtml += `<th colspan="4">Día ${d + 1}</th>`;
    }
    theadHtml += '</tr><tr class="routine-sub-header">';
    for (let d = 0; d < ROUTINE_DAYS; d++) {
        ROUTINE_FIELDS.forEach(f => {
            theadHtml += `<th>${f}</th>`;
        });
    }
    theadHtml += '</tr>';
    document.getElementById('routine-edit-thead').innerHTML = theadHtml;

    // Build table body
    const routine = member.routine || [];
    let tbodyHtml = '';
    for (let r = 0; r < ROUTINE_ROWS; r++) {
        const row = routine[r] || [];
        tbodyHtml += '<tr>';
        for (let d = 0; d < ROUTINE_DAYS; d++) {
            const day = row[d] || {};
            const ej = (day.ejercicio || '').replace(/"/g, '&quot;');
            const se = (day.series || '').replace(/"/g, '&quot;');
            const re = (day.rep || '').replace(/"/g, '&quot;');
            const pe = (day.peso || '').replace(/"/g, '&quot;');
            tbodyHtml += `<td><input type="text" class="rc" data-r="${r}" data-d="${d}" data-f="ejercicio" value="${ej}" placeholder="—"></td>`;
            tbodyHtml += `<td><input type="text" class="rc rc-sm" data-r="${r}" data-d="${d}" data-f="series" value="${se}" placeholder="—"></td>`;
            tbodyHtml += `<td><input type="text" class="rc rc-sm" data-r="${r}" data-d="${d}" data-f="rep" value="${re}" placeholder="—"></td>`;
            tbodyHtml += `<td><input type="text" class="rc rc-sm" data-r="${r}" data-d="${d}" data-f="peso" value="${pe}" placeholder="—"></td>`;
        }
        tbodyHtml += '</tr>';
    }
    document.getElementById('routine-edit-tbody').innerHTML = tbodyHtml;

    document.getElementById('routine-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeRoutineEditor() {
    document.getElementById('routine-overlay').classList.remove('open');
    document.body.style.overflow = '';
}

async function saveRoutine() {
    const id = parseInt(document.getElementById('routine-member-id').value);
    const members = await loadMembers();
    const member = members.find(m => m.id === id);
    if (!member) return;

    const routine = [];
    for (let r = 0; r < ROUTINE_ROWS; r++) {
        const row = [];
        for (let d = 0; d < ROUTINE_DAYS; d++) {
            const getVal = f => {
                const el = document.querySelector(`.rc[data-r="${r}"][data-d="${d}"][data-f="${f}"]`);
                return el ? el.value.trim() : '';
            };
            row.push({
                ejercicio: getVal('ejercicio'),
                series: getVal('series'),
                rep: getVal('rep'),
                peso: getVal('peso')
            });
        }
        routine.push(row);
    }

    member.routine = routine;
    await updateMember(member);
    closeRoutineEditor();
    await refreshAll();
}

// ── Routines Library ──────────────────────────────────────────
function renderRoutinesLibrary() {
    const images = [
        'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=600&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=600&auto=format&fit=crop',
    ];

    document.getElementById('routines-grid').innerHTML = ROUTINES_LIBRARY.map((r, i) => `
        <div class="routine-card">
            <div class="routine-img" style="background-image:url('${images[i % images.length]}')">
                <span class="routine-level">${r.level}</span>
            </div>
            <div class="routine-body">
                <h3>${r.name}</h3>
                <p class="text-muted">${r.days}</p>
                <div class="routine-exercises">
                    ${r.exercises.map(e => `
                        <div class="exercise-row">
                            <span>${e.name}</span>
                            <span class="text-muted">${e.sets}×${e.reps}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ── Events ────────────────────────────────────────────────────
function bindEvents() {
    document.getElementById('search-member').addEventListener('input', () => applyFiltersAndRender());
    document.getElementById('filter-plan').addEventListener('change', () => applyFiltersAndRender());
    document.getElementById('filter-status').addEventListener('change', () => applyFiltersAndRender());

    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-cancel').addEventListener('click', closeModal);
    document.getElementById('modal-save').addEventListener('click', saveModal);
    document.getElementById('modal-overlay').addEventListener('click', e => {
        if (e.target === e.currentTarget) closeModal();
    });

    // Auto-set fee when plan changes
    document.getElementById('edit-plan').addEventListener('change', e => {
        if (e.target.value === 'estandar') {
            const daysVal = document.getElementById('edit-days').value;
            const opt = PLANS.estandar.options.find(o => String(o.days) === daysVal);
            if (opt) document.getElementById('edit-fee').value = opt.fee;
        } else {
            document.getElementById('edit-fee').value = '';
        }
    });

    // Auto-set fee when days change (for estandar)
    document.getElementById('edit-days').addEventListener('change', e => {
        if (document.getElementById('edit-plan').value === 'estandar') {
            const opt = PLANS.estandar.options.find(o => String(o.days) === e.target.value);
            if (opt) document.getElementById('edit-fee').value = opt.fee;
        }
    });

    // Routine editor
    document.getElementById('btn-save-routine').addEventListener('click', saveRoutine);
    document.getElementById('btn-close-routine').addEventListener('click', closeRoutineEditor);

    document.getElementById('btn-reset-db').addEventListener('click', async () => {
        if (confirm('¿Borrar TODOS los socios? Esta acción no se puede deshacer.')) {
            await resetDatabase();
            await refreshAll();
        }
    });

    // Admin logout
    document.getElementById('btn-admin-logout').addEventListener('click', () => {
        sessionStorage.removeItem('mafitness_admin_auth');
        document.getElementById('admin-app').style.display = 'none';
        document.getElementById('admin-login-overlay').style.display = '';
        document.getElementById('admin-password').value = '';
        document.getElementById('admin-login-error').textContent = '';
    });
    
    // Mass Update Prices Logic
    document.getElementById('btn-mass-update-prices').addEventListener('click', () => {
        // Pre-fill current prices from PLANS object
        const opts = PLANS.estandar.options;
        document.getElementById('price-2-days').value = opts.find(o => String(o.days) === '2')?.fee || 32000;
        document.getElementById('price-3-days').value = opts.find(o => String(o.days) === '3')?.fee || 36000;
        document.getElementById('price-4-days').value = opts.find(o => String(o.days) === '4')?.fee || 40000;
        document.getElementById('price-5-days').value = opts.find(o => String(o.days) === '5')?.fee || 45000;
        document.getElementById('price-libre').value = opts.find(o => String(o.days) === 'libre')?.fee || 48000;
        
        document.getElementById('prices-modal-overlay').classList.add('open');
    });

    const closePricesModal = () => document.getElementById('prices-modal-overlay').classList.remove('open');
    document.getElementById('prices-modal-close').addEventListener('click', closePricesModal);
    document.getElementById('prices-modal-cancel').addEventListener('click', closePricesModal);

    document.getElementById('prices-modal-save').addEventListener('click', async () => {
        if(!confirm('¿Estás seguro de que quieres actualizar las cuotas de TODOS los socios actuales en el plan Estándar? Esta operación actualizará la base de datos de manera masiva.')) return;
        
        const btn = document.getElementById('prices-modal-save');
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Actualizando...';
        btn.disabled = true;

        const newPrices = {
            '2': parseInt(document.getElementById('price-2-days').value) || 0,
            '3': parseInt(document.getElementById('price-3-days').value) || 0,
            '4': parseInt(document.getElementById('price-4-days').value) || 0,
            '5': parseInt(document.getElementById('price-5-days').value) || 0,
            'libre': parseInt(document.getElementById('price-libre').value) || 0
        };

        const members = await loadMembers();
        const standarMembers = members.filter(m => m.plan === 'estandar');
        
        for (const m of standarMembers) {
            const days = String(m.daysPerWeek);
            if (newPrices[days] !== undefined && m.fee !== newPrices[days]) {
                m.fee = newPrices[days];
                await updateMember(m);
            }
        }
        
        btn.innerHTML = '<i class="fas fa-check"></i> ¡Listo!';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-sync-alt"></i> Actualizar a todos';
            btn.disabled = false;
            closePricesModal();
            refreshAll();
            alert('Las cuotas de los socios actuales han sido actualizadas. NOTA IMPORTANTE: Para que los precios cambien en la web pública para los NUEVOS registros, debes modificar las cuotas en el código de los archivos public.js y admin.js.');
        }, 1500);
    });
}
