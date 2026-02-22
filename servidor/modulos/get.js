// ============================================
// GET - Obtención de datos
// ============================================

import {
    userNameDisplay,
    userEmailDisplay,
    userInfoSection,
    formulario,
    areaMensajes,
    messagesContainer,
    emptyState,
    updateMessageCount,
    showEmptyState,
    hideEmptyState
} from './dom.js';

import { getInitials } from './utils.js';

// Estado global
let currentUser = null;
let totalMessages = 0;

export function getCurrentUser() {
    return currentUser;
}

export function setCurrentUser(user) {
    currentUser = user;
}

export function getTotalMessages() {
    return totalMessages;
}

export function setTotalMessages(count) {
    totalMessages = count;
}

export function incrementTotalMessages() {
    totalMessages++;
    return totalMessages;
}

export function resetTotalMessages() {
    totalMessages = 0;
    return totalMessages;
}

/**
 * Crea elemento de mensaje (versión para GET - sin incrementar contador global)
 */
function createMessageElementFromGet(tituloForm, descripcionForm, estadoForm) {
    const messageCard = document.createElement('div');
    messageCard.classList.add('message-card');

    const now = new Date();
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    const timestamp = now.toLocaleDateString('es-ES', options);

    messageCard.innerHTML = `
        <div class="message-card__header">
            <div class="message-card__user">
                <div class="message-card__avatar">${getInitials(currentUser.name)}</div>
                <span class="message-card__username">${tituloForm}</span>
            </div>
            <span class="message-card__timestamp">${timestamp}</span>
        </div>
        <div class="message-card__content">
            <p><strong>Descripción:</strong> ${descripcionForm}</p>
            <p><strong>Estado:</strong> ${estadoForm}</p>
        </div>
        <div class="message-card__actions">
            <button class="btn-edit">Editar</button>
            <button class="btn-delete">Eliminar</button>
        </div>
    `;

    messagesContainer.insertBefore(messageCard, messagesContainer.firstChild);
}

/**
 * Valida un usuario consultando la API
 */
export async function validateUser() {
    const id = document.getElementById('documento').value.trim();

    if (!id || isNaN(id)) {
        alert("Debe ingresar un ID válido (solo números).");
        document.getElementById('documento').value = "";
        document.getElementById('documento').focus();
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/users/${id}`);

        if (!response.ok) {
            throw new Error("Usuario no encontrado");
        }

        const user = await response.json();
        currentUser = user;

        userNameDisplay.textContent = user.name;
        userEmailDisplay.textContent = user.email;

        userInfoSection.classList.remove('hidden');
        formulario.classList.remove('hidden');
        areaMensajes.classList.remove('hidden');

        await loadUserTasks(user.id);

        alert(`Hola ${user.name}.`);
        console.log(currentUser);

        document.getElementById('documento').value = "";
    } catch (error) {
        currentUser = null;
        userInfoSection.classList.add('hidden');
        formulario.classList.add('hidden');
        areaMensajes.classList.add('hidden');

        alert("Usuario no encontrado.");
        document.getElementById('documento').value = "";
        document.getElementById('documento').focus();
    }
}

/**
 * Carga las tareas de un usuario
 */
export async function loadUserTasks(userId) {
    try {
        const response = await fetch(`http://localhost:3000/tasks?userId=${userId}`);

        if (!response.ok) throw new Error("Error cargando tareas");

        const tasks = await response.json();

        // Limpiar contenedor
        messagesContainer.innerHTML = '';

        // Restaurar estado vacío si no hay tareas
        if (tasks.length === 0) {
            messagesContainer.innerHTML = `
                <div class="messages-empty" id="emptyState">
                    <svg class="messages-empty__icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                    <p class="messages-empty__text">Aún no hay mensajes</p>
                    <p class="messages-empty__subtext">Completa el formulario para agregar tu primer mensaje</p>
                </div>
            `;
            resetTotalMessages();
            updateMessageCount(0);
            return;
        }

        // Renderizar tareas
        tasks.forEach(task => {
            createMessageElementFromGet(task.title, task.description, task.status);
        });

        // Actualizar contador
        totalMessages = tasks.length;
        updateMessageCount(totalMessages);

    } catch (error) {
        console.error("Error cargando tareas:", error);
    }
}