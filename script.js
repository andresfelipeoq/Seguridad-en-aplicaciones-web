"use strict";
/* ===== Contenido del curso (cada tema: que es, por que importa a futuro, ejemplo, laboratorio) ===== */
const MODULES = [
{ title:"Introduccion a la seguridad web", sub:"Fundamentos, riesgos y lenguaje comun",
  intro:"Antes de defender hay que entender que se protege, de quien y por que. Este modulo construye la base conceptual de todo el curso.",
  tools:["Google Dorks","OWASP Top 10","MITRE ATT&CK"],
  topics:[
  {t:"Importancia de la seguridad en el desarrollo de aplicaciones web",
   what:"Es la practica de disenar, programar y operar aplicaciones de forma que protejan la confidencialidad, integridad y disponibilidad de los datos y servicios. Hoy se integra en todo el ciclo de vida con el enfoque Secure by Design y DevSecOps.",
   why:"En 2027 en adelante las aplicaciones conectan pagos, salud, identidad digital y agentes de IA que actuan en nombre del usuario. Una falla ya no solo expone datos: puede ejecutar acciones reales. Ademas, normativas como la Ley 1581 en Colombia, GDPR y el Cyber Resilience Act europeo exigen demostrar seguridad desde el diseno.",
   ex:"Una tienda en linea que revisa seguridad solo al final del proyecto paga hasta decenas de veces mas por corregir un error que si lo hubiera detectado en el diseno (practica conocida como shift left)."},
  {t:"Principales riesgos en entornos digitales y su impacto",
   what:"Los riesgos son eventos que pueden danar activos digitales: fuga de datos, secuestro de cuentas, ransomware, fraude, ataques a la cadena de suministro de software, abuso de APIs y manipulacion de modelos de IA (prompt injection).",
   why:"La superficie de ataque crece con microservicios, APIs, extensiones y componentes de terceros. Los atacantes automatizan con IA para descubrir fallas y crear phishing convincente. El impacto va desde perdida economica y multas hasta dano a la reputacion y a la confianza de los usuarios.",
   ex:"Una dependencia npm comprometida puede llegar a miles de aplicaciones en horas. Por eso se usan SBOM (lista de componentes) y firma de artefactos.",
   lab:"cia"},
  {t:"Conceptos clave: vulnerabilidad, amenaza, ataque, exploit y defensa",
   what:"Vulnerabilidad: debilidad en el sistema. Amenaza: posible causa de dano (un actor o evento). Ataque: accion que intenta aprovechar la debilidad. Exploit: tecnica o codigo concreto que la aprovecha. Defensa: control que previene, detecta o responde.",
   why:"Hablar el mismo idioma permite priorizar. El riesgo se razona como probabilidad por impacto, y las organizaciones modernas gestionan riesgo continuo en lugar de revisiones anuales. Esto es la base del modelo Zero Trust: nunca confiar, siempre verificar.",
   ex:"Vulnerabilidad: formulario sin validar. Amenaza: un delincuente. Ataque: envio de datos maliciosos. Exploit: la cadena exacta que rompe la consulta. Defensa: consultas parametrizadas y WAF.",
   lab:"concept"},
  {t:"Herramienta sugerida: Google Dorks",
   what:"Son busquedas avanzadas con operadores (site:, filetype:, intitle:, inurl:) que ayudan a descubrir informacion expuesta publicamente, como archivos de configuracion o paneles olvidados. Es una tecnica de OSINT (inteligencia de fuentes abiertas).",
   why:"La exposicion accidental de secretos y respaldos sigue siendo una causa comun de incidentes. Auditar tu propia huella publica con regularidad, incluso de forma automatizada, es una defensa barata y eficaz. Uso etico: solo sobre dominios propios o con autorizacion.",
   ex:"Un equipo de seguridad busca periodicamente site:midominio.com filetype:env para confirmar que nunca se publico un archivo de entorno.",
   lab:"dork"}]},
{ title:"Vulnerabilidades comunes en aplicaciones web", sub:"Validacion, inyecciones y autenticacion debil",
  intro:"La mayoria de los incidentes reales nace de errores repetidos y conocidos. Aprender a reconocerlos es el primer paso para eliminarlos.",
  tools:["SQLMap","OWASP Top 10","Burp Suite"],
  topics:[
  {t:"Errores de validacion en formularios y entradas de usuario",
   what:"Ocurren cuando la aplicacion confia en lo que envia el usuario sin comprobar tipo, longitud, formato o rango. Toda entrada (formularios, URL, cabeceras, archivos, JSON de APIs) debe tratarse como no confiable.",
   why:"Con APIs y aplicaciones de IA las entradas son mas variadas (texto libre, archivos, instrucciones a modelos). La validacion por esquema (JSON Schema, Zod) y el principio de lista blanca son la defensa mas escalable.",
   ex:"Un campo edad que acepta el valor -5 o un texto de 10 MB puede romper logica de negocio o agotar recursos.",
   lab:"valid"},
  {t:"Inyeccion de codigo: SQL Injection",
   what:"Sucede cuando datos del usuario se concatenan dentro de una consulta SQL y alteran su significado. Permite leer, modificar o borrar informacion de la base de datos.",
   why:"Sigue en el top de riesgos desde hace mas de dos decadas. La solucion es conocida y permanente: consultas parametrizadas y ORM bien usados, junto con privilegios minimos en la base de datos.",
   ex:"Si el sistema arma SELECT * FROM users WHERE name='"+"' + entrada + "+"'"+", una entrada con comillas y la condicion OR 1=1 devuelve todos los usuarios. Prueba la simulacion de abajo.",
   lab:"sqli"},
  {t:"Inyeccion de codigo: Cross-Site Scripting (XSS)",
   what:"Es la insercion de scripts en paginas que otros usuarios veran. Tipos: reflejado, almacenado y basado en DOM. Puede robar sesiones, redirigir o alterar la pagina.",
   why:"Los frameworks modernos escapan por defecto, pero el uso de innerHTML, dangerouslySetInnerHTML o contenido generado por IA reintroduce el riesgo. Defensas actuales: escape por contexto, Content-Security-Policy estricta con nonces y Trusted Types.",
   ex:"Un comentario que contiene una etiqueta script, si se muestra sin escapar, se ejecuta en el navegador de cada visitante.",
   lab:"xss"},
  {t:"Autenticacion, contrasenas debiles y fuerza bruta",
   what:"La autenticacion verifica quien eres. Se rompe con contrasenas debiles, reutilizadas, sin limite de intentos o sin segundo factor. La fuerza bruta prueba combinaciones; el credential stuffing reutiliza filtraciones previas.",
   why:"El futuro es sin contrasena: passkeys (WebAuthn/FIDO2), biometria local y MFA resistente a phishing. Mientras tanto se aplican limites de intentos, bloqueos progresivos y deteccion de bots.",
   ex:"Una clave de 8 letras minusculas se prueba en minutos con hardware actual; una frase de 5 palabras aleatorias tarda siglos.",
   lab:"brute"},
  {t:"Herramienta sugerida: SQLMap",
   what:"Es una herramienta de codigo abierto que automatiza la deteccion de fallas de inyeccion SQL en aplicaciones web durante pruebas de penetracion autorizadas.",
   why:"Automatizar pruebas permite detectar regresiones en cada despliegue. Se usa en laboratorios propios (DVWA, Juice Shop) o con permiso escrito, nunca contra sistemas ajenos.",
   ex:"Comando educativo sobre un laboratorio local: sqlmap -u \"http://localhost/dvwa/?id=1\" --batch --level=2. El informe indica que parametro es vulnerable."}]},
{ title:"Buenas practicas de desarrollo seguro", sub:"Validacion, sesiones, cookies y control de acceso",
  intro:"Aqui pasamos de reconocer errores a construir correctamente, con practicas que se vuelven habito en cada commit.",
  tools:["OWASP Cheat Sheets","bcrypt","Argon2","Postman"],
  topics:[
  {t:"Validacion de datos en cliente y servidor",
   what:"La validacion en cliente mejora la experiencia (respuesta inmediata); la del servidor es la que realmente protege, porque el cliente puede ser manipulado. Siempre se valida en ambos, y se codifica la salida segun el contexto.",
   why:"Con arquitecturas de borde (edge) y APIs publicas, cada capa debe validar por si misma. Compartir esquemas entre frontend y backend evita inconsistencias.",
   ex:"El atributo required de HTML se elimina en segundos desde las herramientas del navegador; el servidor debe volver a comprobar el dato."},
  {t:"Manejo seguro de sesiones y cookies",
   what:"Una sesion mantiene al usuario autenticado. Las cookies deben usar HttpOnly (no accesible por JavaScript), Secure (solo HTTPS), SameSite (mitiga CSRF), expiracion corta y rotacion del identificador tras el login.",
   why:"El robo de tokens es una via principal de secuestro de cuentas. Tendencias: sesiones ligadas al dispositivo, prefijo __Host- en cookies y reautenticacion para acciones criticas.",
   ex:"Usa el generador interactivo para construir una cabecera Set-Cookie segura.",
   lab:"cookie"},
  {t:"Controles de acceso basados en roles (RBAC)",
   what:"RBAC asigna permisos a roles y los roles a usuarios. Aplica el principio de privilegio minimo y debe verificarse siempre en el servidor, en cada peticion.",
   why:"Los fallos de control de acceso (BOLA/IDOR) lideran los riesgos en APIs. Los sistemas modernos combinan RBAC con ABAC (atributos) y politicas como codigo para escalar.",
   ex:"Un usuario con rol lector no debe poder borrar, aunque conozca la URL del endpoint. Prueba la matriz de abajo.",
   lab:"rbac"},
  {t:"Herramientas: OWASP Cheat Sheets, bcrypt/Argon2 y Postman",
   what:"Las Cheat Sheets de OWASP son guias breves por tema. bcrypt y Argon2 son algoritmos lentos disenados para contrasenas (Argon2id es la recomendacion actual). Postman permite probar APIs: roles, tokens y entradas invalidas.",
   why:"Automatizar las pruebas de autorizacion en Postman o en el pipeline CI evita que un cambio abra accesos sin que nadie lo note.",
   ex:"Prueba: llamar a DELETE /usuarios/5 con el token de un usuario normal debe devolver 403."}]},
{ title:"Seguridad en la transmision y almacenamiento de datos", sub:"HTTPS, hashes y limites del navegador",
  intro:"Los datos viajan y descansan. Ambos estados deben estar cifrados y gestionados correctamente.",
  tools:["OpenSSL","Let's Encrypt","Wireshark"],
  topics:[
  {t:"HTTPS, certificados SSL/TLS y protocolos seguros",
   what:"HTTPS es HTTP sobre TLS: cifra, autentica al servidor mediante un certificado e impide alteraciones en transito. Hoy se usa TLS 1.3, con HSTS para forzar HTTPS.",
   why:"Se avanza hacia certificados de vida corta y renovacion automatica, y hacia criptografia postcuantica hibrida para resistir computadores cuanticos futuros. Los navegadores ya marcan como inseguro todo sitio sin HTTPS.",
   ex:"Let's Encrypt emite certificados gratuitos y automaticos con el protocolo ACME.",
   lab:"https"},
  {t:"Almacenamiento seguro de contrasenas (SHA-256, bcrypt)",
   what:"Nunca se guarda la contrasena: se guarda su hash. SHA-256 es rapido, ideal para integridad pero inadecuado solo para contrasenas. bcrypt y Argon2 anaden sal y costo configurable, haciendo costoso el ataque masivo.",
   why:"El hardware crece y el costo del ataque baja, por lo que el parametro de costo se revisa con el tiempo. Las passkeys reducen la dependencia de contrasenas.",
   ex:"Dos usuarios con la misma clave deben tener hashes distintos gracias a la sal. Compruebalo abajo.",
   lab:"hash"},
  {t:"Riesgos del almacenamiento local (LocalStorage, SessionStorage)",
   what:"Son almacenes del navegador accesibles por cualquier script de la pagina. No tienen HttpOnly ni cifrado. SessionStorage se limpia al cerrar la pestana; LocalStorage persiste.",
   why:"Un solo XSS o una libreria de terceros comprometida puede leer todo. Por eso no se guardan tokens ni datos sensibles ahi; se prefieren cookies HttpOnly o patrones BFF.",
   ex:"Aceptable: preferencia de tema oscuro. Inaceptable: token de sesion o datos personales.",
   lab:"storage"},
  {t:"Herramientas: OpenSSL, Let's Encrypt y Wireshark",
   what:"OpenSSL genera claves, certificados y prueba conexiones TLS. Let's Encrypt automatiza certificados. Wireshark captura y analiza paquetes para ver si algo viaja sin cifrar.",
   why:"Verificar el cifrado de extremo a extremo es parte de la auditoria continua, tambien en redes internas y contenedores.",
   ex:"Comandos: openssl s_client -connect ejemplo.com:443 muestra el certificado; en Wireshark el filtro tls revela el handshake y el trafico cifrado."}]},
{ title:"Herramientas y pruebas de seguridad", sub:"Analisis, escaneo y pruebas de penetracion controladas",
  intro:"Probar es la unica forma de saber si las defensas funcionan. Este modulo presenta un metodo ordenado y herramientas de uso etico.",
  tools:["OWASP ZAP","Nikto","Nmap","DevTools"],
  topics:[
  {t:"Introduccion al analisis de seguridad en aplicaciones web",
   what:"Combina revision de codigo (SAST), pruebas en ejecucion (DAST), analisis de dependencias (SCA) y pruebas interactivas (IAST). El metodo tipico: reconocimiento, escaneo, analisis, explotacion controlada, reporte y correccion.",
   why:"Los pipelines modernos ejecutan estas pruebas en cada cambio, y asistentes de IA ayudan a priorizar hallazgos. El factor humano sigue siendo clave para entender el contexto del negocio.",
   ex:"Explora las fases en el visor interactivo.",
   lab:"phases"},
  {t:"Herramientas del navegador para inspeccion de codigo y trafico",
   what:"Las DevTools (F12) permiten ver HTML, CSS y JavaScript, la pestana Network con peticiones y cabeceras, Application con cookies y almacenamiento, y Security con el estado del certificado.",
   why:"Es el primer laboratorio de cualquier desarrollador: se verifica que las cookies tengan HttpOnly, que existan cabeceras como CSP y que no se filtren secretos en respuestas.",
   ex:"Abre F12, pestana Network, recarga esta pagina y revisa las cabeceras de respuesta."},
  {t:"Escaneo basico de vulnerabilidades y pruebas de penetracion controladas",
   what:"Un escaneo detecta fallas conocidas de forma automatica; una prueba de penetracion las explota de manera controlada y con alcance y permiso definidos por escrito (reglas de enfrentamiento).",
   why:"Los programas de bug bounty y los equipos Red/Blue/Purple se consolidan. Un reporte util incluye evidencia, impacto, pasos de reproduccion y recomendacion de correccion.",
   ex:"Practica solo en laboratorios legales: DVWA, OWASP Juice Shop o WebGoat en tu propio equipo."},
  {t:"Herramientas: OWASP ZAP, Nikto, Nmap y extensiones",
   what:"ZAP es un proxy y escaner DAST. Nikto revisa servidores web en busca de configuraciones peligrosas. Nmap descubre hosts, puertos y servicios. Las extensiones de navegador analizan cabeceras y tecnologias.",
   why:"Integrar ZAP en CI/CD (modo baseline) detecta regresiones temprano. Nmap sirve para inventariar lo que realmente esta expuesto.",
   ex:"nmap -sV localhost lista puertos abiertos y versiones; zap-baseline.py -t http://localhost:3000 produce un informe automatico.",
   lab:"quiz"}]}
];

