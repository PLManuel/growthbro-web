export const correo = 'contacto@growthbro.pe';

const whatsapp = (mensaje: string) => `https://wa.me/51944023774?text=${encodeURIComponent(mensaje)}`;

// Mientras no exista la app nueva, los estudiantes también empiezan por WhatsApp.
export const enlaceEstudiante = whatsapp('Hola, quiero participar en un reto.');
export const enlaceMiniReto = whatsapp('Hola, hice el mini reto de la web y quiero participar en un reto de Growthbro.');
export const enlaceEmpresa = whatsapp('Hola, quiero contarles un problema de mi empresa.');
