export interface VoiceoverScript {
  sceneNumber: number;
  filename: string;
  sceneId: string;
  title: string;
  durationSeconds: number;
  frames: number;
  voiceText: string;
  phoneticGuide?: string;
  notes: string;
}

export const VOICEOVER_SETTINGS = {
  voiceName: 'El Faraon - Deep, Powerful and Peaceful',
  voiceId: 'W1hAcdh0RNsPYUA7fkJh',
  language: 'es',
  accent: 'colombian',
  stability: 0.65,
  similarity: 0.80,
  style: 0.10,
  speed: 0.98,
  speakerBoost: true,
};

export const VOICEOVER_SCRIPTS: VoiceoverScript[] = [
  {
    sceneNumber: 1,
    filename: 'scene01-logo-category.mp3',
    sceneId: '01-logo-category',
    title: 'Logo + Categoría',
    durationSeconds: 5.0,
    frames: 150,
    voiceText: 'AgendaPets es la plataforma de reservas para peluquerías de mascotas.',
    phoneticGuide: 'AgendaPets (pronunciar "Agenda-Pets" con "e" clara y natural, sin exagerar el inglés)',
    notes: 'Apertura institucional serena, tono cálido y seguro.',
  },
  {
    sceneNumber: 2,
    filename: 'scene02-problem.mp3',
    sceneId: '02-problem',
    title: 'El Problema Operativo',
    durationSeconds: 9.0,
    frames: 270,
    voiceText: 'En muchos negocios pequeños, cada cita todavía depende de una llamada, un mensaje o de que alguien tenga las manos libres para responder.',
    notes: 'Ritmo descriptivo, empatía con el dolor del peluquero y la espera del cliente.',
  },
  {
    sceneNumber: 3,
    filename: 'scene03-insight.mp3',
    sceneId: '03-insight',
    title: 'Insight del Conflicto',
    durationSeconds: 7.0,
    frames: 210,
    voiceText: 'El cliente espera claridad. El peluquero necesita concentrarse en cuidar animales.',
    notes: 'Pausa clara entre ambas frases para marcar el contraste.',
  },
  {
    sceneNumber: 4,
    filename: 'scene04-product.mp3',
    sceneId: '04-product',
    title: 'Presentación del Producto',
    durationSeconds: 6.0,
    frames: 180,
    voiceText: 'AgendaPets convierte esa coordinación manual en una experiencia de reserva clara y organizada.',
    notes: 'Tono positivo y de alivio. Presentación de la solución.',
  },
  {
    sceneNumber: 5,
    filename: 'scene05-services.mp3',
    sceneId: '05-services',
    title: 'Cliente: Servicios y Precios',
    durationSeconds: 10.0,
    frames: 300,
    voiceText: 'El cliente descubre los servicios, conoce el precio y elige lo que necesita su mascota.',
    notes: 'Voz pausada que permite al espectador ver los servicios y precios en COP en pantalla.',
  },
  {
    sceneNumber: 6,
    filename: 'scene06-availability.mp3',
    sceneId: '06-availability',
    title: 'Cliente: Mascota y Horario',
    durationSeconds: 10.0,
    frames: 300,
    voiceText: 'Registra sus datos, consulta los horarios disponibles y elige un turno sin depender de una conversación.',
    notes: 'Acompaña la transición de la ficha de Firulais al calendario con horas libres.',
  },
  {
    sceneNumber: 7,
    filename: 'scene07-booking.mp3',
    sceneId: '07-booking',
    title: 'Cliente: Confirmar y Mis Citas',
    durationSeconds: 8.0,
    frames: 240,
    voiceText: 'La cita queda registrada y, si los planes cambian, puede reprogramar o cancelar desde Mis citas.',
    notes: 'Destaca la autogestión y tranquilidad de no depender de llamadas.',
  },
  {
    sceneNumber: 8,
    filename: 'scene08-admin.mp3',
    sceneId: '08-admin',
    title: 'Admin: Operar el Negocio',
    durationSeconds: 12.0,
    frames: 360,
    voiceText: 'Desde el panel administrativo, la peluquería mantiene sus servicios y precios actualizados.',
    notes: 'Pacing amplio para apreciar la pantalla real de mis-servicios.html.',
  },
  {
    sceneNumber: 9,
    filename: 'scene09-value.mp3',
    sceneId: '09-value',
    title: 'Valor para Cada Lado',
    durationSeconds: 8.0,
    frames: 240,
    voiceText: 'Para el cliente, menos espera. Para la peluquería, menos coordinación manual.',
    notes: 'Simétrico, autoritario y sereno.',
  },
  {
    sceneNumber: 10,
    filename: 'scene10-vision.mp3',
    sceneId: '10-vision',
    title: 'Wedge y Visión Futura',
    durationSeconds: 6.0,
    frames: 180,
    voiceText: 'AgendaPets empieza con un problema específico: hacer más simple la operación de los pequeños negocios de grooming.',
    phoneticGuide: 'grooming (pronunciar "gruming" natural)',
    notes: 'Tono visionario, estratégico y enfocado.',
  },
  {
    sceneNumber: 11,
    filename: 'scene11-cta.mp3',
    sceneId: '11-cta',
    title: 'Cierre y Llamado a la Acción',
    durationSeconds: 4.0,
    frames: 120,
    voiceText: 'AgendaPets. Menos tiempo coordinando citas. Más tiempo cuidando mascotas.',
    notes: 'Cierre rotundo, cálido y memorable.',
  },
];