/* ===== Utilidades ===== */
const $ = (s, r=document) => r.querySelector(s);
const el = (h) => { const d = document.createElement("div"); d.innerHTML = h.trim(); return d.firstChild; };
const esc = (s) => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const bind = (root, sel, ev, fn) => { const n = $(sel, root); if (n) { n.addEventListener(ev, fn); fn(); } };

/* ===== Laboratorios interactivos ===== */
const LABS = {
cia(r){ r.innerHTML=`<h5>Laboratorio: triada CIA</h5><div class="steps"><button>Confidencialidad</button><button>Integridad</button><button>Disponibilidad</button></div><p class="out"></p>`;
 const t=["Solo quien debe ver el dato lo ve. Control: cifrado y permisos.","El dato no se altera sin autorizacion. Control: hashes y firmas.","El servicio esta disponible cuando se necesita. Control: respaldos y limites de trafico."];
 const b=[...r.querySelectorAll("button")]; b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.classList.remove("on"));x.classList.add("on");$(".out",r).textContent=t[i];}); b[0].click();},
concept(r){ const q=[["Un formulario sin validar","Vulnerabilidad"],["Un delincuente que busca datos","Amenaza"],["La cadena que rompe la consulta","Exploit"],["Consultas parametrizadas","Defensa"]];
 r.innerHTML=`<h5>Laboratorio: clasifica el concepto</h5>`+q.map((x,i)=>`<label>${x[0]}</label><select data-i="${i}"><option value="">Elige</option>${["Vulnerabilidad","Amenaza","Exploit","Defensa"].map(o=>`<option>${o}</option>`).join("")}</select>`).join("")+`<p class="out"></p>`;
 const f=()=>{let ok=0;r.querySelectorAll("select").forEach(s=>{if(s.value===q[s.dataset.i][1])ok++;});$(".out",r).textContent=`Aciertos: ${ok} de ${q.length}`;};
 r.querySelectorAll("select").forEach(s=>s.onchange=f);f();},
