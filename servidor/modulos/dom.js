// ============================================
// DOM - Referencias a elementos y manipulación visual
// ============================================

// ===============================
// ÁREA DE VALIDACIÓN DE USUARIO
// ===============================
export const documentoInput = document.getElementById('documento');
export const validateBtn = document.getElementById('validateBtn');

// ===============================
// ÁREA DE USUARIO ENCONTRADO
// ===============================
export const userInfoSection = document.getElementById('userInfo');
export const userNameDisplay = document.getElementById('userNameDisplay');
export const userEmailDisplay = document.getElementById('userEmailDisplay');

// ===============================
// ÁREA DE MENSAJES PUBLICADOS
// ===============================
export const areaMensajes = document.getElementById('messages-section');
export const messagesContainer = document.getElementById('messagesContainer');
export const emptyState = document.getElementById('emptyState');
export const messageCount = document.getElementById('messageCount');

// ===============================
// FORM PRINCIPAL
// ===============================
export const formulario = document.getElementById('task-section');
export const taskForm = document.getElementById('taskForm');
export const taskTitleInput = document.getElementById('taskTitle');
export const taskDescriptionInput = document.getElementById('taskDescription');
export const taskStatusInput = document.getElementById('taskStatus');
export const taskTitleError = document.getElementById('taskTitleError');
export const taskDescriptionError = document.getElementById('taskDescriptionError');
export const taskStatusError = document.getElementById('taskStatusError');

// ===============================
// MANIPULACIÓN VISUAL
// ===============================

export function showError(errorElement, message) {
    errorElement.textContent = message;
}

export function clearError(errorElement) {
    errorElement.textContent = '';
}

// ... (todo igual excepto hideEmptyState)

export function hideEmptyState() {
    const emptyStateEl = document.getElementById('emptyState');
    if (emptyStateEl) {
        emptyStateEl.classList.add("hidden");
    }
}

export function showEmptyState() {
    const emptyStateEl = document.getElementById('emptyState');
    if (emptyStateEl) {
        emptyStateEl.classList.remove("hidden");
    }
}

export function updateMessageCount(totalMessages) {
    messageCount.textContent = `${totalMessages} mensaje${totalMessages !== 1 ? 's' : ''}`;
}