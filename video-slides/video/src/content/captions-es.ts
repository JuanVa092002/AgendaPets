/**
 * Capa de subtítulos de voz (transcripción accesible de la locución).
 * No es el texto visual de producto: ese vive en timings.ts → captionText.
 * startSec/endSec se mantienen dentro de las ventanas de timings.ts y cubren el audio.
 */
export interface CaptionEntry {
  sceneId: string;
  startSec: number;
  endSec: number;
  text: string;
  tag?: string;
}

export const CAPTIONS_ES: CaptionEntry[] = [
  {
    sceneId: '01-logo-category',
    startSec: 0.3,
    endSec: 4.5,
    text: 'AgendaPets es la plataforma de reservas para peluquerías de mascotas.',
    tag: 'Categoría Oficial',
  },
  {
    sceneId: '02-problem',
    startSec: 5.3,
    endSec: 15.1,
    text: 'En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder.',
    tag: 'El Problema Operativo',
  },
  {
    sceneId: '03-insight',
    startSec: 15.8,
    endSec: 20.5,
    text: 'El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales.',
    tag: 'Insight del Conflicto',
  },
  {
    sceneId: '04-product',
    startSec: 21.8,
    endSec: 28.4,
    text: 'AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada.',
    tag: 'La Solución',
  },
  {
    sceneId: '05-services',
    startSec: 29.3,
    endSec: 34.7,
    text: 'El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota.',
    tag: 'Servicios y Precios',
  },
  {
    sceneId: '06-availability',
    startSec: 38.3,
    endSec: 44.5,
    text: 'Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación.',
    tag: 'Mascota y Horario',
  },
  {
    sceneId: '07-booking',
    startSec: 47.3,
    endSec: 53.6,
    text: 'La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas.',
    tag: 'Confirmación y Autonomía',
  },
  {
    sceneId: '08-admin',
    startSec: 55.3,
    endSec: 60.8,
    text: 'Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados.',
    tag: 'Panel de Negocio',
  },
  {
    sceneId: '09-value',
    startSec: 64.3,
    endSec: 70.7,
    text: 'Para el cliente, menos espera. Para la peluquería, menos coordinación manual.',
    tag: 'Valor para Cada Lado',
  },
  {
    sceneId: '10-vision',
    startSec: 71.3,
    endSec: 78.9,
    text: 'AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming.',
    tag: 'Wedge y Visión',
  },
  {
    sceneId: '11-cta',
    startSec: 79.3,
    endSec: 85.0,
    text: 'AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas.',
    tag: 'Lanzamiento Oficial',
  },
];