dork(r){ r.innerHTML=`<h5>Laboratorio: generador de Google Dorks para auditar TU dominio</h5><label>Dominio propio</label><input type="text" value="midominio.com"><label>Objetivo</label><select><option value="filetype:env">Archivos .env</option><option value="filetype:sql">Respaldos SQL</option><option value="intitle:&quot;index of&quot;">Directorios abiertos</option><option value="inurl:admin">Rutas de administracion</option></select><div class="out"></div><button class="btn" type="button">Copiar</button>`;
 const f=()=>{$(".out",r).textContent=`site:${$("input",r).value.trim()} ${$("select",r).value}`;};
 $("input",r).oninput=f;$("select",r).onchange=f;f();$(".btn",r).onclick=()=>navigator.clipboard&&navigator.clipboard.writeText($(".out",r).textContent);},
valid(r){ r.innerHTML=`<h5>Laboratorio: validador por lista blanca</h5><label>Correo</label><input type="text" placeholder="usuario@dominio.com"><label>Edad (18 a 120)</label><input type="text" placeholder="25"><p class="out"></p>`;
 const [a,b]=r.querySelectorAll("input"),o=$(".out",r);
 const f=()=>{const e=/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(a.value),n=Number(b.value),g=Number.isInteger(n)&&n>=18&&n<=120;o.innerHTML=`Correo: ${e?'<span class="good">valido</span>':'<span class="badc">rechazado</span>'} | Edad: ${g?'<span class="good">valida</span>':'<span class="badc">rechazada</span>'}`;};
 a.oninput=b.oninput=f;f();},
