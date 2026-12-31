export const correo = 'contacto@growthbro.pe';

// Fecha de Privacidad y Condiciones. Al cambiarla, cambiar también CONDICIONES en `growthbro-app/src/config.ts`.
export const vigente = '31 de diciembre de 2026';

// La app valida `desde` contra esta misma lista; otro valor se pierde.
export const enlaceApp = (desde: 'inicio' | 'cabecera' | 'mini_reto' | 'cierre') => `https://app.growthbro.pe/entrar?desde=${desde}`;

export const enlaceEmpresa = `https://wa.me/51944023774?text=${encodeURIComponent('Hola, quiero contarles un problema de mi empresa.')}`;
