// Identificación del titular particular del proyecto (sin estructura mercantil ni condición de empresa o autónomo)
export const responsable = {
  nombre: '[NOMBRE Y APELLIDOS DEL TITULAR PARTICULAR]',
  nif: '[NIF / DNI SI PROCEDE]',
  direccion: '[DOMICILIO DE CONTACTO O INDICACIÓN DE TITULAR PARTICULAR]',
  email: '[correo-contacto@ejemplo.com]',
  web: '[https://tu-dominio-o-url.ejemplo]',
};

export const plazoRespuestaMeses = 1; // Art. 12.3 RGPD: 1 mes, prorrogable 2 meses más

export const derechos = [
  {
    clave: 'acceso',
    nombre: 'Acceso',
    articulo: 'Art. 15 RGPD',
    descripcion: 'Conocer si tratamos tus datos personales y obtener una copia de los mismos junto con la información complementaria prevista en el artículo 15 del Reglamento (UE) 2016/679.'
  },
  {
    clave: 'rectificacion',
    nombre: 'Rectificación',
    articulo: 'Art. 16 RGPD',
    descripcion: 'Solicitar sin dilación indebida la corrección de los datos personales inexactos que te conciernan o que se completen los que sean incompletos mediante declaración adicional.'
  },
  {
    clave: 'supresion',
    nombre: 'Supresión',
    articulo: 'Art. 17 RGPD',
    descripcion: 'Solicitar la eliminación de tus datos personales cuando concurra cualquiera de las circunstancias del artículo 17 del RGPD, incluida la retirada del consentimiento o la oposición al tratamiento cuando no prevalezcan otros motivos legítimos.'
  },
  {
    clave: 'limitacion',
    nombre: 'Limitación',
    articulo: 'Art. 18 RGPD',
    descripcion: 'Solicitar que tus datos se conserven pero no se traten de forma ordinaria en los supuestos tasados en el artículo 18 del RGPD, permaneciendo únicamente bloqueados o reservados para el ejercicio o defensa de reclamaciones.'
  },
  {
    clave: 'portabilidad',
    nombre: 'Portabilidad',
    articulo: 'Art. 20 RGPD',
    descripcion: 'Recibir los datos personales que hayas facilitado en un formato estructurado, de uso común y lectura mecánica, y transmitirlos a otro responsable cuando el tratamiento se base en el consentimiento y se efectúe por medios automatizados.'
  },
  {
    clave: 'oposicion',
    nombre: 'Oposición',
    articulo: 'Art. 21 RGPD',
    descripcion: 'Oponerte en cualquier momento, por motivos relacionados con tu situación particular, a tratamientos basados en el artículo 6.1.e) o f) del RGPD, o al tratamiento con fines de mercadotecnia directa o elaboración de perfiles vinculada a la misma.'
  },
  {
    clave: 'decisiones_automatizadas',
    nombre: 'Decisiones automatizadas',
    articulo: 'Art. 22 RGPD',
    descripcion: 'No ser objeto de una decisión basada únicamente en el tratamiento automatizado, incluida la elaboración de perfiles, que produzca efectos jurídicos en ti o te afecte significativamente de modo similar, salvo en las excepciones legales aplicables.'
  },
];

export const ultimaActualizacion = '14 de diciembre de 2026';

