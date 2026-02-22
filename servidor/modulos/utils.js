// ============================================
// UTILIDADES - Funciones puras sin side effects
// ============================================

/**
 * Valida que un campo no esté vacío ni contenga solo espacios en blanco
 */
export function isValidInput(value) {
    return value.trim().length > 0;
}

/**
 * Valida que un campo contenga solo letras y números
 */
export function isValidAlphanumericInput(value) {
    const trimmed = value.trim();
    return trimmed.length > 0 && /^[a-zA-Z0-9]+$/.test(trimmed);
}

/**
 * Obtiene las iniciales de un nombre
 */
export function getInitials(name) {
    const trimmedName = name.trim();
    const words = trimmedName.split(/\s+/);

    if (words.length === 1) {
        return words[0].substring(0, 2).toUpperCase();
    }
    return words.map(word => word[0]).join('').toUpperCase();
}

/**
 * Obtiene la fecha y hora actual formateada
 */
export function getCurrentTimestamp() {
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return now.toLocaleDateString('es-ES', options);
}