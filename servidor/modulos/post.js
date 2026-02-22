// ============================================
// POST - Creación de tareas y elementos DOM
// ============================================

import {
    taskTitleInput,
    taskDescriptionInput,
    taskStatusInput,
    taskForm,
    messagesContainer,
    updateMessageCount,
    taskTitleError,
    taskDescriptionError,
    taskStatusError
} from './dom.js';

import { isValidInput, getCurrentTimestamp, getInitials } from './utils.js';
import { getCurrentUser, incrementTotalMessages } from './get.js';

/**
 * Valida todos los campos del formulario
 */
export function validateForm() {
    let isValid = true;

    if (!isValidInput(taskTitleInput.value)) {
        taskTitleError.textContent = 'El título no puede estar vacío.';
        isValid = false;
    } else {
        taskTitleError.textContent = '';
    }

    if (!isValidInput(taskDescriptionInput.value)) {
        taskDescriptionError.textContent = 'La descripción no puede estar vacía.';
        isValid = false;
    } else {
        taskDescriptionError.textContent = '';
    }

    if (!isValidInput(taskStatusInput.value)) {
        taskStatusError.textContent = 'Debes seleccionar un estado.';
        isValid = false;
    } else {
        taskStatusError.textContent = '';
    }

    return isValid;
}

/**
 * Crea un nuevo elemento de mensaje en el DOM
 */
export function createMessageElement(tituloForm, descripcionForm, estadoForm) {
    const currentUser = getCurrentUser();

    // Verificar si existe el empty state y eliminarlo
    const emptyStateEl = document.getElementById('emptyState');
    if (emptyStateEl) {
        emptyStateEl.remove();
    }

    const messageCard = document.createElement('div');
    messageCard.classList.add('message-card');

    const timestamp = getCurrentTimestamp();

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

    const newTotal = incrementTotalMessages();
    updateMessageCount(newTotal);
}

/**
 * Maneja el envío del formulario de tareas
 */
export async function handleTaskSubmit(event) {
    event.preventDefault();

    const currentUser = getCurrentUser();

    if (!currentUser) {
        alert("Primero debes validar un usuario.");
        return;
    }

    if (!validateForm()) {
        return;
    }

    // CORRECCIÓN: Convertir userId a número
    const newTask = {
        userId: Number(currentUser.id),  // <-- AQUÍ ESTÁ EL CAMBIO
        title: taskTitleInput.value.trim(),
        description: taskDescriptionInput.value.trim(),
        status: taskStatusInput.value
    };

    try {
        const response = await fetch("http://localhost:3000/tasks", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newTask)
        });

        if (!response.ok) throw new Error("Error al registrar la tarea");

        const savedTask = await response.json();
        console.log("Tarea registrada:", savedTask);

        createMessageElement(savedTask.title, savedTask.description, savedTask.status);

        taskForm.reset();
        taskTitleInput.focus();
    } catch (error) {
        alert("No se pudo registrar la tarea.");
        console.error(error);
    }
}