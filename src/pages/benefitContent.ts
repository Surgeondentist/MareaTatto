import type { BenefitContent } from './BenefitPage'

export const BENEFICIO_EXPRESION: BenefitContent = {
  tag: 'Expresión artística',
  title: 'Diseñamos piezas que cuentan tu historia',
  intro:
    'Cada tatuaje es un manifiesto visual de tu resiliencia. Juntas, transformamos símbolos íntimos en arte que empodera, honra y resignifica tu piel.',
  image:
    'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=2070&auto=format&fit=crop',
  sections: [
    {
      title: 'Co-creamos contigo cada trazo',
      body: [
        'Iniciamos con una sesión de exploración donde compartes los símbolos, emociones y momentos que quieres resignificar. Escuchamos sin juicio para entender el significado profundo de tu historia.',
        'A partir de esa conversación, proponemos bocetos personalizados que afinamos contigo hasta que sientas plena resonancia con el diseño.',
      ],
    },
    {
      title: 'Arte con propósito terapéutico',
      body: [
        'No buscamos un tatuaje genérico: buscamos una pieza que honre tu cuerpo y tu narrativa. Cada decisión estética se alinea con lo que quieres recordar y con lo que estás listo/a a soltar.',
      ],
    },
  ],
}

export const BENEFICIO_PSICOLOGICO: BenefitContent = {
  tag: 'Acompañamiento terapéutico',
  title: 'Psicología clínica en cada paso',
  intro:
    'Especialistas en salud mental te guían para que el proceso sea seguro, respetuoso de tu historia y alineado con tu bienestar emocional.',
  image:
    'https://images.unsplash.com/photo-1573497019940-1cfe7498502a?q=80&w=2070&auto=format&fit=crop',
  sections: [
    {
      title: 'Contención antes, durante y después',
      body: [
        'La primera conversación sirve para conocer tu ritmo, tus límites y tus objetivos. Durante el ritual cuidamos pausas, respiración y estado emocional.',
        'Después del tatuaje ofrecemos seguimiento para integrar el significado y acompañarte en el cierre del ciclo.',
      ],
    },
    {
      title: 'Un espacio sin juicio',
      body: [
        'Trabajamos con cicatrices, marcas y historias sensibles desde un enfoque ético y humano. Tú marcas el tempo; nosotros sostenemos el proceso.',
      ],
    },
  ],
}

export const BENEFICIO_SANACION: BenefitContent = {
  tag: 'Ritual de sanación',
  title: 'Un ritual íntimo para abrazar tu nueva piel',
  intro:
    'Vivirás un ritual simbólico para cerrar ciclos con orgullo, mientras integramos herramientas de autocuidado y significado.',
  image: '/sanacion.png',
  sections: [
    {
      title: 'El día del ritual',
      body: [
        'Preparamos el espacio para que te sientas en calma. Cada fase —desde la preparación hasta el cierre— está pensada para honrar tu historia y tu cuerpo.',
        'Al finalizar, recibes guía de autocuidado y un encuentro posterior para integrar lo vivido.',
      ],
    },
    {
      title: 'Más que tinta',
      body: [
        'El objetivo no es solo una pieza estética: es encontrar una nueva narrativa para tu piel y tu historia, con orgullo y presencia.',
      ],
    },
  ],
}
