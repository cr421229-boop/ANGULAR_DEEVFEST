import { Conferencia } from '../../../models/conferencia.model';

export const CONFERENCIA_1: Conferencia = {
  numero: 1,
  ruta: 'conferencia-1',
  titulo: 'Lo que nos revelan los Agent Skills de Angular',
  expositor: 'Alejandro Cuba Ruiz Cuba',
  cargo: 'Principal Frontend Engineer y Google Developer Expert (GDE) en Angular',
  enlace: 'https://devfest26.gdgbogota.com/sesiones/lo-que-nos-revelan-los-agent-skills-de-angular/',
  perfil: 'https://devfest26.gdgbogota.com/ponentes/#ponente-alejandro-cuba-ruiz',
  imagen: 'https://devfest26.gdgbogota.com/speakers/alejandro-cuba-ruiz.webp',
  color: 'azul',
  icono: '</>',
  tema: 'Agent Skills, inteligencia artificial y desarrollo web con Angular.',
  resumen: [
    'La conferencia comenzó con una idea sencilla: la inteligencia artificial ha evolucionado muy rápido y eso está cambiando la manera de trabajar en el desarrollo de software. A partir de ahí, el expositor presentó los Agent Skills, que son habilidades pensadas para agentes de inteligencia artificial generativa.',
    'Un skill es un archivo de texto con instrucciones que orienta al agente en una actividad concreta, como la accesibilidad, el diseño o la implementación de aplicaciones web. Estos archivos se organizan con diferentes formatos: Markdown para escribir y ordenar las instrucciones de forma legible, YAML para describir los metadatos de cada skill (y cuya estructura depende de la indentación) y JSON, mencionado como otro formato de información estructurada.',
    'Un concepto central fue el Progressive Disclosure o revelado progresivo. En lugar de cargar todo de una vez, el agente consulta primero la información general de los skills y solo carga el contenido que necesita. Así se evita sobrecargar la ventana de contexto y gastar demasiados tokens. El expositor también mencionó entornos donde se pueden usar agentes: Antigravity, Copilot, Claude Code y Windsurf.',
    'La segunda mitad se dedicó a los fundamentos. Se explicó el comando ng build, que compila y empaqueta una aplicación Angular: el código escrito en TypeScript se transforma mediante Angular CLI en los archivos que el navegador puede usar. Luego se describió qué hace el navegador cuando recibe contenido de un servidor por HTTP: procesa HTML y CSS, realiza análisis léxico y gramatical y construye el DOM, el CSSOM y el árbol de accesibilidad. También se explicó que JavaScript puede consultar y modificar el DOM y gestionar eventos.',
  ],
  partes: [
    {
      titulo: 'La evolución de la inteligencia artificial y su impacto en el desarrollo web',
      texto: [
        'El expositor explicó que la inteligencia artificial ha avanzado con mucha rapidez y que este avance cambia la forma en que se trabaja en el desarrollo de software. Este punto sirve de contexto para todo lo demás: si los agentes ya participan en el trabajo diario, conviene aprender a orientarlos bien.',
      ],
    },
    {
      titulo: 'Qué son los Agent Skills y para qué sirven',
      texto: [
        'Son habilidades para agentes de inteligencia artificial generativa. En la práctica, son archivos de texto con instrucciones que guían al agente en actividades como accesibilidad, diseño e implementación de aplicaciones web. Sirven para que el agente no trabaje solo con su criterio general, sino con indicaciones claras.',
      ],
    },
    {
      titulo: 'Cómo se organizan con Markdown y YAML',
      texto: [
        'Markdown se usa para escribir las instrucciones y organizar el contenido de manera sencilla y fácil de leer. YAML se usa para los metadatos, es decir, la información que describe cada skill. JSON se mencionó como otro formato para representar información estructurada.',
      ],
    },
    {
      titulo: 'La importancia de la indentación en YAML',
      texto: [
        'En YAML la estructura depende de la sangría o indentación. Esto significa que la forma en que se alinean las líneas forma parte del significado del archivo, y por eso hay que cuidarla al describir un skill.',
      ],
    },
    {
      titulo: 'El funcionamiento del Progressive Disclosure',
      texto: [
        'El revelado progresivo permite que el agente consulte al inicio solo la información general de los skills y cargue el contenido completo únicamente cuando lo necesita para la tarea que tiene delante.',
      ],
    },
    {
      titulo: 'La optimización de la ventana de contexto y los tokens',
      texto: [
        'Cargar todos los skills completos desde el principio llenaría la ventana de contexto y consumiría muchos tokens. El revelado progresivo evita esa sobrecarga y hace más eficiente el trabajo del agente.',
      ],
    },
    {
      titulo: 'Las herramientas de agentes mencionadas',
      texto: [
        'Se nombraron Antigravity, Copilot, Claude Code y Windsurf como herramientas y entornos donde se pueden utilizar agentes de inteligencia artificial.',
      ],
    },
    {
      titulo: 'El proceso de compilación de Angular',
      texto: [
        'El comando ng build compila y empaqueta la aplicación. El código escrito en TypeScript pasa por Angular CLI y se convierte en los archivos que luego puede utilizar el navegador.',
      ],
    },
    {
      titulo: 'El funcionamiento del navegador al recibir HTML y CSS',
      texto: [
        'Cuando el navegador recibe información de un servidor mediante HTTP, procesa el contenido HTML y CSS. En ese proceso realiza análisis léxico y gramatical para entender cómo está escrito el contenido.',
      ],
    },
    {
      titulo: 'La construcción del DOM, el CSSOM y el árbol de accesibilidad',
      texto: [
        'Con ese análisis, el navegador construye el DOM (la estructura del documento), el CSSOM (la estructura de los estilos) y el árbol de accesibilidad, que contiene información para que las tecnologías de asistencia interpreten el contenido. JavaScript puede consultar y modificar elementos del DOM y gestionar eventos.',
      ],
    },
  ],
  palabras: [
    { nombre: 'Inteligencia artificial', definicion: 'Tecnología que permite a los sistemas realizar tareas que normalmente requieren inteligencia humana. En la conferencia se habló de su rápida evolución y de cómo cambia el desarrollo de software.' },
    { nombre: 'Agent Skills', definicion: 'Habilidades para agentes de IA generativa: archivos de texto con instrucciones para orientar su trabajo en actividades como accesibilidad, diseño e implementación de aplicaciones web.' },
    { nombre: 'Agentes de inteligencia artificial', definicion: 'Programas basados en IA generativa que realizan tareas y pueden recibir instrucciones, por ejemplo mediante skills.' },
    { nombre: 'Markdown', definicion: 'Formato de texto simple que permite escribir instrucciones y organizar el contenido de manera sencilla y legible.' },
    { nombre: 'YAML', definicion: 'Formato para organizar metadatos e información descriptiva. Su estructura depende de la sangría o indentación.' },
    { nombre: 'JSON', definicion: 'Formato para representar información estructurada. Se mencionó como otro de los formatos utilizados.' },
    { nombre: 'Progressive Disclosure', definicion: 'Revelado progresivo: el agente consulta primero la información general de los skills y carga solo el contenido que necesita.' },
    { nombre: 'Ventana de contexto', definicion: 'Cantidad de información que un modelo de IA puede tener presente al mismo tiempo. Si se llena, el trabajo del agente se vuelve menos eficiente.' },
    { nombre: 'Tokens', definicion: 'Unidades en que un modelo de IA mide el texto que procesa. Cargar contenido innecesario consume más tokens.' },
    { nombre: 'Frontend', definicion: 'Parte de una aplicación web con la que interactúa directamente el usuario en el navegador.' },
    { nombre: 'Framework', definicion: 'Conjunto de herramientas y reglas que facilita construir aplicaciones. Angular es un ejemplo.' },
    { nombre: 'Angular', definicion: 'Framework para construir aplicaciones web, en el que se centró la conferencia.' },
    { nombre: 'TypeScript', definicion: 'Lenguaje basado en JavaScript que añade tipos. Es el lenguaje en que se escribe el código de Angular antes de compilarlo.' },
    { nombre: 'JavaScript', definicion: 'Lenguaje que permite consultar y modificar elementos del DOM y gestionar eventos dentro de una aplicación web.' },
    { nombre: 'Angular CLI', definicion: 'Herramienta de línea de comandos de Angular. Transforma el código TypeScript en archivos utilizables por el navegador.' },
    { nombre: 'ng build', definicion: 'Comando de Angular que compila y empaqueta la aplicación.' },
    { nombre: 'HTML', definicion: 'Lenguaje de marcado que define la estructura y el contenido de una página web.' },
    { nombre: 'CSS', definicion: 'Lenguaje que define la apariencia de una página: colores, tamaños, espacios y disposición.' },
    { nombre: 'HTTP', definicion: 'Protocolo mediante el cual el navegador recibe información desde un servidor.' },
    { nombre: 'DOM', definicion: 'Document Object Model: representación en forma de estructura del contenido HTML que el navegador construye y que JavaScript puede consultar y modificar.' },
    { nombre: 'CSSOM', definicion: 'CSS Object Model: estructura que el navegador construye a partir de los estilos CSS.' },
    { nombre: 'Árbol de accesibilidad', definicion: 'Estructura con información que permite a las tecnologías de asistencia interpretar el contenido de una aplicación web.' },
    { nombre: 'Análisis léxico', definicion: 'Primera fase del análisis de un texto: divide el contenido en piezas básicas reconocibles para poder procesarlo.' },
    { nombre: 'Análisis gramatical', definicion: 'Fase en que se comprueba cómo se relacionan esas piezas según las reglas del lenguaje, para construir estructuras como el DOM.' },
  ],
  tecnologias: [
    { nombre: 'Angular', queEs: 'Framework para construir aplicaciones web.', relacion: 'Es el tema técnico central: se explicó cómo se compila una aplicación Angular y cómo llega al navegador.' },
    { nombre: 'TypeScript', queEs: 'Lenguaje que extiende JavaScript con tipos.', relacion: 'El código escrito en TypeScript se transforma mediante Angular CLI.' },
    { nombre: 'JavaScript', queEs: 'Lenguaje de programación de la web.', relacion: 'Permite consultar y modificar el DOM y gestionar eventos.' },
    { nombre: 'HTML y HTML5', queEs: 'Lenguaje de marcado que estructura el contenido; HTML5 es su versión moderna.', relacion: 'Es parte del contenido que el navegador procesa para construir el DOM.' },
    { nombre: 'CSS y CSS3', queEs: 'Lenguaje de estilos; CSS3 es su versión moderna.', relacion: 'El navegador lo procesa para construir el CSSOM.' },
    { nombre: 'Angular CLI', queEs: 'Interfaz de línea de comandos de Angular.', relacion: 'Es la herramienta que transforma el TypeScript al compilar la aplicación.' },
    { nombre: 'ng build', queEs: 'Comando que compila y empaqueta una aplicación Angular.', relacion: 'Se usó para explicar el paso de código fuente a archivos listos para el navegador.' },
    { nombre: 'Google Chrome', queEs: 'Navegador web.', relacion: 'Aparece como navegador en la explicación de cómo se procesan HTML y CSS. El resumen disponible no detalla más su uso.' },
    { nombre: 'HTTP', queEs: 'Protocolo de comunicación entre navegador y servidor.', relacion: 'Es el medio por el que el navegador recibe la información del servidor.' },
    { nombre: 'Markdown', queEs: 'Formato de texto simple.', relacion: 'Se usa para escribir y ordenar las instrucciones de un skill.' },
    { nombre: 'YAML', queEs: 'Formato de datos basado en indentación.', relacion: 'Se usa para los metadatos que describen cada skill.' },
    { nombre: 'JSON', queEs: 'Formato de datos estructurados.', relacion: 'Se mencionó como otro formato para representar información estructurada.' },
    { nombre: 'Antigravity', queEs: 'Entorno donde se pueden utilizar agentes de IA.', relacion: 'Se nombró como ejemplo de herramienta de agentes.' },
    { nombre: 'GitHub Copilot (Copilot)', queEs: 'Asistente de IA para programar.', relacion: 'Se nombró como ejemplo de herramienta de agentes, con la denominación Copilot.' },
    { nombre: 'Claude Code', queEs: 'Herramienta de agente de IA para programar.', relacion: 'Se nombró como ejemplo de herramienta de agentes.' },
    { nombre: 'Windsurf', queEs: 'Entorno de desarrollo con agentes de IA.', relacion: 'Se nombró como ejemplo de herramienta de agentes.' },
    { nombre: 'Ruby on Rails', queEs: 'Framework web escrito en Ruby.', relacion: 'Se menciona en la exposición; el resumen disponible no detalla el contexto en que apareció.' },
    { nombre: 'Liquid', queEs: 'Lenguaje de plantillas.', relacion: 'Se menciona en la exposición; el resumen disponible no detalla el contexto en que apareció.' },
    { nombre: 'GNU/Linux', queEs: 'Sistema operativo libre.', relacion: 'Se menciona en la exposición; el resumen disponible no detalla el contexto en que apareció.' },
    { nombre: 'GML y SGML', queEs: 'Lenguajes de marcado antiguos, antecesores de HTML.', relacion: 'Se mencionaron en el contexto histórico de los lenguajes de marcado.' },
    { nombre: 'W3C', queEs: 'Consorcio que define estándares de la web, como HTML y CSS.', relacion: 'Aparece en la exposición; el resumen disponible no detalla el contexto exacto.' },
  ],
  aprendizajes: [
    { titulo: 'Escribir instrucciones claras y reutilizables', texto: ['Un skill bien organizado con Markdown y YAML permite orientar a los agentes sin repetir las mismas explicaciones en cada tarea.'] },
    { titulo: 'Cuidar el contexto', texto: ['Con el revelado progresivo se aprende a no sobrecargar la ventana de contexto ni gastar tokens de más.'] },
    { titulo: 'Conocer qué hace Angular al compilar', texto: ['Saber que ng build transforma TypeScript en archivos para el navegador ayuda a entender el flujo completo de una aplicación.'] },
    { titulo: 'Entender el navegador', texto: ['Conocer el DOM, el CSSOM y el árbol de accesibilidad ayuda a construir interfaces pensando también en las tecnologías de asistencia.'] },
  ],
  reflexion: [
    'La conferencia deja claro que usar inteligencia artificial para programar no reemplaza el conocimiento de la plataforma. Para pedirle bien las cosas a un agente hay que saber organizar las instrucciones y entender qué ocurre debajo: cómo se compila una aplicación y cómo el navegador la interpreta.',
    'Los skills son una forma ordenada de transmitir buenas prácticas a los agentes, y los fundamentos del navegador son lo que permite comprobar si el resultado es correcto.',
  ],
};