sqli(r){ r.innerHTML=`<h5>Laboratorio: simulacion de SQL Injection (solo texto, no hay base real)</h5><label>Nombre de usuario</label><input type="text" value="ana"><p>Consulta vulnerable (concatenacion):</p><div class="out" id="v"></div><p>Consulta segura (parametrizada):</p><div class="out" id="s"></div><p class="out" id="m"></p>`;
 const i=$("input",r),f=()=>{const v=i.value;$("#v",r).textContent=`SELECT * FROM users WHERE name = '${v}'`;$("#s",r).textContent=`SELECT * FROM users WHERE name = ?   -- parametro: ${JSON.stringify(v)}`;
 $("#m",r).innerHTML=/'|--|\bor\b/i.test(v)?'<span class="badc">La entrada cambia la estructura de la consulta vulnerable. Con parametros se trata solo como texto.</span>':'<span class="good">Entrada normal. Prueba escribir: x\' OR \'1\'=\'1</span>';};
 i.oninput=f;f();},
xss(r){ r.innerHTML=`<h5>Laboratorio: escape de salida contra XSS</h5><label>Comentario del usuario</label><textarea rows="2">&lt;script&gt;alert(1)&lt;/script&gt; Hola</textarea><p>Salida escapada (segura):</p><div class="out" id="e"></div><p>Como la ve el navegador (texto inerte):</p><div class="out" id="t"></div>`;
 const t=$("textarea",r);t.value="<img src=x onerror=alert(1)> Hola";const f=()=>{$("#e",r).textContent=esc(t.value);$("#t",r).textContent=t.value;};t.oninput=f;f();},
