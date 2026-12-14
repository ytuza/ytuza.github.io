// Contenido e idioma del portafolio.
const t=(es,en)=>`<span class="es" lang="es">${es}</span><span class="en" lang="en">${en}</span>`;
const MAIL='cytuza@gmail.com',GH='https://github.com/ytuza',LI='https://www.linkedin.com/in/cytuza/';
const cv=(c='')=>['es','en'].map(l=>`<a class="${l} ${c}" href="cv_christian_ytuza_${l}.pdf">${l==='es'?'Ver CV':'View CV'}</a>`).join('');
const CASES={
 rtc:{name:'RTC.pe',logo:['rtc.svg',0],role:'Software Engineer',when:t('2026 – hoy','2026 – now'),
  stack:'React, Next.js, TypeScript, GraphQL',
  text:t('Plataforma de préstamos con garantía hipotecaria. Desarrollo el frontend, reviso el código del equipo de la India y propongo mejoras como WebMCP, para que agentes de IA puedan operar la web.',
         'Platform for mortgage-backed loans. I develop the frontend, review code from the team in India and propose improvements such as WebMCP, which lets AI agents operate the site.')},
 yuju:{name:'Yuju',logo:['yuju.png',0],role:'Software Engineer',when:'2023 – 2026',
  stack:'Python, AWS Lambda, API Gateway, SQS, React',
  text:t('Plataforma internacional para vender en varios marketplaces desde un solo lugar. Tuve a cargo cuatro integraciones en producción: Liverpool, Ripley, Coppel y Falabella.',
         'International platform for selling on several marketplaces from one place. I owned four integrations in production: Liverpool, Ripley, Coppel and Falabella.')},
 inka:{name:'Inka Labs',logo:['inka.png',1],role:t('Full Stack Developer para Fincite','Full Stack Developer for Fincite'),when:'2022 – 2023',
  stack:'React, React Native, GraphQL, Django',links:['fincite.de'],
  text:t('En mi segunda etapa en esta consultora trabajé para Fincite, fintech alemana de gestión patrimonial, junto a su equipo en Alemania. Diseñé modelos de datos y APIs GraphQL, hice los gráficos con los que cada usuario entiende sus inversiones y participé en la app móvil.',
         'In my second stint at this consultancy I worked for Fincite, a German wealth management fintech, alongside its team in Germany. I designed data models and GraphQL APIs, built the charts that help each user understand their investments, and contributed to the mobile app.')},
 inka1:{name:'Inka Labs',logo:['inka.png',1],role:'Full Stack Developer',when:'2021',
  stack:'React, Django, MongoDB',links:['corecapital.com.pe','smartconstructora.com'],
  text:t('Mi primera etapa, sobre todo en frontend. Para Core Capital SAFI hice la plataforma de inversionistas: formularios, contratos y firma digital. También trabajé en la web de la constructora Smart.',
         'My first stint, mostly on the frontend. For Core Capital SAFI I worked on the investor platform: forms, contracts and digital signing. I also worked on the website of Smart, a construction company.')},
 road:{name:'Chazki',logo:['chazki.png',0],role:'Full Stack Developer',when:'2021 – 2022',
  stack:'React, Node.js, GraphQL, MongoDB, AWS',
  text:t('Última milla en Latinoamérica. Mejoré la plataforma que usan conductores y empresas en cuatro países, y trabajé en la asignación de repartidores según ubicación y ruta.',
         'Last-mile delivery in Latin America. I improved the platform drivers and companies use in four countries, and worked on assigning couriers by location and route.')},
 aqp:{name:'AQP Industrial Service',logo:['aqp.png',1],role:t('Consultor de software','Software consultant'),when:'',links:['aqpservices.com'],
  stack:'Django, React, TypeScript, PostgreSQL, Docker, AWS',
  text:t('Lidero la digitalización de esta empresa de fajas transportadoras para minería. Planeamiento, RRHH, salud, logística y costos pasan a una sola plataforma, con procesos más simples y registro de turnos georreferenciado, configurado para más de 20 sedes.',
         'I lead the digitalization of this conveyor belt company serving the mining industry. Planning, HR, health, logistics and cost control are moving onto one platform, with simpler processes and geolocated shift logging set up for over 20 sites.')},
 raciemsa:{name:'Raciemsa',logo:['raciemsa.png',0,1],role:t('Desarrollador móvil','Mobile developer'),when:'',
  stack:'React Native, JavaScript, AWS',
  text:t('Desarrollé la app completa para los conductores de esta empresa de transporte y logística. La hice para funcionar sin conexión, porque en muchas rutas del Perú no hay señal.',
         'I built the entire app for the drivers of this transport and logistics company. I made it work offline, because many routes in Peru have no signal.')},
 ucsp:{name:'Universidad Católica San Pablo',logo:['ucsp.png',0],role:t('Ciencia de la Computación','Computer Science'),when:'2021',stack:'',
  text:t('Bachiller, quinto superior. Mi tesis fue sobre IA: generar nubes de puntos en 3D a partir de imágenes, con redes neuronales.',
         'Bachelor’s degree, top fifth of my class. My thesis was on AI: generating 3D point clouds from images with neural networks.')},
 space:{name:'SpaceAG',logo:['spaceag.webp',0],role:'Software Engineer',when:'',
  stack:'React, Python, OpenAI API, LangChain, PostgreSQL',
  text:t('Plataforma para gestionar cultivos. Trabajé en los mapas y en agentes de IA que ayudan a los agricultores a usar la app y la web.',
         'Crop management platform. I worked on the maps and on AI agents that help farmers use the app and the website.')}
};
// Logo sobre placa clara u oscura, según sus colores
const logo=c=>c.logo?`<span class="logo${c.logo[1]?' dk':''}${c.logo[2]?' xl':''}"><img src="logos/${c.logo[0]}" alt=""></span>`:'';
const ROLE='Software Engineer, AI & Automation';
// Cronología de LinkedIn, solo con años: los meses cambian entre CV y LinkedIn, los años no
const JOBS=[
 ['RTC.pe','Software Engineer',t('2026 – hoy','2026 – now')],
 ['Yuju','Software Engineer','2023 – 2026'],
 ['Inka Labs','Full Stack Developer, Fincite','2022 – 2023'],
 ['Chazki','Full Stack Developer','2021 – 2022'],
 ['Inka Labs','Full Stack Developer, Core Capital','2021'],
 ['CERV Virtual Reality',t('Software Developer, prácticas','Software Developer, internship'),'2021'],
];
// Consultoría y proyectos: sin fechas, por decisión de Christian
const SIDE=[
 ['AQP Industrial Service',t('Consultor de software','Software consultant')],
 ['SpaceAG','Software Engineer'],
 ['Raciemsa',t('Desarrollador móvil, app offline','Mobile developer, offline app')],
 ['Ariel',t('App móvil completa, frontend y backend','Full mobile app, frontend and backend')],
 ['Braintrust, Revelo, Outlier',t('Revisor de código generado por IA','Reviewer of AI-generated code')],
];
const SKILLS=[
 [t('IA y LLMs','AI and LLMs'),t('Agentes de IA, LangChain, Claude API, OpenAI API, Claude Code, Codex','AI agents, LangChain, Claude API, OpenAI API, Claude Code, Codex')],
 [t('Automatización','Automation'),t('Webhooks, cron jobs, procesos asíncronos','Webhooks, cron jobs, async processing')],
 ['Backend','Python, Django, FastAPI, Node.js'],
 ['Frontend','React, Next.js, TypeScript, React Native'],
 [t('Nube','Cloud'),'AWS Lambda, API Gateway, SQS, Docker, CI/CD'],
 [t('Datos','Data'),'PostgreSQL, MongoDB, GraphQL'],
];
const REPOS=[['QuadTree','C++, Qt'],['OcTree','C++, Qt'],['KdTree','C++, Qt'],['PHTree','C++'],['Compilador','C++, flex, bison'],['ImageBW','CUDA'],['BubbleSortOpenMP','C, OpenMP'],['CYTalk','Django Channels, React Native']];
function setLang(l){document.documentElement.dataset.l=l;document.documentElement.lang=l;
 for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===l);
 try{localStorage.setItem('cy-lang',l)}catch{} dispatchEvent(new Event('lang'))}
const LANG=()=>document.documentElement.dataset.l;
function initLang(){let l;try{l=localStorage.getItem('cy-lang')}catch{}
 for(const b of document.querySelectorAll('[data-lang]'))b.onclick=()=>setLang(b.dataset.lang);
 for(const e of document.querySelectorAll('a[href^=http],a[href$=".pdf"]')){e.target='_blank';e.rel='noopener'}
 setLang(l||(navigator.language.startsWith('es')?'es':'en'))}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
