// ============================================
// SCRIPT PRINCIPAL - Inicialización de la aplicación
// ============================================

import {
    validateBtn,
    taskForm,
    taskTitleInput,
    taskDescriptionInput,
    taskStatusInput,
    taskTitleError,
    taskDescriptionError,
    taskStatusError,
    clearError
} from './modulos/index.js';

import { validateUser } from './modulos/index.js';
import { handleTaskSubmit } from './modulos/index.js';

// ============================================
// REGISTRO DE EVENTOS
// ============================================

validateBtn.addEventListener("click", validateUser);

taskForm.addEventListener("submit", handleTaskSubmit);

// Limpiar errores al escribir
taskTitleInput.addEventListener('input', () => clearError(taskTitleError));
taskDescriptionInput.addEventListener('input', () => clearError(taskDescriptionError));
taskStatusInput.addEventListener('change', () => clearError(taskStatusError));

// ============================================
// INICIALIZACIÓN
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('✅ DOM completamente cargado');
    console.log('📝 Aplicación de registro de mensajes iniciada');
});