brute(r){ r.innerHTML=`<h5>Laboratorio: tiempo estimado de fuerza bruta (10 mil millones de intentos por segundo)</h5><label>Escribe una contrasena de prueba (no uses una real)</label><input type="text" value="Hola2027"><div class="meter"><i></i></div><p class="out"></p>`;
 const i=$("input",r),f=()=>{const p=i.value;let n=0;if(/[a-z]/.test(p))n+=26;if(/[A-Z]/.test(p))n+=26;if(/\d/.test(p))n+=10;if(/[^\w]/.test(p))n+=32;const bits=p.length*Math.log2(n||1),s=Math.pow(2,bits)/1e10/2;
 const fmt=s<1?"menos de 1 segundo":s<60?s.toFixed(0)+" segundos":s<3600?(s/60).toFixed(0)+" minutos":s<86400?(s/3600).toFixed(0)+" horas":s<3.15e7?(s/86400).toFixed(0)+" dias":s<3.15e12?(s/3.15e7).toFixed(0)+" anos":"mas de un millon de anos";
 $(".out",r).textContent=`Entropia aprox.: ${bits.toFixed(0)} bits. Tiempo: ${fmt}`;$(".meter i",r).style.width=Math.min(100,bits/80*100)+"%";};i.oninput=f;f();},
