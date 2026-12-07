/** Datos de demostración alineados con las capturas y claims aprobados. */
export const DEMO = {
  salon: 'AgendaPets',
  url: 'agendapets.web.app',
  services: [
    {
      id: 'banho',
      name: 'Baño Básico',
      duration: '45 min',
      durationMin: 45,
      price: 65000,
    },
    {
      id: 'corte',
      name: 'Corte de Pelo',
      duration: '60 min',
      durationMin: 60,
      price: 45000,
    },
  ],
  total: 110000,
  totalDuration: '1 h 45 min',
  pet: {
    name: 'Firulais',
    breed: 'Golden Retriever',
    size: 'Grande',
    note: 'Le asusta el secador',
  },
  slot: {
    weekday: 'Miércoles',
    dateLabel: 'Mié 10',
    time: '10:00 a. m.',
    timeShort: '10:00',
  },
  occupiedTimes: ['09:00', '11:30', '15:00'],
  availableTimes: ['10:00', '12:00', '16:30'],
} as const;

export const formatCop = (value: number) =>
  `$${value.toLocaleString('es-CO')}`;