export const politicaSecciones = [
  {
    titulo: 'Artículo 1. Naturaleza del proyecto, ausencia de condición empresarial y delimitación del responsable del tratamiento',
    parrafos: [
      `El presente texto regulador y de información en materia de protección de datos de carácter personal rige el tratamiento de la información facilitada voluntariamente por las personas usuarias en el marco del servicio de consulta y alerta de vehículos procedentes de Alemania, operado por ${responsable.nombre} en su condición de persona física particular, sin que la mera puesta a disposición de esta herramienta suponga la existencia de una persona jurídica mercantil ni de una actividad económica formalmente constituida bajo régimen societario o de trabajo autónomo, remitiéndose a los datos identificativos y de contacto consignados en la configuración de ${responsable.web} y en el buzón ${responsable.email}.`,
      `A los efectos de lo dispuesto en el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales y a la libre circulación de estos datos (en adelante, «RGPD»), y en la normativa nacional de desarrollo aplicable, quien determine los fines y medios del tratamiento de los datos recabados en relación con la activación de alertas y eventuales solicitudes accesorias asumirá la condición de responsable del tratamiento dentro del alcance estrictamente descrito en el presente documento.`
    ]
  },
  {
    titulo: 'Artículo 2. Acceso sin registro previo, tipología de datos y funcionamiento del sistema de alertas de vehículos importados de Alemania',
    parrafos: [
      `La navegación exploratoria y la consulta general de los criterios o resultados vinculados a vehículos ofertados o localizados en el mercado alemán se articulan sin exigir la apertura de una cuenta de usuario ni un registro previo obligatorio, de modo que la persona usuaria únicamente aporta datos identificativos o de contacto (tales como su dirección de correo electrónico, parámetros de búsqueda, marca, modelo, rango de precios, antigüedad, kilometraje o preferencias de notificación) cuando decide voluntariamente configurar y activar una alerta.`,
      `El sistema de alertas tiene por objeto contrastar los criterios seleccionados por la persona usuaria con la información disponible sobre vehículos procedentes de Alemania y remitir comunicaciones o avisos de coincidencia conforme a las reglas técnicas del servicio, sin que ello implique garantía de disponibilidad continua, exactitud absoluta de terceros orígenes, reserva de vehículo ni intermediación comercial automática salvo que medie actuación expresa adicional.`
    ],
    lista: [
      `Datos de contacto y suscripción a alertas: dirección electrónica u otro medio de aviso indicado por la persona usuaria, junto con la fecha y hora de activación, estado de la alerta y registro de baja o revocación.`,
      `Parámetros y criterios de búsqueda de vehículos importados: filtros o preferencias introducidos para acotar las coincidencias de vehículos procedentes de Alemania objeto de notificación.`,
      `Trazabilidad técnica mínima de consentimientos: constancia de la aceptación de la recepción de alertas y, en su caso, de la marcación expresa o no marcación de la casilla opcional relativa a empresas o gestores de importación.`
    ]
  },
  {
    titulo: 'Artículo 3. Finalidad principal exclusiva (envío de alertas) y finalidad secundaria estrictamente condicional (contacto con empresas de importación y servicios derivados)',
    parrafos: [
      `El tratamiento de los datos recabados se estructura de forma estrictamente escindida en dos esferas finalísticas diferenciadas: por una parte, la finalidad principal y necesaria para prestar el servicio de alertas solicitado, consistente en remitir avisos sobre vehículos procedentes de Alemania alineados con los criterios indicados mientras la persona usuaria mantenga activa dicha preferencia o hasta que solicite su cancelación; por otra parte, una finalidad secundaria, accesoria y estrictamente facultativa, vinculada al eventual contacto o gestión con empresas, profesionales o entidades dedicadas a la importación de vehículos desde Alemania y trámites administrativos, logísticos, fiscales, de transporte, homologación o matriculación derivados.`,
      `Si la persona usuaria no otorga su consentimiento expreso para la finalidad secundaria y opcional de contacto con empresas de importación y servicios derivados, sus datos no serán comunicados, cedidos ni reutilizados para dicha finalidad accesoria, circunscriéndose su tratamiento única y exclusivamente a la remisión de las alertas de vehículos solicitadas hasta el momento en que la propia persona usuaria decida darse de baja, solicitar la supresión o cesar la prestación del servicio de alertas.`
    ],
    lista: [
      `Finalidad principal (alertas de vehículos): gestión, envío, actualización y cancelación de notificaciones periódicas o puntuales sobre vehículos importados de Alemania según los parámetros elegidos, hasta que la persona usuaria solicite la baja o revoque su consentimiento para las alertas.`,
      `Finalidad opcional y condicional (gestión de importación y derivados): facilitación de contacto, derivación o gestión con empresas o gestores especializados en importación de vehículos y servicios conexos, únicamente cuando exista manifestación afirmativa, libre, específica, informada e inequívoca mediante la casilla habilitada al efecto.`
    ]
  },
  {
    titulo: 'Artículo 4. Bases de legitimación, independencia de casillas y prohibición de consentimientos presuntos o impuestos',
    parrafos: [
      `La base jurídica que legitima el tratamiento de los datos para el envío de alertas de vehículos es el consentimiento de la persona usuaria otorgado al solicitar y activar el mecanismo de alerta (artículo 6.1.a) del RGPD), así como, en su caso, la ejecución de las actuaciones solicitadas por el propio interesado para recibir dichos avisos.`,
      `Cuando el tratamiento se refiera al contacto con empresas de importación o servicios derivados, la única base jurídica admisible es el consentimiento explícito y autónomo de la persona usuaria (artículo 6.1.a) del RGPD), separado de la aceptación de las alertas; la no marcación de dicha casilla opcional no impedirá ni condicionará en modo alguno la recepción de las alertas de vehículos solicitadas, ni se entenderá prestado el consentimiento por silencio, inacción, casillas premarcadas o aceptación genérica de otros apartados del sitio.`
    ]
  },
  {
    titulo: 'Artículo 5. Plazos de conservación, cese voluntario de alertas y revocación del consentimiento',
    parrafos: [
      `Los datos personales tratados con la finalidad principal de remitir alertas sobre vehículos procedentes de Alemania se conservarán durante todo el tiempo en que la persona usuaria mantenga activa la alerta o no haya manifestado su voluntad de baja o supresión, procediéndose a su eliminación o bloqueo legal cuando deje de ser necesaria su conservación para la finalidad que motivó su recogida, sin perjuicio de los plazos de conservación exigidos por disposiciones legales o para la formulación, el ejercicio o la defensa de reclamaciones.`,
      `La persona usuaria podrá decidir en cualquier momento dejar de recibir alertas y solicitar la baja o eliminación de sus datos, así como retirar cualquier consentimiento otorgado para el contacto con empresas de importación, mediante comunicación dirigida a ${responsable.email} o a través de los mecanismos de baja que se habiliten, surtiendo la retirada efectos hacia el futuro sin afectar a la licitud del tratamiento basado en el consentimiento previo a su retirada.`
    ]
  },
  {
    titulo: 'Artículo 6. Destinatarios, encargados del tratamiento, transferencias internacionales y medidas de seguridad',
    parrafos: [
      `Con carácter general, los datos destinados exclusivamente a la remisión de alertas no se ceden a terceros con fines comerciales ni de intermediación de importación; únicamente podrán acceder a ellos los proveedores de infraestructura tecnológica, alojamiento, correo electrónico o servicios técnicos que actúen como encargados del tratamiento bajo las correspondientes garantías contractuales del artículo 28 del RGPD, o cuando exista una obligación legal.`,
      `Únicamente en el supuesto de que la persona usuaria haya marcado expresamente el consentimiento opcional para el contacto con empresas de importación y servicios derivados podrán facilitarse los datos estrictamente pertinentes a las entidades o profesionales de dicho ámbito que correspondan, debiendo tenerse en cuenta que, si alguno de los proveedores tecnológicos o destinatarios se ubicara o tratara datos fuera del Espacio Económico Europeo, dicho tratamiento se sujetará a los mecanismos de adecuación o garantías previstas en el Capítulo V del RGPD, aplicándose medidas técnicas y organizativas proporcionadas al riesgo para preservar la confidencialidad, integridad y disponibilidad de la información.`
    ]
  },
  {
    titulo: 'Artículo 7. Ejercicio de derechos ante el titular, plazo de resolución y reclamación ante la autoridad de control',
    parrafos: [
      `La persona usuaria podrá ejercitar gratuitamente ante ${responsable.nombre}, a través de ${responsable.email}, los derechos de acceso, rectificación, supresión, limitación del tratamiento, portabilidad, oposición y a no ser objeto de decisiones individuales automatizadas en los términos recogidos en los artículos 15 a 22 del RGPD, acompañando, cuando resulte razonablemente necesario para verificar la identidad de quien solicita el ejercicio del derecho, la información mínima que permita identificar la solicitud y la dirección de correo o alerta afectada.`,
      `Las solicitudes serán atendidas dentro del plazo ordinario de ${plazoRespuestaMeses} mes a partir de la recepción de la petición, plazo que podrá prorrogarse por otros dos meses en caso necesario, teniendo en cuenta la complejidad y el número de solicitudes, informando de dicha prórroga y de los motivos de la dilación dentro del primer mes; asimismo, asiste a la persona usuaria el derecho a presentar una reclamación ante la autoridad de control competente en materia de protección de datos (como la Agencia Española de Protección de Datos, www.aepd.es) si considera que el tratamiento de sus datos personales infringe el RGPD.`
    ]
  }
];