cookie(r){ r.innerHTML=`<h5>Laboratorio: generador de cookie segura</h5><div class="row"><label><input type="checkbox" checked> HttpOnly</label><label><input type="checkbox" checked> Secure</label></div><label>SameSite</label><select><option>Strict</option><option selected>Lax</option><option>None</option></select><label>Expiracion (minutos)</label><input type="text" value="30"><div class="out"></div><p class="out" style="background:var(--gray)"></p>`;
 const f=()=>{const [h,s]=r.querySelectorAll("input[type=checkbox]"),ss=$("select",r).value,m=parseInt($("input[type=text]",r).value)||0;
 const c=`Set-Cookie: __Host-sid=abc123; Path=/; Max-Age=${m*60}; SameSite=${ss}${s.checked?"; Secure":""}${h.checked?"; HttpOnly":""}`;
 const w=[];if(!h.checked)w.push("sin HttpOnly: un XSS puede leerla");if(!s.checked)w.push("sin Secure: viaja por HTTP");if(ss==="None"&&!s.checked)w.push("SameSite=None exige Secure");if(m>120)w.push("expiracion larga");
 r.querySelectorAll(".out")[0].textContent=c;r.querySelectorAll(".out")[1].textContent=w.length?"Alertas: "+w.join("; "):"Configuracion robusta.";};
 r.querySelectorAll("input,select").forEach(x=>{x.oninput=f;x.onchange=f;});f();},
rbac(r){ const roles=["Lector","Editor","Admin"],acts=["Leer","Editar","Borrar"],m={Lector:[1,0,0],Editor:[1,1,0],Admin:[1,1,1]};
 r.innerHTML=`<h5>Laboratorio: matriz RBAC (haz clic en una celda para cambiar el permiso)</h5><table><tr><th>Rol</th>${acts.map(a=>`<th>${a}</th>`).join("")}</tr>${roles.map(o=>`<tr><th>${o}</th>${acts.map((a,j)=>`<td class="${m[o][j]?"yes":"no"}" data-o="${o}" data-j="${j}">${m[o][j]?"Permitido":"Denegado"}</td>`).join("")}</tr>`).join("")}</table><p class="out">Principio de privilegio minimo: concede solo lo necesario.</p>`;
 r.querySelectorAll("td").forEach(td=>td.onclick=()=>{const o=td.dataset.o,j=td.dataset.j;m[o][j]^=1;td.className=m[o][j]?"yes":"no";td.textContent=m[o][j]?"Permitido":"Denegado";$(".out",r).textContent=m.Lector[2]?"Alerta: un lector puede borrar. Revisa privilegios.":"Matriz coherente con privilegio minimo.";});},
