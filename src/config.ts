export const correo = 'contacto@growthbro.pe';

// Fecha de Privacidad y Condiciones. Al cambiarla, cambiar también CONDICIONES en `growthbro-app/src/config.ts`.
export const vigente = '31 de diciembre de 2026';

const whatsapp = (mensaje: string) => `https://wa.me/51944023774?text=${encodeURIComponent(mensaje)}`;

// Mientras no exista la app nueva, los estudiantes también empiezan por WhatsApp.
// shortcut: fechas fijas del primer reto, aquí y en la portada; cambiarlas al cerrar la inscripción.
const inscripcion = `quiero participar en el reto del 16 al 23 de enero.
Nombre:
Universidad, carrera y ciclo:
Área que me interesa (Operaciones, Data y BI, Finanzas o Comercial):
Equipo (completo de 3, somos 2 o voy solo):
Soy mayor de 18 años: sí / no
Me comprometo a entregar el viernes 22: sí / no`;
export const enlaceEstudiante = whatsapp(`Hola, ${inscripcion}`);
export const enlaceMiniReto = whatsapp(`Hola, hice el mini reto de la web y ${inscripcion}`);
export const enlaceEmpresa = whatsapp('Hola, quiero contarles un problema de mi empresa.');
