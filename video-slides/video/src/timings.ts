export interface SceneConfig {
  id: string;
  from: number;
  durationInFrames: number;
  title: string;
  voiceText: string;
  captionText: string;
  audioFile: string;
  audioDurationSec: number;
  screenshot?: string;
  badge?: string;
}

export const FPS = 30;
export const TOTAL_DURATION_IN_FRAMES = 2550; // 85 seconds @ 30 fps

export const SCENES: readonly SceneConfig[] = [
  {
    id: '01-logo-category',
    from: 0,
    durationInFrames: 150, // 5.0s (00:00.0 – 00:05.0)
    title: 'Logo + Categoría',
    voiceText:
      'AgendaPets es la plataforma de reservas para peluquerías de mascotas.',
    captionText:
      'AgendaPets es la plataforma de reservas para peluquerías de mascotas.',
    audioFile: 'audio/voiceover/scene01-logo-category.mp3',
    audioDurationSec: 4.23,
    screenshot: 'assets/logo.png',
  },
  {
    id: '02-problem',
    from: 150,
    durationInFrames: 315, // 10.5s (00:05.0 – 00:15.5)
    title: 'El Problema Operativo',
    voiceText:
      'En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder.',
    captionText:
      'Mensajes pendientes. Horarios inciertos. Agenda difícil de coordinar.',
    audioFile: 'audio/voiceover/scene02-problem.mp3',
    audioDurationSec: 9.82,
  },
  {
    id: '03-insight',
    from: 465,
    durationInFrames: 180, // 6.0s (00:15.5 – 00:21.5)
    title: 'Insight del Conflicto',
    voiceText:
      'El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales.',
    captionText: 'Dos necesidades. Un mismo problema de coordinación.',
    audioFile: 'audio/voiceover/scene03-insight.mp3',
    audioDurationSec: 4.65,
  },
  {
    id: '04-product',
    from: 645,
    durationInFrames: 225, // 7.5s (00:21.5 – 00:29.0)
    title: 'Presentación del Producto',
    voiceText:
      'AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada.',
    captionText: 'Preguntar → Elegir → Reservar',
    audioFile: 'audio/voiceover/scene04-product.mp3',
    audioDurationSec: 6.61,
    screenshot: 'screenshots/landing_page.png',
  },
  {
    id: '05-services',
    from: 870,
    durationInFrames: 270, // 9.0s (00:29.0 – 00:38.0)
    title: 'Cliente: Servicios y Precios',
    voiceText:
      'El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota.',
    captionText: 'Servicios claros. Precios visibles.',
    audioFile: 'audio/voiceover/scene05-services.mp3',
    audioDurationSec: 5.41,
    screenshot: 'screenshots/paso1_servicios.png',
  },
  {
    id: '06-availability',
    from: 1140,
    durationInFrames: 270, // 9.0s (00:38.0 – 00:47.0)
    title: 'Cliente: Mascota y Horario',
    voiceText:
      'Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación.',
    captionText: 'Conoce a la mascota. Muestra disponibilidad.',
    audioFile: 'audio/voiceover/scene06-availability.mp3',
    audioDurationSec: 6.24,
    screenshot: 'screenshots/paso3_fecha_hora.png',
  },
  {
    id: '07-booking',
    from: 1410,
    durationInFrames: 240, // 8.0s (00:47.0 – 00:55.0)
    title: 'Cliente: Confirmar y Mis Citas',
    voiceText:
      'La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas.',
    captionText: 'Reserva. Consulta. Reprograma.',
    audioFile: 'audio/voiceover/scene07-booking.mp3',
    audioDurationSec: 6.3,
    screenshot: 'screenshots/cita_confirmada_modal.png',
  },
  {
    id: '08-admin',
    from: 1650,
    durationInFrames: 270, // 9.0s (00:55.0 – 01:04.0)
    title: 'Admin: Operar el Negocio',
    voiceText:
      'Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados.',
    captionText: 'El negocio controla su catálogo.',
    audioFile: 'audio/voiceover/scene08-admin.mp3',
    audioDurationSec: 5.46,
    screenshot: 'screenshots/admin_mis_servicios.png',
  },
  {
    id: '09-value',
    from: 1920,
    durationInFrames: 210, // 7.0s (01:04.0 – 01:11.0)
    title: 'Valor Dual: Cliente y Negocio',
    voiceText:
      'Para el cliente, menos espera. Para la peluquería, menos coordinación manual.',
    captionText: 'Simple para reservar. Ordenado para operar.',
    audioFile: 'audio/voiceover/scene09-value.mp3',
    audioDurationSec: 6.43,
  },
  {
    id: '10-vision',
    from: 2130,
    durationInFrames: 240, // 8.0s (01:11.0 – 01:19.0)
    title: 'Wedge y Visión Futura',
    voiceText:
      'AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming.',
    captionText:
      'Diseñado para peluquerías pequeñas. Próximamente: recordatorios, pagos e historial.',
    audioFile: 'audio/voiceover/scene10-vision.mp3',
    audioDurationSec: 7.63,
    badge: 'Próximamente',
  },
  {
    id: '11-cta',
    from: 2370,
    durationInFrames: 180, // 6.0s (01:19.0 – 01:25.0)
    title: 'Cierre y Llamado a la Acción',
    voiceText:
      'AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas.',
    captionText: 'Organiza tu peluquería con AgendaPets.',
    audioFile: 'audio/voiceover/scene11-cta.mp3',
    audioDurationSec: 5.69,
    screenshot: 'assets/logo.png',
  },
] as const;