https(r){ const c=["Redireccion de HTTP a HTTPS","TLS 1.3 habilitado","Certificado renovado automaticamente","Cabecera HSTS activa","Sin contenido mixto","Cookies con Secure"];
 r.innerHTML=`<h5>Laboratorio: lista de verificacion HTTPS</h5>`+c.map(x=>`<label><input type="checkbox"> ${x}</label>`).join("")+`<div class="meter"><i></i></div><p class="out"></p>`;
 const f=()=>{const n=r.querySelectorAll("input:checked").length;$(".meter i",r).style.width=n/c.length*100+"%";$(".out",r).textContent=n===c.length?"Configuracion completa.":`${n} de ${c.length} controles aplicados.`;};r.querySelectorAll("input").forEach(x=>x.onchange=f);f();},
hash(r){ r.innerHTML=`<h5>Laboratorio: SHA-256 con y sin sal (calculado en tu navegador)</h5><label>Contrasena de prueba</label><input type="text" value="clave123"><label><input type="checkbox"> Anadir sal aleatoria</label><div class="out"></div><button class="btn" type="button">Nueva sal</button>`;
 let salt=crypto.getRandomValues(new Uint8Array(8)).reduce((a,b)=>a+b.toString(16).padStart(2,"0"),"");
 const f=async()=>{if(!(window.crypto&&crypto.subtle)){$(".out",r).textContent="SHA-256 requiere HTTPS o localhost.";return;}const u=$("input[type=text]",r).value,s=$("input[type=checkbox]",r).checked?salt:"";const d=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s+u));
 $(".out",r).textContent=(s?"sal: "+s+"\n":"")+"hash: "+[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,"0")).join("");};
 r.querySelectorAll("input").forEach(x=>{x.oninput=f;x.onchange=f;});$(".btn",r).onclick=()=>{salt=crypto.getRandomValues(new Uint8Array(8)).reduce((a,b)=>a+b.toString(16).padStart(2,"0"),"");f();};f();},
storage(r){ const d=[["Tema oscuro",1],["Token de sesion",0],["Idioma",1],["Numero de tarjeta",0],["Datos personales",0]];
 r.innerHTML=`<h5>Laboratorio: que se puede guardar en LocalStorage</h5>`+d.map((x,i)=>`<label>${x[0]}</label><select data-i="${i}"><option value="">Elige</option><option value="1">Aceptable</option><option value="0">Riesgoso</option></select>`).join("")+`<p class="out"></p>`;
 const f=()=>{let ok=0;r.querySelectorAll("select").forEach(s=>{if(s.value!==""&&Number(s.value)===d[s.dataset.i][1])ok++;});$(".out",r).textContent=`Aciertos: ${ok} de ${d.length}`;};r.querySelectorAll("select").forEach(s=>s.onchange=f);f();},
phases(r){ const p=[["Reconocimiento","Recopilar informacion publica y definir alcance con autorizacion."],["Escaneo","Detectar puertos, servicios y fallas conocidas con Nmap, Nikto o ZAP."],["Analisis","Validar hallazgos y descartar falsos positivos."],["Explotacion controlada","Demostrar el impacto sin danar datos ni servicio."],["Reporte","Documentar evidencia, riesgo y correccion."],["Remediacion","Corregir y volver a probar."]];
 r.innerHTML=`<h5>Laboratorio: fases de una prueba de seguridad</h5><div class="steps">${p.map(x=>`<button>${x[0]}</button>`).join("")}</div><p class="out"></p>`;
 const b=[...r.querySelectorAll("button")];b.forEach((x,i)=>x.onclick=()=>{b.forEach(y=>y.classList.remove("on"));x.classList.add("on");$(".out",r).textContent=p[i][1];});b[0].click();},
quiz(r){ const q=[["Que herramienta descubre puertos abiertos?",["Nmap","Argon2","HSTS"],0],["Cual es un proxy escaner DAST?",["bcrypt","OWASP ZAP","OpenSSL"],1],["Que se necesita antes de una prueba de penetracion?",["Nada","Autorizacion escrita","Un exploit nuevo"],1]];
 r.innerHTML=`<h5>Laboratorio: mini examen</h5>`+q.map((x,i)=>`<label>${x[0]}</label><select data-i="${i}"><option value="">Elige</option>${x[1].map((o,j)=>`<option value="${j}">${o}</option>`).join("")}</select>`).join("")+`<p class="out"></p>`;
 const f=()=>{let ok=0;r.querySelectorAll("select").forEach(s=>{if(s.value!==""&&Number(s.value)===q[s.dataset.i][2])ok++;});$(".out",r).textContent=`Puntaje: ${ok} de ${q.length}`+(ok===q.length?". Excelente.":"");};r.querySelectorAll("select").forEach(s=>s.onchange=f);f();}
};

/* ===== Render ===== */
const host = $("#modules");
let total = 0;
MODULES.forEach((m, i) => {
  total += m.topics.length;
  const sec = el(`<article class="mod" data-text="${esc((m.title+" "+m.topics.map(t=>t.t+t.what).join(" ")).toLowerCase())}">
    <button type="button" aria-expanded="false" aria-controls="p${i}"><span class="num">${i+1}</span><span class="mt"><strong>${m.title}</strong><span>${m.sub} - ${m.topics.length} temas</span></span><span class="chev">&#9662;</span></button>
    <div class="panel" id="p${i}"><div><div class="body"><p class="intro">${m.intro}</p><div class="tools">${m.tools.map(t=>`<i>${t}</i>`).join("")}</div></div></div></div></article>`);
  const body = $(".body", sec);
  m.topics.forEach((t, k) => {
    const tp = el(`<div class="topic"><h3>${i+1}.${k+1} ${t.t}</h3><h4>Que es</h4><p>${t.what}</p><h4>Por que es importante a futuro</h4><p>${t.why}</p><h4>Ejemplo</h4><p>${t.ex}</p></div>`);
    if (t.lab) { const lab = el(`<div class="lab"></div>`); tp.appendChild(lab); lab.dataset.lab = t.lab; }
    body.appendChild(tp);
  });
  $("button", sec).onclick = () => toggle(sec);
  host.appendChild(sec);
});
const built = new Set();
function toggle(sec, force) {
  const open = force ?? !sec.classList.contains("open");
  sec.classList.toggle("open", open);
  $("button", sec).setAttribute("aria-expanded", open);
  if (open && !built.has(sec)) { built.add(sec); sec.querySelectorAll(".lab").forEach(l => LABS[l.dataset.lab](l)); }
}
$("#stats").innerHTML = `<li><b>${MODULES.length}</b>Modulos</li><li><b>${total}</b>Temas</li><li><b>${Object.keys(LABS).length}</b>Laboratorios</li>`;
let all = false;
$("#toggleAll").onclick = e => { all = !all; document.querySelectorAll(".mod").forEach(s => toggle(s, all)); e.target.textContent = all ? "Contraer todos los modulos" : "Expandir todos los modulos"; };
const cnt = $("#count");
$("#search").oninput = e => { const q = e.target.value.trim().toLowerCase(); let n = 0;
  document.querySelectorAll(".mod").forEach(s => { const ok = !q || s.dataset.text.includes(q); s.classList.toggle("hide", !ok); if (ok) n++; if (q && ok) toggle(s, true); });
  cnt.textContent = q ? `${n} modulo(s) encontrado(s)` : ""; };

/* ===== Barra de progreso, boton subir, fondo animado ===== */
const topBtn = $("#top");
addEventListener("scroll", () => { const h = document.documentElement; $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%"; topBtn.style.display = h.scrollTop > 500 ? "block" : "none"; });
topBtn.onclick = () => scrollTo({ top: 0 });
(function net() {
  const c = $("#net"), x = c.getContext("2d"); let w, h, p = [];
  const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; p = Array.from({ length: Math.min(60, w / 18) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 })); };
  size(); addEventListener("resize", size);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  (function draw() { x.clearRect(0, 0, w, h); x.fillStyle = x.strokeStyle = "#4aa3ff";
    p.forEach((a, i) => { a.x = (a.x + a.vx + w) % w; a.y = (a.y + a.vy + h) % h; x.fillRect(a.x, a.y, 2, 2);
      for (let j = i + 1; j < p.length; j++) { const b = p[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 110) { x.globalAlpha = 1 - d / 110; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); x.globalAlpha = 1; } } });
    requestAnimationFrame(draw); })();
})();
toggle(host.firstElementChild, true);
