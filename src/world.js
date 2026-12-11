export const ROOMS={
 dock:{name:'Embarcadero',next:'path',prev:null,style:'coast',items:[{id:'letter',x:200,label:'Carta de relevo'}]},
 path:{name:'Sendero de Blacktide',next:'hall',prev:'dock',style:'coast',items:[{id:'islandRoad',x:145,label:'Camino al pueblo'},{id:'oil',x:370,label:'Bidón de combustible'}]},
 hall:{name:'Vestíbulo',next:'store',prev:'path',style:'interior',items:[{id:'bedDoor',x:75,label:'Dormitorio'},{id:'rules',x:180,label:'Normas del faro'},{id:'kitchenDoor',x:285,label:'Cocina'},{id:'cellarDoor',x:380,label:'Sótano'},{id:'stairs',x:480,label:'Subir a la radio'}]},
 store:{name:'Almacén y generador',next:null,prev:'hall',style:'generator',items:[{id:'fuse',x:180,label:'Fusible de repuesto'},{id:'reserve',x:280,label:'Reserva de combustible'},{id:'generator',x:420,label:'Generador'}]},
 radio:{name:'Sala de radio',next:'lamp',prev:'hall',style:'radio',items:[{id:'radio',x:300,label:'Receptor marítimo'},{id:'journal',x:480,label:'Diario del anterior farero'}]},
 lamp:{name:'Linterna del faro',next:null,prev:'radio',style:'lamp',items:[{id:'lamp',x:320,label:'Mecanismo de la luz'}]},
 bedroom:{name:'Dormitorio de Elias',next:null,prev:'hall',returnX:75,style:'bedroom',items:[{id:'bed',x:185,label:'Cama y descanso'},{id:'mirror',x:440,label:'Espejo del farero'}]},
 kitchen:{name:'Cocina',next:null,prev:'hall',returnX:285,style:'kitchen',items:[{id:'meal',x:185,label:'Preparar té y comida'},{id:'cloth',x:420,label:'Paño de limpieza'}]},
 cellar:{name:'Sótano de servicio',next:null,prev:'hall',returnX:380,style:'cellar',items:[{id:'spare',x:180,label:'Caja de fusibles'},{id:'log',x:390,label:'Registro de mantenimiento'}]},
 village:{name:'Pueblo de Blacktide',next:'harbor',prev:'path',returnX:145,style:'village',items:[{id:'chapelDoor',x:125,label:'Entrar en la capilla'},{id:'houseDoor',x:350,label:'Entrar en la casa del práctico'},{id:'forestRoad',x:510,label:'Sendero al bosque'}]},
 chapel:{name:'Capilla de San Orison',prev:'village',next:null,returnX:125,style:'chapel',items:[{id:'parish',x:245,label:'Registro parroquial'},{id:'bells',x:445,label:'Campanas votivas'}]},
 house:{name:'Casa del práctico',prev:'village',next:null,returnX:350,style:'house',items:[{id:'chart',x:220,label:'Carta náutica de 1891'},{id:'shelter',x:430,label:'Descansar y esperar 30 minutos'}]},
 harbor:{name:'Puerto de los desaparecidos',next:'tidal',prev:'village',style:'harbor',items:[{id:'warehouseDoor',x:240,label:'Entrar en el almacén portuario'},{id:'manifest',x:450,label:'Manifiesto del Saint Orison'}]},
 warehouse:{name:'Almacén portuario',prev:'harbor',next:null,returnX:240,style:'warehouse',items:[{id:'crate',x:325,label:'Cofre de señales'}]},
 forest:{name:'Bosque de las voces',next:'watch',prev:'village',returnX:510,style:'forest',items:[{id:'voices',x:300,label:'Inscripción del guardabosques'}]},
 watch:{name:'Puesto de vigilancia',prev:'forest',next:null,style:'watch',items:[{id:'beacon',x:320,label:'Baliza de señales'},{id:'watchlog',x:470,label:'Cuaderno de guardia'}]},
 tidal:{name:'Cala de la marea',prev:'harbor',next:null,style:'tidal',items:[{id:'tideBoard',x:165,label:'Tabla de mareas / esperar'},{id:'caveGate',x:500,label:'Entrada a las cavernas'}]},
 cave:{name:'Caverna de los nombres',prev:'tidal',next:null,returnX:500,style:'cave',items:[{id:'carving',x:180,label:'Inscripción en la roca'},{id:'sluice',x:480,label:'Compuerta de piedra'}]},
 ruin:{name:'Umbral sumergido',prev:'cave',next:null,returnX:480,style:'ruin',items:[{id:'threshold',x:320,label:'Examinar el monolito'}]}
};
export const NOTES={letter:['Carta de relevo','Octubre de 1936. Sr. Ward: el farero anterior ha abandonado su puesto. Mantenga la luz hasta el amanecer. No espere una embarcación de relevo antes del domingo.'],rules:['Cinco normas','Mantenga la luz encendida. Registre las señales. No responda a buques sin identificación. No baje a los cimientos con marea alta. Compruebe los reflejos de quien llame después de medianoche.'],journal:['Diario de H. Mercer','18 de octubre. La radio vuelve a pronunciar el nombre del Saint Orison. Ese barco se hundió en 1891. No recuerdo haber escrito la fecha de mañana.'],signal:['Transmisión 1891','Aquí Saint Orison. Vemos su luz. ¿Por qué sigue usted allí, señor Ward? — señal recibida en 1936.'],log:['Registro de mantenimiento','El aceite de reserva está en el almacén; el fusible de emergencia, en el sótano. Limpie la lente con un paño seco. Si la radio vuelve a emitir después de medianoche, anote 1742. No es una frecuencia registrada.'],echo:['Transmisión 1742','Elias, no abras. Hay alguien en el dormitorio. — La voz es la tuya.'],reflection:['El reflejo','En el espejo, el farero lleva un abrigo empapado. Cuando apartas la vista, el reflejo no lo hace.']};
Object.assign(NOTES,{
 parish:['Registro parroquial','Los tres toques del rito son BAJO, ALTO, BAJO. El sacerdote anotó que el tercero debe oírse desde el puerto.'],
 chart:['Carta náutica de 1891','La cala queda accesible cuando la marea está baja. El primer paso se abre entre las seis y las ocho; vuelve a bajar seis horas después.'],
 manifest:['Manifiesto del Saint Orison','Tres cajas de señales: 4, 1, 7. El cofre del almacén guarda la llave de la baliza. No consta descarga alguna.'],
 voices:['Inscripción del guardabosques','No sigas las voces. La baliza debe apuntar al NORTE, donde no existe ninguna ruta marítima.'],
 watchlog:['Cuaderno de guardia','Al orientar la baliza al norte, la piedra de la cala devuelve un destello. Las campanas deben haber sonado antes.'],
 carving:['Inscripción en la roca','Solo la luz del norte y el tercer toque abren la compuerta. La piedra no conoce el tiempo de los hombres.'],
 threshold:['El umbral sumergido','La isla no está sobre el mar. El mar está sobre ella. En el monolito figura la fecha de tu llegada, escrita hace cuarenta y cinco años.']
});
Object.assign(NOTES,{
 coil:['Esquema de la bobina','El receptor tiene una banda auxiliar. Ajusta la frecuencia a 1260 kHz. El primer telegrama abre el registro de señales.'],
 codebook:['Cuaderno de telegrafía','A .-  ·  F ..-.  ·  I ..  ·  L .-..  ·  M --  ·  N -.  ·  O ---  ·  R .-.  ·  S ...  ·  U ..-  ·  Z --..'],
 ghost1:['Telegrama 1260','SOS. La estación de Blacktide recibió este mensaje antes de su construcción. Busca el cuaderno de la estación en el puesto de vigilancia.'],
 stationlog:['Cuaderno de la estación','El segundo canal es 1635 kHz. No contestes a una voz que conozca tu nombre. El mensaje de retorno debe quedar anotado.'],
 ghost2:['Telegrama 1635','MAR. Ward, el mar no está afuera. ¿Recibes? La voz se parece a Mercer.'],
 ghostreply:['Registro de respuesta','Has confirmado la recepción. La voz ha contestado con tres golpes desde el interior del receptor.'],
 ghostsilent:['Registro de silencio','Has guardado silencio. La voz ha repetido tu nombre y después ha desaparecido.'],
 lenslog:['Inscripción de la lente','Banda final: 1924 kHz. La luz es un sello, no una guía. El tercer telegrama debe entenderse antes de accionar la linterna.'],
 ghost3:['Telegrama 1924','LUZ. No la dejes morir. Debajo del cristal, algo aprende a respirar.'],
 ghostend:['La frecuencia imposible','La luz proyecta por un instante el perfil de una ciudad bajo el agua. La siguiente guardia ya ha comenzado en algún lugar que no puedes ver.']
});
const GHOST_ITEMS={coil:'cellar',codebook:'radio',stationlog:'watch',lenslog:'lamp'};
ROOMS.cellar.items.push({id:'coil',x:500,label:'Esquema de la bobina',ghostOnly:true});
ROOMS.radio.items.push({id:'codebook',x:125,label:'Cuaderno de telegrafía',ghostOnly:true});
ROOMS.watch.items.push({id:'stationlog',x:120,label:'Cuaderno de la estación',ghostOnly:true});
ROOMS.lamp.items.push({id:'lenslog',x:120,label:'Inscripción de la lente',ghostOnly:true});
export const GHOST_SIGNALS=[{frequency:1260,morse:'... --- ...',word:'SOS',clue:'coil',note:'ghost1'},{frequency:1635,morse:'-- .- .-.',word:'MAR',clue:'stationlog',note:'ghost2'},{frequency:1924,morse:'.-.. ..- --..',word:'LUZ',clue:'lenslog',note:'ghost3'}];
export const GHOST=()=>({stage:0,locked:false,decision:null,finished:false});
export function startGhost(s){if(!s.island?.finished||s.ghost)return false;s.ghost=GHOST();return true;}
export function ghostStrength(s,f){let target=GHOST_SIGNALS[s.ghost?.stage]?.frequency;if(!target||!Number.isFinite(Number(f)))return 0;return Math.max(0,100-Math.abs(Number(f)-target)*2);}
export function ghostTune(s,f){let g=s.ghost,a=GHOST_SIGNALS[g?.stage];if(!g||g.finished||!a||s.room!=='radio'||!s.powered||!s.notes.includes(a.clue)||!s.notes.includes('codebook')||Number(f)!==a.frequency||g.stage===2&&!g.decision)return false;g.locked=true;return true;}
export function ghostDecode(s,word){let g=s.ghost,a=GHOST_SIGNALS[g?.stage];if(!g||!a||!g.locked||g.finished||s.room!=='radio'||String(word).trim().toUpperCase()!==a.word)return false;add(s.notes,a.note);g.stage++;g.locked=false;return true;}
export function ghostReply(s,decision){let g=s.ghost;if(!g||g.stage!==2||g.decision||s.room!=='radio'||!['reply','silent'].includes(decision))return false;g.decision=decision;add(s.notes,decision==='reply'?'ghostreply':'ghostsilent');return true;}
function validGhost(s){let g=s.ghost;if(g===null)return !s.notes.some(n=>[...Object.keys(GHOST_ITEMS),'ghost1','ghost2','ghost3','ghostreply','ghostsilent','ghostend'].includes(n));if(!g||!s.island?.finished||!Number.isInteger(g.stage)||g.stage<0||g.stage>3||!bool(g,'locked')||!bool(g,'finished')||![null,'reply','silent'].includes(g.decision))return false;for(let [i,a] of GHOST_SIGNALS.entries()){if(s.notes.includes(a.note)!==(g.stage>i))return false;if(g.stage>i&&(!s.notes.includes(a.clue)||!s.notes.includes('codebook')))return false;}if(s.notes.includes('stationlog')&&g.stage<1||s.notes.includes('lenslog')&&(!g.decision||g.stage<2)||g.decision&&g.stage<2||g.stage===3&&!g.decision||s.notes.includes('ghostreply')!==(g.decision==='reply')||s.notes.includes('ghostsilent')!==(g.decision==='silent')||s.notes.includes('ghostend')!==g.finished||g.finished&&g.stage!==3)return false;if(g.locked){let a=GHOST_SIGNALS[g.stage];if(!a||!s.notes.includes(a.clue)||!s.notes.includes('codebook')||g.stage===2&&!g.decision)return false;}return true;}
function ghostObjective(s){let g=s.ghost;if(g.finished)return 'Investigación de las frecuencias completada.';if(!s.notes.includes('coil'))return 'Regresa al faro y examina el esquema de la bobina en el sótano.';if(!s.notes.includes('codebook'))return 'Lee el cuaderno de telegrafía en la sala de radio.';if(g.stage===0)return 'Sintoniza el canal auxiliar y descifra el primer telegrama.';if(g.stage===1)return s.notes.includes('stationlog')?'Regresa a la radio y descifra el segundo telegrama.':'Busca el cuaderno de la estación en el puesto de vigilancia.';if(!g.decision)return 'Decide si respondes a la voz desde la radio.';if(g.stage===2)return s.notes.includes('lenslog')?'Descifra el último telegrama en la radio.':'Examina la inscripción de la lente del faro.';return 'Sube a la linterna y acciona el mecanismo de la luz.';}
// Chapter V: encounters use the same world, clock and save model as previous chapters.
export const PRESENCE_ROOMS=['crypt','cistern','refuge'];
Object.assign(ROOMS,{
 crypt:{name:'Cripta del sacristán',prev:'chapel',next:null,returnX:555,style:'crypt',items:[{id:'wardenClue',x:95,label:'Advertencia del sacristán'},{id:'wardSeal',x:535,label:'Sello de la vigilia'}]},
 cistern:{name:'Cisterna de las voces',prev:'cave',next:null,returnX:330,style:'cistern',items:[{id:'listenerClue',x:85,label:'Inscripción del silencio'},{id:'alcove',x:315,label:'Ocultarse en el nicho'},{id:'silenceSeal',x:470,label:'Sello del silencio'}]},
 refuge:{name:'Refugio de Mercer',prev:'forest',next:null,returnX:515,style:'refuge',items:[{id:'mimicClue',x:90,label:'Última nota de Mercer'},{id:'truthSeal',x:530,label:'Sello del reflejo'}]}
});
for(const [r,id,x,label] of [['cellar','handlamp',95,'Farol de mano'],['chapel','cryptDoor',555,'Descender a la cripta'],['cave','cisternDoor',330,'Entrar en la cisterna'],['forest','refugeDoor',515,'Entrar en el refugio']])ROOMS[r].items.push({id,x,label,presenceOnly:true});
Object.assign(NOTES,{
 wardenClue:['La vigilia','El que custodia la cripta retrocede ante una llama cercana. Mantén el farol encendido y avanza hacia el sello.'],
 wardSeal:['Sello de la vigilia','La figura retrocede, pero su sombra sigue inmóvil. Bajo la roca se oye agua. Busca la cisterna en la caverna.'],
 listenerClue:['El silencio','La criatura sigue los pasos y la llama. Apaga el farol. Quédate quieto para que pierda tu rastro; el nicho central te oculta. Toma el sello cuando la criatura esté lejos.'],
 silenceSeal:['Sello del silencio','La criatura se hunde sin salpicar. Mercer dejó un refugio en el bosque.'],
 mimicClue:['El reflejo','No tiene rostro propio. Solo te encuentra cuando lo iluminas. Apaga el farol; la verdadera imagen no parpadea.'],
 truthSeal:['Sello del reflejo','El falso Mercer se deshace en sal. Regresa al espejo de tu dormitorio.'],
 presenceEnd:['El hombre del espejo','Tu reflejo sostiene tres sellos que tú ya no tienes en las manos. Detrás de él hay una escalera que desciende hacia el fondo del océano.']
});
const PNOTES=['wardenClue','wardSeal','listenerClue','silenceSeal','mimicClue','truthSeal','presenceEnd'];
const ENCOUNTERS=[null,'crypt','cistern','refuge'];
export const PRESENCE=()=>({stage:0,lantern:false,clarity:100,awareness:0,entityX:440,hidden:false,failed:false,finished:false});
export function startPresence(s){if(!s.ghost?.finished||s.presence)return false;s.presence=PRESENCE();s.presence.clarity=s.ghost.decision==='reply'?85:100;return true;}
export function presenceRoom(s){return !!s.presence&&ENCOUNTERS[s.presence.stage]===s.room&&!s.presence.failed&&!s.presence.finished;}
export function toggleLantern(s){let p=s.presence;if(!p||p.stage===0||p.failed||p.finished)return false;p.lantern=!p.lantern;p.hidden=false;return true;}
export function presenceObjective(s){let p=s.presence;if(p.failed)return 'La presencia te ha alcanzado. Reintenta el encuentro.';if(p.finished)return 'La investigación de la presencia está completada.';return ['Recoge el farol de mano en el sótano.','Entra en la cripta desde la capilla. Lee la advertencia y usa el farol contra la figura.','Entra en la cisterna desde la caverna. Apaga el farol, evita el ruido y recupera el sello.','Busca el refugio de Mercer en el bosque. Lee su nota y evita iluminar al imitador.','Regresa al dormitorio del faro y examina el espejo.'][p.stage];}
function resetEncounter(p){p.entityX=440;p.awareness=0;p.hidden=false;}
export function retryPresence(s){let p=s.presence;if(!p?.failed)return false;p.failed=false;p.clarity=100;p.lantern=false;resetEncounter(p);const room=ENCOUNTERS[p.stage]||'bedroom';return enter(s,room,40);}
export function presenceTick(s,dt,moving=false,gait='walk'){let p=s.presence;if(!p||p.failed||p.finished||!Number.isFinite(dt)||dt<=0)return [];let out=[];if(moving)p.hidden=false;if(!presenceRoom(s))return out;let step=Math.min(dt,.1),dist=Math.abs(s.x-p.entityX),before=p.clarity,dir=Math.sign(s.x-p.entityX)||1;
 if(p.stage===1){p.awareness=Math.max(0,Math.min(100,p.awareness+step*(p.lantern?-40:24)));p.entityX+=dir*step*(p.lantern?-95:46);if(!p.lantern&&dist<105)p.clarity=Math.max(0,p.clarity-step*19);}
 if(p.stage===2){p.awareness=Math.max(0,Math.min(100,p.awareness+step*(p.hidden?-95:p.lantern?26:moving?presenceNoise(gait):-37)));if(p.awareness>35)p.entityX+=dir*step*77;else if(!moving||p.hidden)p.entityX+=Math.sign(p.entityX-320||1)*step*65;if(!p.hidden&&p.awareness>35&&dist<85)p.clarity=Math.max(0,p.clarity-step*22);}
 if(p.stage===3){p.awareness=Math.max(0,Math.min(100,p.awareness+step*(p.lantern?50:-55)));if(p.lantern)p.entityX+=dir*step*100;else p.entityX+=Math.sign(p.entityX-320||1)*step*62;if(p.lantern&&dist<135)p.clarity=Math.max(0,p.clarity-step*26);}
 p.entityX=Math.max(35,Math.min(605,p.entityX));if(before>=35&&p.clarity<35)out.push('La percepción se deshace. Aléjate de la presencia.');if(p.clarity===0){p.failed=true;p.hidden=false;out.push('La presencia te ha alcanzado.');}return out;
}
function validPresence(s){let p=s.presence;if(p==null)return !PRESENCE_ROOMS.includes(s.room)&&!s.notes.some(n=>PNOTES.includes(n));if(!s.ghost?.finished||PRESENCE_ROOMS.includes(s.room)&&p.stage<PRESENCE_ROOMS.indexOf(s.room)+1||!Number.isInteger(p.stage)||p.stage<0||p.stage>4||!num(p.clarity,0,100)||!num(p.awareness,0,100)||!num(p.entityX,35,605)||!['lantern','hidden','failed','finished'].every(k=>bool(p,k))||p.failed!==(p.clarity===0)||p.finished&&p.stage!==4||p.stage===0&&(p.lantern||p.failed)||p.hidden&&(s.room!=='cistern'||p.stage!==2||p.lantern)||s.notes.includes('presenceEnd')!==p.finished)return false;for(const [i,n] of ['wardSeal','silenceSeal','truthSeal'].entries()){if(s.notes.includes(n)!==(p.stage>i+1))return false;if(s.notes.includes(n)&&!s.notes.includes(['wardenClue','listenerClue','mimicClue'][i]))return false;if(s.notes.includes(['wardenClue','listenerClue','mimicClue'][i])&&p.stage<i+1)return false;}return true;}
function presenceInteract(s,id){let p=s.presence;if(!p)return null;if(p.failed||p.finished)return {message:'El encuentro ha terminado.'};if(id==='handlamp'){if(p.stage===0){p.stage=1;p.lantern=true;return {message:'Farol recogido. Pulsa L o Y del mando para encenderlo o apagarlo.'};}return {message:'Ya llevas el farol.'};}let door={cryptDoor:['crypt',1],cisternDoor:['cistern',2],refugeDoor:['refuge',3]}[id];if(door){if(p.stage<door[1])return {message:'Todavía no conoces el camino.'};enter(s,door[0]);return {message:'Entras en '+ROOMS[s.room].name+'.'};}if(['wardenClue','listenerClue','mimicClue'].includes(id)){add(s.notes,id);return {note:id};}if(id==='alcove'){if(p.stage!==2)return {message:'El nicho está vacío.'};p.lantern=false;p.hidden=true;p.awareness=0;return {message:'Te ocultas. Permanece quieto para perder el rastro.'};}let seal=['wardSeal','silenceSeal','truthSeal'].indexOf(id);if(seal>=0){let expected=seal+1;if(p.stage>expected)return {message:'Ya recuperaste este sello.'};if(p.stage!==expected||!s.notes.includes(['wardenClue','listenerClue','mimicClue'][seal]))return {message:'Lee primero la inscripción.'};if(seal===0&&!p.lantern||seal===1&&(p.lantern||p.awareness>35||Math.abs(s.x-p.entityX)<90)||seal===2&&(p.lantern||p.awareness>20))return {message:'La presencia impide acercarte. Sigue la advertencia.'};p.stage++;p.clarity=Math.min(100,p.clarity+20);resetEncounter(p);add(s.notes,id);return {note:id};}if(id==='mirror'&&p.stage===4){p.finished=true;add(s.notes,'presenceEnd');return {note:'presenceEnd'};}if(id==='bed'){p.clarity=100;return {message:'Descansas y recuperas la percepción.'};}return null;}
// Chapters VI–VII: the mirror descent and the last light.
export const FINAL_ROOMS=['archive','gallery','choir','observatory','sanctuary','landing'];
const FINAL_NOTES=['mercerLedger','valveRecord','galleryWarning','gallerySeal','choirWarning','choirSeal','lensProof','alignmentClue','alignmentRecord','sanctuaryTruth','landingLog','finalGuardian','finalEscape','finalAwaken','finalDrowned'];
Object.assign(ROOMS,{
 archive:{name:'Archivo del espejo',prev:'bedroom',returnX:440,next:'gallery',style:'archive',items:[{id:'mercerLedger',x:120,label:'Libro de Mercer'},{id:'valve',x:430,label:'Válvula del descenso'}]},
 gallery:{name:'Galería de la marea negra',prev:'archive',next:'choir',style:'gallery',items:[{id:'galleryWarning',x:85,label:'Advertencia de la marea'},{id:'gallerySeal',x:550,label:'Sello de la compuerta'}]},
 choir:{name:'Coro de los ahogados',prev:'gallery',next:'observatory',style:'choir',items:[{id:'choirWarning',x:80,label:'Inscripción del coro'},{id:'choirSeal',x:550,label:'Sello del coro'}]},
 observatory:{name:'Observatorio abisal',prev:'choir',next:'sanctuary',style:'observatory',items:[{id:'lensProof',x:110,label:'Placa de la lente original'},{id:'alignmentClue',x:270,label:'Diagrama de alineación'},{id:'alignment',x:505,label:'Alinear el prisma'}]},
 sanctuary:{name:'Santuario sumergido',prev:'observatory',next:'landing',style:'sanctuary',items:[{id:'sanctuaryTruth',x:320,label:'Leer el pacto bajo la luz'}]},
 landing:{name:'Embarcadero del último sueño',prev:'sanctuary',next:null,style:'landing',items:[{id:'landingLog',x:105,label:'Último registro'},{id:'finalConsole',x:505,label:'Decidir el destino de Blacktide'}]}
});
Object.assign(NOTES,{
 mercerLedger:['Libro de Mercer','La lente sella una ciudad que sueña. Para descender, abre la válvula de RETORNO; la de entrada alimenta la presión. Mercer no huyó: se quedó dentro del espejo.'],
 valveRecord:['Válvula de retorno','La presión disminuye. Al otro lado de la puerta, el agua sube y baja siguiendo una respiración.'],
 galleryWarning:['La marea negra','La ola se anuncia con una luz roja. Cruza el tramo central durante la calma. Los extremos de la galería son seguros; espera allí.'],
 gallerySeal:['Sello de la compuerta','El agua retrocede. Una sombra gigantesca pasa por debajo del suelo sin tocarlo.'],
 choirWarning:['El coro','Cuando las bocas se abren, no des un paso. Durante el silencio, avanza. Las voces solo pueden seguir el movimiento.'],
 choirSeal:['Sello del coro','Las bocas se cierran. Todas habían pronunciado tu nombre, pero ninguna conoce tu rostro.'],
 lensProof:['Placa de la lente','Mercer grabó una cuarta posibilidad: devolver la luz al agua sin responder a su llamada. Solo el silencio de la radio permite deshacer el pacto sin ocupar su lugar.'],
 alignmentClue:['Diagrama de alineación','El prisma debe apuntar hacia TIERRA, no al mar ni al cielo. Así revela lo que la lente oculta.'],
 alignmentRecord:['Prisma alineado','La luz revela una escalera y la ciudad invertida. En el centro hay un faro idéntico al de Blacktide.'],
 sanctuaryTruth:['El pacto','El faro no protege a los barcos. Mantiene a una ciudad entera suspendida entre un sueño y el mundo. Cada guardián entrega su nombre para conservar el sello.'],
 landingLog:['Último registro','La barca puede salir mientras la lente siga viva. También puedes ocupar el puesto de Mercer o romper el sello. La placa contiene una cuarta salida, si nunca respondiste.'],
 finalGuardian:['El guardián','Elias devuelve la luz a su eje y firma el registro con un nombre que pronto olvidará. Al amanecer llega una carta de relevo. Epílogo: alguien mantiene encendida la luz de Blacktide, aunque nadie recuerda quién.'],
 finalEscape:['La última embarcación','La barca atraviesa la niebla. Elias desembarca en una costa conocida, con sal en los bolsillos y una fecha imposible en su reloj. Epílogo: cada noche, una luz parpadea detrás de su ventana.'],
 finalAwaken:['El despertar','Elias rompe el prisma. El mar se queda inmóvil y después la ciudad asciende sin una sola ola. Epílogo: las cartas náuticas empiezan a mostrar calles donde antes había océano.'],
 finalDrowned:['La luz ahogada','Elias devuelve la luz a la marea y guarda silencio. El faro se apaga sin que la ciudad despierte. Epílogo: en el lugar de Blacktide solo queda agua; un nombre vuelve a aparecer en los registros de 1936.']
});
export const FINAL_ENDINGS={guardian:'finalGuardian',escape:'finalEscape',awaken:'finalAwaken',drowned:'finalDrowned'};
export const FINAL=()=>({stage:0,phase:0,clarity:100,failed:false,ending:null});
export function startFinal(s){if(!s.presence?.finished||s.finale)return false;s.finale=FINAL();s.finale.clarity=s.ghost.decision==='reply'?85:100;return enter(s,'bedroom',440);}
export function finalRoomOpen(s,r){return !FINAL_ROOMS.includes(r)||!!s.finale&&s.finale.stage>=FINAL_ROOMS.indexOf(r);}
export function finalSecret(s){return s.ghost?.decision==='silent'&&s.notes.includes('lensProof');}
export function finalObjective(s){let f=s.finale;if(f.ending)return 'Campaña completada: '+NOTES[FINAL_ENDINGS[f.ending]][0];if(f.failed)return 'Has perdido la percepción. Reintenta el tramo.';return ['Examina el espejo del dormitorio. Lee el libro de Mercer y abre la válvula.','Cruza la galería durante la calma y recupera el sello.','En el coro, avanza durante el silencio y detente cuando las voces despierten.','Investiga el observatorio y alinea el prisma.','Lee el pacto en el santuario sumergido.','Ve al embarcadero del último sueño, lee el registro y decide el destino de Blacktide.'][f.stage];}
export function finalTick(s,dt,moving=false){let f=s.finale;if(!f||f.failed||f.ending||!Number.isFinite(dt)||dt<=0||!['gallery','choir'].includes(s.room)||FINAL_ROOMS[f.stage]!==s.room)return [];let old=f.phase,step=Math.min(.1,dt);f.phase=(f.phase+step)%12;let danger=f.phase>=6,out=[];if((old>=6)!==danger)out.push(danger?(s.room==='gallery'?'¡Marea negra! Busca un extremo seguro.':'El coro despierta. ¡No te muevas!'):(s.room==='gallery'?'El agua retrocede.':'El coro calla.'));if(danger&&(s.room==='gallery'?s.x>150&&s.x<500:moving))f.clarity=Math.max(0,f.clarity-step*22);if(f.clarity===0){f.failed=true;out.push('La presencia te arrastra.');}return out;}
export function retryFinal(s){let f=s.finale;if(!f?.failed)return false;f.failed=false;f.clarity=100;f.phase=0;return enter(s,FINAL_ROOMS[f.stage],40);}
export function finalChoice(s,id,answer){let f=s.finale;if(!f||f.failed||f.ending)return false;if(id==='valve'&&s.room==='archive'&&f.stage===0&&s.notes.includes('mercerLedger')&&answer==='RETORNO'){add(s.notes,'valveRecord');f.stage=1;return true;}if(id==='alignment'&&s.room==='observatory'&&f.stage===3&&s.notes.includes('alignmentClue')&&answer==='TIERRA'){add(s.notes,'alignmentRecord');f.stage=4;return true;}if(id==='ending'&&s.room==='landing'&&f.stage===5&&s.notes.includes('landingLog')&&Object.hasOwn(FINAL_ENDINGS,answer)&&(answer!=='drowned'||finalSecret(s))){f.ending=answer;add(s.notes,FINAL_ENDINGS[answer]);return true;}return false;}
function validFinal(s){let f=s.finale;if(f==null)return !FINAL_ROOMS.includes(s.room)&&!s.notes.some(n=>FINAL_NOTES.includes(n));if(!s.presence?.finished||!Number.isInteger(f.stage)||f.stage<0||f.stage>5||!num(f.phase,0,12)||!num(f.clarity,0,100)||!bool(f,'failed')||f.failed!==(f.clarity===0)||!finalRoomOpen(s,s.room)||f.failed&&(!['gallery','choir'].includes(s.room)||FINAL_ROOMS[f.stage]!==s.room)||f.ending!==null&&(!Object.hasOwn(FINAL_ENDINGS,f.ending)||f.stage!==5||f.failed||!s.notes.includes('landingLog')||f.ending==='drowned'&&!finalSecret(s)))return false;let gates=['valveRecord','gallerySeal','choirSeal','alignmentRecord','sanctuaryTruth'];let clues=['mercerLedger','galleryWarning','choirWarning','alignmentClue'];for(let i=0;i<gates.length;i++){if(s.notes.includes(gates[i])!==(f.stage>i)||i<clues.length&&s.notes.includes(gates[i])&&!s.notes.includes(clues[i]))return false;}if(clues.some((n,i)=>s.notes.includes(n)&&f.stage<i)||s.notes.includes('lensProof')&&f.stage<3||s.notes.includes('landingLog')&&f.stage<5)return false;return Object.entries(FINAL_ENDINGS).every(([k,n])=>s.notes.includes(n)===(f.ending===k));}
function finalInteract(s,id){let f=s.finale;if(f.failed||f.ending)return {message:'El descenso ha terminado.'};if(id==='mirror'&&s.room==='bedroom'){enter(s,'archive');return {message:'Cruzas el espejo.'};}if(['bedDoor','kitchenDoor','cellarDoor','stairs','islandRoad','chapelDoor','houseDoor','warehouseDoor','forestRoad','cryptDoor','cisternDoor','refugeDoor'].includes(id)){let d={bedDoor:'bedroom',kitchenDoor:'kitchen',cellarDoor:'cellar',stairs:'radio',islandRoad:'village',chapelDoor:'chapel',houseDoor:'house',warehouseDoor:'warehouse',forestRoad:'forest',cryptDoor:'crypt',cisternDoor:'cistern',refugeDoor:'refuge'}[id];return enter(s,d)?{message:'Entras en '+ROOMS[d].name}:{message:'Todavía no puedes entrar.'};}if(id==='caveGate'||id==='sluice'){enter(s,id==='caveGate'?'cave':'ruin');return {message:'El paso permanece abierto.'};}if(id==='bed'){f.clarity=100;return {message:'Descansas y recuperas la percepción.'};}if(['mercerLedger','galleryWarning','choirWarning','lensProof','alignmentClue','landingLog'].includes(id)){add(s.notes,id);return {note:id};}if(id==='valve'||id==='alignment')return {finalPuzzle:id};if(['gallerySeal','choirSeal'].includes(id)){let g=id==='gallerySeal',stage=g?1:2;if(f.stage>stage)return {note:id};if(f.stage!==stage||!s.notes.includes(g?'galleryWarning':'choirWarning')||f.phase>=6)return {message:'Lee la advertencia y espera a que vuelva la calma.'};add(s.notes,id);f.stage++;f.phase=0;f.clarity=Math.min(100,f.clarity+20);return {note:id};}if(id==='sanctuaryTruth'){if(f.stage===4){add(s.notes,id);f.stage=5;}return {note:id};}if(id==='finalConsole')return s.notes.includes('landingLog')?{finalPuzzle:'ending'}:{message:'Lee primero el último registro.'};if(Object.hasOwn(NOTES,id)&&s.notes.includes(id))return {note:id};return {message:'El destino de la isla te espera bajo el espejo.'};}
// Director's Cut: optional investigations, unlocked during chapter IV.
export const DIRECTOR_ROUTES=[
 {parent:'harbor',x:105,rooms:['customs','quarantine','wreck'],names:['Aduana de Blacktide','Enfermería de cuarentena','Pecio del Saint Orison'],styles:['dc-customs','dc-quarantine','dc-wreck'],clue:'El manifiesto de cuarentena señala la caja de plomo. Las de madera y cobre estaban vacías.',answers:['MADERA','PLOMO','COBRE'],correct:'PLOMO',hazard:'surge',reward:'El pasajero número 47 figura en la lista de tripulantes y en el registro de defunciones. Era el farero que redactó las cinco normas.'},
 {parent:'village',x:60,rooms:['school','classroom','attic'],names:['Escuela de Blacktide','Aula del eco','Desván de los nombres'],styles:['dc-school','dc-classroom','dc-attic'],clue:'La maestra anotó: la campana de salida suena tres veces. Los niños no deben responder a la segunda voz.',answers:['UNO','DOS','TRES'],correct:'TRES',hazard:'echo',reward:'El cuaderno de asistencia contiene a los mismos alumnos durante cuarenta y cinco años. En la última página todos han firmado con el nombre de Elias.'},
 {parent:'watch',x:220,rooms:['signalhut','cliff','signalvault'],names:['Caseta del telegrafista','Cornisa del vigía','Cámara de señales'],styles:['dc-signalhut','dc-cliff','dc-signalvault'],clue:'El plano del vigía marca el rumbo OESTE para cerrar la señal clandestina. El norte era para la baliza.',answers:['NORTE','ESTE','OESTE'],correct:'OESTE',hazard:'watcher',reward:'El telegrafista había descubierto que las señales no cruzaban el océano. Venían del lugar exacto donde se encontraba el receptor, cuarenta y cinco años antes.'},
 {parent:'house',x:95,rooms:['workshop','darkroom','memorial'],names:['Taller del fotógrafo','Cuarto de revelado','Memorial de las mareas'],styles:['dc-workshop','dc-darkroom','dc-memorial'],clue:'En el reverso de la cámara: revelar primero la placa de VIDRIO. La película de papel y la placa de cobre son pruebas fallidas.',answers:['PAPEL','VIDRIO','COBRE'],correct:'VIDRIO',hazard:null,reward:'En la fotografía de 1891 aparecen Mercer, Ward y un tercer hombre que no proyecta sombra. La inscripción dice: «El relevo nunca llega de fuera».'}
];
export const DIRECTOR_ROOMS=DIRECTOR_ROUTES.flatMap(r=>r.rooms);
const DC_HAZARDS={surge:{period:12,active:7,rule:'La espuma roja anuncia una ola. Cruza el centro durante la calma.'},echo:{period:11,active:6,rule:'Cuando las figuras abren la boca, detente. Avanza durante el silencio.'},watcher:{period:13,active:8,rule:'El vigía barre la cornisa. Evita la franja móvil de su mirada cuando se encienda.'}};
for(const r of DIRECTOR_ROUTES){const [a,b,c]=r.rooms;const clue='dcClue_'+a,seal='dcSeal_'+a,reward='dcReward_'+a;r.clueId=clue;r.sealId=seal;r.rewardId=reward;r.doorId='dcDoor_'+a;
 ROOMS[r.parent].items.push({id:r.doorId,x:r.x,label:'Investigar: '+r.names[0],directorOnly:true});
 ROOMS[a]={name:r.names[0],style:r.styles[0],prev:r.parent,returnX:r.x,next:b,director:true,items:[{id:clue,x:220,label:'Leer pista del expediente'},{id:'dcGuide_'+a,x:455,label:'Advertencia del lugar'}]};
 ROOMS[b]={name:r.names[1],style:r.styles[1],prev:a,next:c,director:true,hazard:r.hazard,items:[{id:'dcPuzzle_'+a,x:545,label:'Resolver mecanismo'}]};
 ROOMS[c]={name:r.names[2],style:r.styles[2],prev:b,next:null,director:true,items:[{id:reward,x:320,label:'Recuperar prueba del expediente'}]};
 NOTES[clue]=['Pista: '+r.names[0],r.clue];NOTES[seal]=['Mecanismo: '+r.names[1],'Has abierto el paso hacia '+r.names[2]+'.'];NOTES[reward]=['Expediente: '+r.names[2],r.reward];
 NOTES['dcGuide_'+a]=['Advertencia: '+r.names[1],r.hazard?DC_HAZARDS[r.hazard].rule:'El revelado requiere una placa correcta. Consulta la nota del taller.'];
}
const directorRoute=room=>DIRECTOR_ROUTES.find(r=>r.rooms.includes(room));
export function directorOpen(s,room){let r=directorRoute(room);return !r||!!s.ghost&&!!s.island?.finished&&(room!==r.rooms[2]||s.notes.includes(r.sealId));}
export function directorCount(s){return DIRECTOR_ROUTES.filter(r=>s.notes.includes(r.rewardId)).length;}
export function directorStatus(s){let r=directorRoute(s.room);if(!r)return '';let h=ROOMS[s.room].hazard,d=s.directorEncounter;return h&&d?`${d.phase>=DC_HAZARDS[h].active?'PELIGRO':'CALMA'} · Percepción ${Math.ceil(d.clarity)}% · ${DC_HAZARDS[h].rule}`:`Expediente ${directorCount(s)}/4 · ${s.notes.includes(r.rewardId)?'Prueba recuperada. Regresa a la isla.':s.notes.includes(r.sealId)?'Recoge la prueba final.':'Lee las pistas y resuelve el mecanismo.'}`;}
export function directorDanger(s){let h=ROOMS[s.room]?.hazard,d=s.directorEncounter;if(!h||!d||d.phase<DC_HAZARDS[h].active)return null;return h==='watcher'?{x:100+(d.phase-8)*88,width:100}:h==='surge'?{x:145,width:350}:{x:0,width:640};}
function directorTick(s,dt,moving){let h=ROOMS[s.room].hazard,d=s.directorEncounter;if(!h||!d||!Number.isFinite(dt)||dt<=0)return [];let old=d.phase,step=Math.min(.1,dt),cfg=DC_HAZARDS[h];d.phase=(d.phase+step)%cfg.period;let band=directorDanger(s),events=[];if((old>=cfg.active)!==(d.phase>=cfg.active))events.push(band?cfg.rule:'El peligro retrocede. Avanza.');if(band&&(h==='echo'?moving:s.x>band.x&&s.x<band.x+band.width))d.clarity=Math.max(0,d.clarity-step*30);if(d.clarity<=0){s.x=40;d.phase=0;d.clarity=100;events.push('La presencia te devuelve a la entrada. Conservas tus pistas.');}return events;}
export function directorSolve(s,id,answer){let r=directorRoute(s.room);if(!r||s.room!==r.rooms[1]||id!=='dcPuzzle_'+r.rooms[0]||!s.notes.includes(r.clueId)||answer!==r.correct||directorDanger(s))return false;add(s.notes,r.sealId);return true;}
export function directorOptions(s,id){let r=directorRoute(s.room);return r&&id==='dcPuzzle_'+r.rooms[0]?r.answers:[];}
function directorInteract(s,id){let door=DIRECTOR_ROUTES.find(r=>r.doorId===id);if(door)return enter(s,door.rooms[0])?{message:'Investigas '+door.names[0]+'.'}:{message:'El expediente se abre durante las frecuencias fantasma.'};let r=directorRoute(s.room);if(!r)return null;if(id===r.clueId||id==='dcGuide_'+r.rooms[0]||id===r.rewardId&&s.notes.includes(r.sealId)){add(s.notes,id);return {note:id};}if(id==='dcPuzzle_'+r.rooms[0])return s.notes.includes(r.sealId)?{message:'El mecanismo ya está resuelto.'}:{directorPuzzle:id};return {message:'No hay nada más que investigar aquí.'};}
function validDirector(s){let d=s.directorEncounter,h=ROOMS[s.room]?.hazard;if(!directorOpen(s,s.room)||DIRECTOR_ROUTES.some(r=>(s.notes.includes(r.sealId)&&!s.notes.includes(r.clueId))||(s.notes.includes(r.rewardId)&&!s.notes.includes(r.sealId))||(!s.ghost&&[r.clueId,r.sealId,r.rewardId,'dcGuide_'+r.rooms[0]].some(n=>s.notes.includes(n)))))return false;return h?!!d&&num(d.phase,0,DC_HAZARDS[h].period)&&num(d.clarity,0,100)&&d.clarity>0:d==null;}

export const ISLAND_ROOMS=['village','chapel','house','harbor','warehouse','forest','watch','tidal','cave','ruin',...PRESENCE_ROOMS,...FINAL_ROOMS,...DIRECTOR_ROOMS];
export const OUTDOORS=['dock','path','village','harbor','forest','watch','tidal'];
export const ISLAND=()=>({minutes:0,energy:100,bells:false,crate:false,beacon:false,sluice:false,finished:false});
export function tide(s){return !s.island||s.island.minutes%360<120?'BAJA':'ALTA';}
export function weather(s){return !s.island?'Niebla':['Niebla','Lluvia','Tormenta','Claro'][Math.floor(s.island.minutes/90)%4];}
export function islandSpeed(s){return s.island?(s.island.energy<25?.8:1)*(OUTDOORS.includes(s.room)&&weather(s)==='Tormenta'?.72:1):1;}
export function startIsland(s){if(!s.night?.finished||s.island)return false;s.island=ISLAND();enter(s,'path',145);return true;}
export function waitIsland(s){if(!s.island||s.island.finished||!['house','tidal','bedroom'].includes(s.room))return false;s.island.minutes+=30;s.island.energy=Math.min(100,s.island.energy+20);return true;}
export function solveIsland(s,id,answer){const i=s.island;if(!i||i.finished)return false;const puzzle={bells:['chapel','BAJO ALTO BAJO','parish'],crate:['warehouse','417','manifest'],beacon:['watch','NORTE','voices'] }[id];if(!puzzle||s.room!==puzzle[0]||!s.notes.includes(puzzle[2])||String(answer).trim().toUpperCase()!==puzzle[1]||id==='beacon'&&(!i.bells||!i.crate))return false;i[id]=true;return true;}
const ITEMS=['oil','fuse','reserve','cloth','spare'];
const flags=['fog','surge','echo','knock','cleaned','repaired','heard','seen','refueled'];
export const NIGHT=()=>({elapsed:0,fuel:65,lens:100,energy:100,dark:0,failed:false,finished:false,events:Object.fromEntries(flags.map(k=>[k,false]))});
export const NEW=()=>({version:4,finale:null,presence:null,ghost:null,island:null,room:'dock',x:80,items:[],notes:[],powered:false,lit:false,signal:false,done:false,minutes:0,night:null});
const bool=(o,k)=>typeof o[k]==='boolean',num=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max;
export function valid(s){if(!s||s.version!==4||!Object.hasOwn(ROOMS,s.room)||!num(s.x,28,612)||!Array.isArray(s.items)||!s.items.every(v=>ITEMS.includes(v))||new Set(s.items).size!==s.items.length||!Array.isArray(s.notes)||!s.notes.every(v=>Object.hasOwn(NOTES,v))||new Set(s.notes).size!==s.notes.length||!['powered','lit','signal','done'].every(k=>bool(s,k))||!num(s.minutes,0,1e8)||s.lit&&!s.powered||s.signal&&!s.notes.includes('signal')||s.done&&!s.signal||!validGhost(s)||!validPresence(s)||!validFinal(s)||!validDirector(s))return false;if(s.island!==null){let i=s.island;if(!i||!s.night?.finished||!num(i.minutes,0,1e8)||!num(i.energy,0,100)||!['bells','crate','beacon','sluice','finished'].every(k=>bool(i,k))||i.bells&&!s.notes.includes('parish')||i.crate&&!s.notes.includes('manifest')||i.beacon&&(!i.bells||!i.crate||!s.notes.includes('voices'))||i.sluice&&(!i.beacon||!s.notes.includes('carving'))||i.finished&&(!i.sluice||!s.notes.includes('threshold'))||s.room==='ruin'&&!i.sluice)return false;}else if(ISLAND_ROOMS.includes(s.room))return false;if(s.night===null)return !s.done&&(!s.powered||s.items.includes('oil')&&s.items.includes('fuse'))&&(!s.signal||s.lit);let n=s.night;return !!n&&s.done&&num(n.elapsed,0,540)&&num(n.fuel,0,100)&&num(n.lens,0,100)&&num(n.energy,0,100)&&num(n.dark,0,150)&&bool(n,'failed')&&bool(n,'finished')&&!(n.failed&&n.finished)&&!!n.events&&flags.every(k=>bool(n.events,k))&&(!s.powered||n.fuel>0)&&(!n.finished||n.elapsed===540&&ready(s));}
export function migrate(s){if(valid(s))return s;if(!s||![1,2,3].includes(s.version))return null;let m={...s,version:4,presence:null,ghost:null,island:s.version===3?s.island:null,night:s.version===1?(s.done?NIGHT():null):s.night};return valid(m)?m:null;}
export function ready(s){let n=s.night;return !!n&&s.powered&&s.lit&&n.lens>=60&&n.events.cleaned&&n.events.repaired&&n.events.heard&&n.events.seen;}
export function objective(s){if(ROOMS[s.room]?.director)return directorStatus(s);if(s.finale)return finalObjective(s);if(s.presence)return presenceObjective(s);if(s.ghost)return ghostObjective(s);let i=s.island;if(i){if(i.finished)return 'Investigación de la isla completada.';if(!s.notes.includes('parish'))return 'Explora el pueblo y lee el registro de la capilla.';if(!i.bells)return 'Reproduce los tres toques del rito en la capilla.';if(!s.notes.includes('manifest'))return 'Investiga el manifiesto del puerto.';if(!i.crate)return 'Abre el cofre del almacén portuario.';if(!s.notes.includes('voices'))return 'Busca la inscripción en el bosque.';if(!i.beacon)return 'Orienta la baliza del puesto de vigilancia.';if(!s.notes.includes('chart'))return 'Busca la carta náutica en la casa del práctico.';if(!s.notes.includes('carving'))return 'Ve a la cala y entra en la caverna durante la marea baja.';if(!i.sluice)return 'Abre la compuerta de piedra.';return 'Examina el monolito del umbral sumergido.';}let n=s.night;if(n){let e=n.events;if(n.failed)return 'La oscuridad ha ganado. Reinicia la guardia.';if(n.finished)return 'Guardia completada. Has sobrevivido hasta el amanecer.';if(!s.powered)return e.surge&&!e.repaired?'Fusible fundido: consigue un repuesto en el sótano y repara el generador.':'Sin corriente: reposta en el generador del almacén.';if(!s.lit)return 'Sube a la linterna y vuelve a encender el faro.';if(e.fog&&!e.cleaned)return 'Sal en la lente: recoge el paño en la cocina y limpia la linterna.';if(e.echo&&!e.heard)return 'Sintoniza 1742 en la sala de radio.';if(e.knock&&!e.seen)return 'Se oyen golpes: inspecciona el espejo del dormitorio.';if(n.fuel<30)return 'Combustible bajo: reposta con la reserva del almacén.';if(n.energy<35)return 'Descansa en el dormitorio o come en la cocina.';if(!s.items.includes('cloth')&&!e.cleaned)return 'Prepara la guardia: busca un paño en la cocina.';if(!s.items.includes('spare')&&!e.repaired)return 'Prepara la guardia: recoge un fusible del sótano.';return n.elapsed===540?'Completa las incidencias de la guardia para cerrar el turno.':'Mantén la luz hasta las 06:00. Explora el faro y vigila los avisos.';}
 if(!s.notes.includes('letter'))return 'Lee la carta de relevo en el embarcadero.';if(!s.items.includes('oil'))return 'Recoge combustible en el sendero.';if(!s.items.includes('fuse'))return 'Encuentra el fusible en el almacén.';if(!s.powered)return 'Repara el generador del almacén.';if(!s.lit)return 'Sube a la linterna y enciende el faro.';if(!s.signal)return 'Regresa a la radio y sintoniza 1891.';return 'Vuelve a la linterna para comenzar la guardia.';}
export function enter(s,room,x=40){if(!Object.hasOwn(ROOMS,room)||!finalRoomOpen(s,room)||!directorOpen(s,room)||ISLAND_ROOMS.includes(room)&&!s.island||room==='ruin'&&!s.island?.sluice||PRESENCE_ROOMS.includes(room)&&(!s.presence||s.presence.stage<PRESENCE_ROOMS.indexOf(room)+1))return false;if(s.presence&&s.room!==room)s.presence.hidden=false;if(s.room!==room){s.directorEncounter=ROOMS[room].hazard?{phase:0,clarity:100}:null;}s.room=room;s.x=Math.max(28,Math.min(612,x));return true;}
function add(a,v){if(!a.includes(v))a.push(v);}function take(a,v){let i=a.indexOf(v);if(i<0)return false;a.splice(i,1);return true;}
export function beginNight(s){s.done=true;s.powered=true;s.lit=true;s.night=NIGHT();return s;}
export function retryNight(s){if(!s.night)return false;const notes=s.notes.filter(x=>!['echo','reflection'].includes(x));Object.assign(s,NEW(),{room:'hall',x:320,items:['oil','fuse'],notes,powered:true,lit:true,signal:true,done:true,night:NIGHT()});add(s.notes,'signal');return true;}
export function interact(s,id){if(!ROOMS[s.room].items.some(a=>a.id===id&&(!a.ghostOnly||s.ghost)&&(!a.presenceOnly||s.presence)&&(!a.directorOnly||s.ghost)))return {message:'No hay nada aquí.'};if(s.finale?.ending||s.finale?.failed||s.presence?.failed)return {message:'El encuentro ha terminado.'};let dc=directorInteract(s,id);if(dc)return dc;if(s.finale)return finalInteract(s,id);let special=presenceInteract(s,id);if(special)return special;let n=s.night,e=n?.events;if(id==='islandRoad'&&!s.island)return {message:'Primero debes sobrevivir a la primera guardia.'};if(s.island){let i=s.island;if(i.finished&&!s.ghost)return {message:'La investigación ha terminado.'};if(s.ghost){let g=s.ghost;if(g.finished&&!s.presence)return {message:'La investigación ha terminado.'};if(!g.finished&&id==='radio')return {ghostRadio:true};if(id==='lamp'&&!g.finished){if(g.stage!==3)return {message:'Primero descifra los tres telegramas.'};g.finished=true;add(s.notes,'ghostend');return {note:'ghostend'};}if(Object.hasOwn(GHOST_ITEMS,id)){if(id==='stationlog'&&g.stage<1||id==='lenslog'&&(!g.decision||g.stage<2))return {message:'Aún no sabes qué buscar aquí.'};add(s.notes,id);return {note:id};}}else if(Object.hasOwn(GHOST_ITEMS,id))return {message:'No hay nada aquí.'};let doors={islandRoad:'village',chapelDoor:'chapel',houseDoor:'house',warehouseDoor:'warehouse',forestRoad:'forest',...(s.ghost?{stairs:'radio',bedDoor:'bedroom',kitchenDoor:'kitchen',cellarDoor:'cellar'}:{})};if(doors[id]){enter(s,doors[id]);return {message:'Entras en '+ROOMS[s.room].name+'.'};}if(id==='shelter'||id==='tideBoard'||id==='bed'){if(i.finished){if(id!=='tideBoard')i.energy=Math.min(100,i.energy+20);return {message:'La marea permanece inmóvil. El paso a la caverna está asegurado.'};}if(!waitIsland(s))return {message:'No puedes esperar aquí.'};return {message:'Pasan 30 minutos. Marea '+tide(s)+'.'};}if(['bells','crate','beacon'].includes(id)){if(i[id])return {message:'Ya has resuelto este mecanismo.'};return {puzzle:id};}if(id==='caveGate'){if(!s.notes.includes('chart'))return {message:'Necesitas la carta náutica de la casa del práctico.'};if(!i.finished&&tide(s)!=='BAJA')return {message:'Marea alta: espera junto a la tabla de mareas.'};enter(s,'cave');return {message:'Entras en la caverna. La salida superior siempre permanece abierta.'};}if(id==='sluice'){if(!i.beacon||!s.notes.includes('carving'))return {message:'Faltan la luz del norte y la inscripción de la caverna.'};i.sluice=true;enter(s,'ruin');return {message:'La compuerta se abre.'};}if(id==='threshold'){add(s.notes,id);i.finished=true;return {note:id};}if(Object.hasOwn(NOTES,id)){add(s.notes,id);return {note:id};}return {message:'El faro queda asegurado hasta el próximo turno.'};}if(n?.failed||n?.finished)return {message:'La guardia ha terminado.'};if(Object.hasOwn(NOTES,id)&&!['signal','echo','reflection'].includes(id)){add(s.notes,id);return {note:id};}
 if(ITEMS.includes(id)){if(s.items.includes(id))return {message:'Ya recogido.'};if(id==='oil'&&n)return {message:'El bidón inicial está vacío.'};if(id==='fuse'&&n)return {message:'Ya instalaste este fusible.'};if(id==='cloth'&&e?.cleaned||id==='spare'&&e?.repaired||id==='reserve'&&e?.refueled)return {message:'Ya utilizaste este material.'};add(s.items,id);return {message:({oil:'Combustible recogido.',fuse:'Fusible recogido.',reserve:'Reserva de combustible recogida.',cloth:'Paño seco recogido.',spare:'Fusible de emergencia recogido.'})[id]};}
 const doors={stairs:'radio',bedDoor:'bedroom',kitchenDoor:'kitchen',cellarDoor:'cellar'};if(doors[id]){enter(s,doors[id]);return {message:'Entras en '+ROOMS[s.room].name+'.'};}
 if(id==='bed'||id==='meal'){if(!n)return {message:'Primero debes poner el faro en marcha.'};n.energy=Math.min(100,n.energy+(id==='bed'?50:30));return {message:id==='bed'?'Recuperas fuerzas.':'El té caliente te devuelve fuerzas.'};}
 if(id==='mirror'){if(!e?.knock)return {message:'Un espejo manchado de sal. Tu reflejo parece normal.'};e.seen=true;add(s.notes,'reflection');return {note:'reflection'};}
 if(id==='generator'){if(!n){if(!s.items.includes('oil')||!s.items.includes('fuse'))return {message:'Necesitas combustible y un fusible.'};s.powered=true;return {message:'El generador vuelve a respirar.'};}if(e.surge&&!e.repaired){if(!take(s.items,'spare'))return {message:'Falta el fusible de emergencia del sótano.'};e.repaired=true;}if(n.fuel<=35&&take(s.items,'reserve')){n.fuel=Math.min(100,n.fuel+65);e.refueled=true;}if(n.fuel<=0)return {message:'Necesitas combustible de reserva.'};s.powered=true;return {message:'Generador operativo. Combustible: '+Math.round(n.fuel)+'%.'};}
 if(id==='lamp'){if(!s.powered)return {message:'No llega electricidad. Repara el generador.'};if(!n&&s.signal){beginNight(s);return {chapter:true};}if(n&&e.fog&&!e.cleaned&&take(s.items,'cloth')){e.cleaned=true;n.lens=100;}s.lit=true;return {message:n?(n.lens<60?'Luz encendida, pero la lente está sucia. Necesitas un paño.':'Luz operativa. Vigila el horizonte.'):'La luz atraviesa la niebla. Algo responde por radio.'};}
 if(id==='radio'){if(!s.powered)return {message:'El receptor no tiene corriente.'};if(!s.lit&&!n)return {message:'Solo estática. Enciende la linterna primero.'};if(n&&!e.echo)return {message:'Silencio en las ondas. Mantente alerta.'};return {radio:true};}return {};}
export function tune(s,f){if(s.room!=='radio'||!s.powered||s.night?.failed||s.night?.finished)return false;if(s.night){if(!s.night.events.echo||Number(f)!==1742)return false;s.night.events.heard=true;add(s.notes,'echo');return true;}if(!s.lit||Number(f)!==1891)return false;s.signal=true;add(s.notes,'signal');return true;}
export function tick(s,seconds,moving=false,gait='walk'){if(ROOMS[s.room]?.director)return directorTick(s,seconds,moving);if(s.finale)return finalTick(s,seconds,moving);if(s.presence)return presenceTick(s,seconds,moving,gait);if(!Number.isFinite(seconds)||seconds<=0)return [];let i=s.island;if(i){if(i.finished)return [];let before=tide(s),w=weather(s);i.minutes+=seconds*2;if(OUTDOORS.includes(s.room))i.energy=Math.max(0,i.energy-seconds*(w==='Tormenta'?.45:.1));return [before!==tide(s)?'La marea cambia: '+tide(s)+'.':'',w!==weather(s)?'El tiempo cambia: '+weather(s)+'.':''].filter(Boolean);}let n=s.night;if(!n){s.minutes=Math.min(139,s.minutes+seconds/6);return [];}if(n.failed||n.finished)return [];let dm=Math.min(540-n.elapsed,seconds*2),messages=[];n.elapsed+=dm;n.energy=Math.max(0,n.energy-dm*.12);if(s.powered){n.fuel=Math.max(0,n.fuel-dm*.13);if(n.fuel===0){s.powered=false;s.lit=false;messages.push('El generador se ha quedado sin combustible.');}}let e=n.events;for(let [at,id,fn,message] of [[45,'fog',()=>{n.lens=35;},'La tormenta cubre la lente de sal.'],[145,'surge',()=>{s.powered=false;s.lit=false;},'Un trueno. El fusible se ha fundido.'],[250,'echo',()=>{},'La radio despierta: 1–7–4–2.'],[365,'knock',()=>{},'Tres golpes en el dormitorio.']])if(n.elapsed>=at&&!e[id]){e[id]=true;fn();messages.push(message);}if(!s.lit||n.lens<60)n.dark=Math.min(150,n.dark+dm);else n.dark=Math.max(0,n.dark-dm*.5);if(n.dark>=150){n.failed=true;messages.push('La oscuridad ha tomado el faro.');}else if(n.elapsed>=540&&ready(s)){n.finished=true;messages.push('Amanece sobre Blacktide.');}return messages;}
export function clock(s){let m=Math.floor(s.island?360+s.island.minutes:s.night?1260+s.night.elapsed:1120+s.minutes)%1440;return `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;}

// Release candidate: bounded, versioned interchange; reject invalid or inconsistent state.
export const SAVE_LIMIT=131072;
export function decodeSave(raw){try{if(typeof raw!=='string'||raw.length>SAVE_LIMIT)return null;const value=JSON.parse(raw);if(value?.format==='drowned-light-save'&&value.schema!==1)return null;const state=migrate(value?.format==='drowned-light-save'?value.state:value);if(!state)return null;return encodeSave(state).length<=SAVE_LIMIT?state:null;}catch{return null;}}
export function encodeSave(state){if(!valid(state))throw new Error('Invalid save');const raw=JSON.stringify({format:'drowned-light-save',schema:1,state});if(raw.length>SAVE_LIMIT)throw new Error('Save too large');return raw;}

// Contextual guidance: no puzzle answers, no teleportation, no state changes.
const GUIDE_DOORS={stairs:'radio',bedDoor:'bedroom',kitchenDoor:'kitchen',cellarDoor:'cellar',islandRoad:'village',chapelDoor:'chapel',houseDoor:'house',warehouseDoor:'warehouse',forestRoad:'forest',caveGate:'cave',sluice:'ruin',cryptDoor:'crypt',cisternDoor:'cistern',refugeDoor:'refuge',mirror:'archive',...Object.fromEntries(DIRECTOR_ROUTES.map(r=>[r.doorId,r.rooms[0]]))};
function guideRoomOpen(s,r){return !!r&&Object.hasOwn(ROOMS,r)&&finalRoomOpen(s,r)&&directorOpen(s,r)&&(!ISLAND_ROOMS.includes(r)||!!s.island)&&(r!=='ruin'||!!s.island?.sluice)&&(!PRESENCE_ROOMS.includes(r)||!!s.presence&&s.presence.stage>=PRESENCE_ROOMS.indexOf(r)+1);}
function guideTarget(s){
 const has=id=>s.notes.includes(id), item=id=>s.items.includes(id), r=directorRoute(s.room), n=s.night,i=s.island,g=s.ghost,p=s.presence,f=s.finale;
 if(f?.ending||f?.failed||p?.failed||p?.finished&&!f||g?.finished&&!p||i?.finished&&!g||n?.failed||n?.finished&&!i)return null;
 if(r){if(has(r.rewardId))return [r.parent,null];if(!has(r.clueId))return [r.rooms[0],r.clueId];const warning='dcGuide_'+r.rooms[0];if(!has(warning))return [r.rooms[0],warning];if(!has(r.sealId))return [r.rooms[1],'dcPuzzle_'+r.rooms[0]];return [r.rooms[2],r.rewardId];}
 if(f){let a=[['archive',has('mercerLedger')?'valve':'mercerLedger'],['gallery',has('galleryWarning')?'gallerySeal':'galleryWarning'],['choir',has('choirWarning')?'choirSeal':'choirWarning'],['observatory',has('alignmentClue')?'alignment':'alignmentClue'],['sanctuary','sanctuaryTruth'],['landing',has('landingLog')?'finalConsole':'landingLog']];return a[f.stage];}
 if(p){return [['cellar','handlamp'],['crypt',has('wardenClue')?'wardSeal':'wardenClue'],['cistern',has('listenerClue')?'silenceSeal':'listenerClue'],['refuge',has('mimicClue')?'truthSeal':'mimicClue'],['bedroom','mirror']][p.stage];}
 if(g){if(!has('coil'))return ['cellar','coil'];if(!has('codebook'))return ['radio','codebook'];if(g.stage===0)return ['radio','radio'];if(g.stage===1)return has('stationlog')?['radio','radio']:['watch','stationlog'];if(!g.decision)return ['radio','radio'];if(g.stage===2)return has('lenslog')?['radio','radio']:['lamp','lenslog'];return ['lamp','lamp'];}
 if(i){if(!has('parish'))return ['chapel','parish'];if(!i.bells)return ['chapel','bells'];if(!has('manifest'))return ['harbor','manifest'];if(!i.crate)return ['warehouse','crate'];if(!has('voices'))return ['forest','voices'];if(!i.beacon)return ['watch','beacon'];if(!has('chart'))return ['house','chart'];if(!has('carving'))return ['cave','carving'];if(!i.sluice)return ['cave','sluice'];return ['ruin','threshold'];}
 if(n){const e=n.events;if(!s.powered){if(e.surge&&!e.repaired&&!item('spare'))return ['cellar','spare'];if(n.fuel<=0&&!item('reserve')&&!e.refueled)return ['store','reserve'];return ['store','generator'];}if(!s.lit)return ['lamp','lamp'];if(e.fog&&!e.cleaned)return item('cloth')?['lamp','lamp']:['kitchen','cloth'];if(e.echo&&!e.heard)return ['radio','radio'];if(e.knock&&!e.seen)return ['bedroom','mirror'];if(n.fuel<30&&!e.refueled)return ['store',item('reserve')?'generator':'reserve'];if(n.energy<35)return ['bedroom','bed'];if(!item('cloth')&&!e.cleaned)return ['kitchen','cloth'];if(!item('spare')&&!e.repaired)return ['cellar','spare'];return null;}
 if(!has('letter'))return ['dock','letter'];if(!item('oil'))return ['path','oil'];if(!item('fuse'))return ['store','fuse'];if(!s.powered)return ['store','generator'];if(!s.lit)return ['lamp','lamp'];if(!s.signal)return ['radio','radio'];return ['lamp','lamp'];
}
function guideEdges(s,id){const room=ROOMS[id],edges=[];for(const [to,x] of [[room.prev,28],[room.next,612]])if(guideRoomOpen(s,to))edges.push({to,x,kind:'edge'});for(const item of room.items){const to=GUIDE_DOORS[item.id];if(!guideRoomOpen(s,to)||item.ghostOnly&&!s.ghost||item.presenceOnly&&!s.presence||item.directorOnly&&!s.ghost||item.id==='mirror'&&!s.finale||s.island&&!s.ghost&&['stairs','bedDoor','kitchenDoor','cellarDoor'].includes(item.id))continue;edges.push({to,x:item.x,kind:'door',id:item.id,label:item.label});}return edges;}
export function guidance(s){const target=guideTarget(s);if(!target)return null;const [room,id]=target;if(s.room===room){if(!id)return null;const item=ROOMS[room].items.find(a=>a.id===id);return item?{room,x:item.x,kind:'item',label:item.label}:null;}
 const queue=[{room:s.room,first:null}],seen=new Set([s.room]);for(let k=0;k<queue.length;k++){const cur=queue[k];for(const e of guideEdges(s,cur.room)){if(seen.has(e.to))continue;seen.add(e.to);const first=cur.first||e;if(e.to===room){if(first.id==='caveGate'&&!s.island.finished&&tide(s)!=='BAJA')return {room,x:165,kind:'item',label:'Tabla de mareas: esperar'};return {room,x:first.x,kind:first.kind,label:first.label||ROOMS[first.to].name};}queue.push({room:e.to,first});}}return null;}

// English reading aid; puzzle tokens remain in Spanish to match the controls.
export const NOTES_EN={
 letter:['Relief letter','October 1936. Mr Ward: the previous keeper has abandoned his post. Keep the light burning until dawn. Do not expect a relief boat before Sunday.'],
 rules:['Five rules','Keep the light burning. Record all signals. Do not reply to unidentified vessels. Do not descend to the foundations at high tide. Check the reflections of anyone who knocks after midnight.'],
 journal:['H. Mercer’s diary','18 October. The radio is saying the name of the Saint Orison again. That ship sank in 1891. I do not remember writing tomorrow’s date.'],
 signal:['Transmission 1891','This is Saint Orison. We see your light. Why are you still there, Mr Ward? — signal received in 1936.'],
 log:['Maintenance log','Reserve fuel is in the storeroom; the emergency fuse is in the cellar. Clean the lens with a dry cloth. If the radio broadcasts again after midnight, write down 1742. It is not a registered frequency.'],
 echo:['Transmission 1742','Elias, do not open the door. Someone is in the bedroom. — The voice is your own.'],
 reflection:['The reflection','In the mirror, the keeper wears a soaking wet coat. When you look away, the reflection does not.'],
 parish:['Parish register','The three strokes of the rite are LOW, HIGH, LOW (BAJO, ALTO, BAJO). The priest wrote that the third must be heard from the harbour.'],
 chart:['Nautical chart, 1891','The cove is accessible at low tide. The first passage opens between six and eight; the tide falls again six hours later.'],
 manifest:['Saint Orison manifest','Three signal crates: 4, 1, 7. The chest in the warehouse holds the beacon key. There is no record of unloading.'],
 voices:['Forester’s inscription','Do not follow the voices. The beacon must point NORTH (NORTE), where no shipping route exists.'],
 watchlog:['Watch log','When the beacon points north, the stone at the cove returns a flash. The bells must have rung first.'],
 carving:['Rock inscription','Only the northern light and the third stroke open the gate. The stone knows nothing of human time.'],
 threshold:['The submerged threshold','The island is not above the sea. The sea is above it. Your arrival date is on the monolith, written forty-five years ago.'],
 coil:['Coil diagram','The receiver has an auxiliary band. Set the frequency to 1260 kHz. The first telegram opens the signal log.'],
 codebook:['Telegraphy handbook',NOTES.codebook[1]],
 ghost1:['Telegram 1260','SOS. The Blacktide station received this message before it was built. Find the station log at the watch post.'],
 stationlog:['Station log','The second channel is 1635 kHz. Do not answer a voice that knows your name. The return message must be recorded.'],
 ghost2:['Telegram 1635','MAR (SEA). Ward, the sea is not outside. Do you read me? The voice sounds like Mercer.'],
 ghostreply:['Reply record','You confirmed reception. The voice answered with three knocks from inside the receiver.'],
 ghostsilent:['Silence record','You remained silent. The voice repeated your name and then vanished.'],
 lenslog:['Lens inscription','Final band: 1924 kHz. The light is a seal, not a guide. Understand the third telegram before operating the lantern mechanism.'],
 ghost3:['Telegram 1924','LUZ (LIGHT). Do not let it die. Beneath the glass, something is learning to breathe.'],
 ghostend:['The impossible frequency','For an instant, the light projects the outline of a city beneath the water. The next watch has already begun somewhere you cannot see.'],
 wardenClue:['The vigil','The guardian of the crypt retreats from a nearby flame. Keep the hand lantern lit and advance towards the seal.'],
 wardSeal:['Seal of the vigil','The figure retreats, but its shadow remains still. Water can be heard beneath the rock. Find the cistern in the cavern.'],
 listenerClue:['Silence','The creature follows footsteps and flame. Turn off the lantern. Stay still until it loses your trail; the central alcove conceals you. Take the seal when the creature is far away.'],
 silenceSeal:['Seal of silence','The creature sinks without a splash. Mercer left a shelter in the forest.'],
 mimicClue:['The reflection','It has no face of its own. It only finds you when you illuminate it. Turn off the lantern; the true image does not flicker.'],
 truthSeal:['Seal of the reflection','The false Mercer dissolves into salt. Return to the mirror in your bedroom.'],
 presenceEnd:['The man in the mirror','Your reflection holds three seals that are no longer in your hands. Behind it is a staircase descending to the ocean floor.'],
 mercerLedger:['Mercer’s ledger','The lens seals a dreaming city. To descend, open the RETURN (RETORNO) valve; the inlet valve feeds the pressure. Mercer did not flee: he stayed inside the mirror.'],
 valveRecord:['Return valve','The pressure falls. Beyond the door, the water rises and falls with the rhythm of breathing.'],
 galleryWarning:['The black tide','A red light heralds the wave. Cross the central section during the calm. The ends of the gallery are safe; wait there.'],
 gallerySeal:['Gate seal','The water retreats. A gigantic shadow passes beneath the floor without touching it.'],
 choirWarning:['The choir','When the mouths open, do not take a step. Advance during the silence. The voices can only follow movement.'],
 choirSeal:['Choir seal','The mouths close. Every one of them had spoken your name, but none knows your face.'],
 lensProof:['Lens plate','Mercer engraved a fourth possibility: return the light to the water without answering its call. Only radio silence can undo the pact without taking his place.'],
 alignmentClue:['Alignment diagram','The prism must point towards LAND (TIERRA), not the sea or sky. That reveals what the lens conceals.'],
 alignmentRecord:['Prism aligned','The light reveals a staircase and the inverted city. At its centre stands a lighthouse identical to Blacktide’s.'],
 sanctuaryTruth:['The pact','The lighthouse does not protect ships. It keeps an entire city suspended between a dream and the world. Each keeper surrenders his name to preserve the seal.'],
 landingLog:['Final record','The boat can leave while the lens remains alive. You can also take Mercer’s place or break the seal. The plate holds a fourth way out, if you never answered.'],
 finalGuardian:['The guardian','Elias returns the light to its axis and signs the log with a name he will soon forget. At dawn, a relief letter arrives. Epilogue: someone keeps the light of Blacktide burning, though nobody remembers who.'],
 finalEscape:['The last boat','The boat crosses the fog. Elias lands on a familiar shore, with salt in his pockets and an impossible date on his watch. Epilogue: each night, a light flickers behind his window.'],
 finalAwaken:['The awakening','Elias breaks the prism. The sea becomes still, and then the city rises without a single wave. Epilogue: nautical charts begin to show streets where there was once only ocean.'],
 finalDrowned:['The drowned light','Elias returns the light to the tide and remains silent. The lighthouse goes dark without waking the city. Epilogue: only water remains where Blacktide stood; a name reappears in the records of 1936.'],
 dcClue_customs:['Clue: Blacktide customs','The quarantine manifest points to the lead box (PLOMO). The wooden and copper boxes were empty.'],
 dcSeal_customs:['Mechanism: Quarantine infirmary','You opened the passage to the wreck of Saint Orison.'],
 dcReward_customs:['Case file: Saint Orison wreck','Passenger number 47 appears on both the crew list and the death register. He was the keeper who wrote the five rules.'],
 dcGuide_customs:['Warning: Quarantine infirmary','Red foam heralds a wave. Cross the centre during the calm.'],
 dcClue_school:['Clue: Blacktide school','The teacher wrote: the dismissal bell rings three times (TRES). The children must not answer the second voice.'],
 dcSeal_school:['Mechanism: Echo classroom','You opened the passage to the attic of names.'],
 dcReward_school:['Case file: Attic of names','The attendance book contains the same pupils for forty-five years. On the last page, all have signed the name Elias.'],
 dcGuide_school:['Warning: Echo classroom','When the figures open their mouths, stop. Move during the silence.'],
 dcClue_signalhut:['Clue: Telegraphist’s hut','The watchman’s chart marks WEST (OESTE) as the heading to close the clandestine signal. North was for the beacon.'],
 dcSeal_signalhut:['Mechanism: Watchman’s ledge','You opened the passage to the signal chamber.'],
 dcReward_signalhut:['Case file: Signal chamber','The telegraphist had discovered that the signals did not cross the ocean. They came from the exact location of the receiver, forty-five years earlier.'],
 dcGuide_signalhut:['Warning: Watchman’s ledge','The watchman sweeps the ledge. Avoid the moving strip of its gaze when it lights up.'],
 dcClue_workshop:['Clue: Photographer’s workshop','On the back of the camera: develop the GLASS (VIDRIO) plate first. The paper film and copper plate are failed trials.'],
 dcSeal_workshop:['Mechanism: Darkroom','You opened the passage to the tide memorial.'],
 dcReward_workshop:['Case file: Tide memorial','The 1891 photograph shows Mercer, Ward and a third man who casts no shadow. The inscription reads: “The relief never comes from outside.”'],
 dcGuide_workshop:['Warning: Darkroom','Development requires the correct plate. Consult the workshop note.']
};


// RC5 locomotion is transient, deliberately outside the persistent save schema.
// The campaign clock and all danger rules remain in tick/enter.
export function createLocomotion(){
 return {velocity:0,stamina:100,exhausted:false,gait:'idle',distance:0,phase:0};
}
export function stopLocomotion(m){
 return {...m,velocity:0,distance:0,gait:'idle'};
}
export function stepLocomotion(m,input,seconds,terrain=1){
 const dt=Number.isFinite(seconds)?Math.max(0,Math.min(.05,seconds)):0;
 if(!dt)return {...m,distance:0};
 const direction=Number.isFinite(input?.direction)?Math.sign(input.direction):0;
 const crouch=!!input?.crouch, wantsRun=!!input?.run&&!crouch&&direction!==0;
 const factor=Number.isFinite(terrain)?Math.max(.4,Math.min(1,terrain)):1;
 let stamina=Number.isFinite(m.stamina)?Math.max(0,Math.min(100,m.stamina)):100;
 let exhausted=!!m.exhausted;
 if(exhausted&&stamina>=28)exhausted=false;
 const run=wantsRun&&!exhausted&&stamina>0;
 const target=direction*(crouch?62:run?188:112)*factor;
 let velocity=Number.isFinite(m.velocity)?m.velocity:0;
 const reversing=target!==0&&velocity!==0&&Math.sign(target)!==Math.sign(velocity);
 const rate=target===0||reversing||Math.abs(target)<Math.abs(velocity)?3000:2200;
 const previous=velocity;
 velocity+=Math.max(-rate*dt,Math.min(rate*dt,target-velocity));
 // Bound braking travel to a few pixels; no continued movement in a menu.
 const distance=(previous+velocity)*dt/2;
 if(run)stamina=Math.max(0,stamina-24*dt);
 else stamina=Math.min(100,stamina+(direction?9:18)*dt);
 if(stamina===0)exhausted=true;
 const moving=Math.abs(distance)>.001;
 const gait=crouch?'crouch':moving?(run?'run':'walk'):'idle';
 const stride=gait==='run'?11:gait==='crouch'?6:9;
 const phase=((Number.isFinite(m.phase)?m.phase:0)+Math.abs(distance)/stride)%12;
 return {velocity,stamina,exhausted,gait,distance,phase};
}

// Pure readout for the Chapter V director. Rules match presenceTick exactly;
// no persisted state, no independent AI that could disagree with the encounter.
export function presenceNoise(gait='walk'){
 return gait==='crouch'?8:gait==='run'?48:26;
}
export function presenceFeedback(s){
 if(!presenceRoom(s))return null;
 const p=s.presence,distance=Math.abs(s.x-p.entityX),kind=['warden','listener','mimic'][p.stage-1],side=p.entityX<s.x?'left':'right';
 const dangerous=p.stage===1?!p.lantern:p.stage===2?!p.hidden&&p.awareness>35:!!p.lantern;
 const range=[105,85,135][p.stage-1],contact=dangerous&&distance<range;
 const state=p.hidden?'hidden':contact?'contact':dangerous?'pursuit':p.stage===1?'repelled':'quiet';
 const text=p.hidden?'OCULTO · Permanece inmóvil':contact?'PELIGRO INMEDIATO · Aléjate':p.stage===1?(p.lantern?'GUARDIÁN · La luz lo repele':'GUARDIÁN · Enciende el farol'):p.stage===2?(p.lantern?'OYENTE · Apaga el farol':dangerous?'OYENTE · Te ha oído':'OYENTE · Agáchate para reducir el ruido'):(p.lantern?'IMITADOR · Apaga el farol':'IMITADOR · Mantén la oscuridad');
 return {kind,side,state,distance,range,contact,dangerous,text,pan:Math.max(-1,Math.min(1,(p.entityX-s.x)/220)),intensity:Math.max(0,1-distance/400)};
}

// RC7: pure instrument readouts and bounded, transient bell sequence.
// The canonical tune/solveIsland functions remain the only progression commits.
export function radioInstrument(s,value){
 const f=Number(value),validFrequency=String(value).trim()!==''&&Number.isInteger(f)&&f>=1000&&f<=2000;
 const available=s.room==='radio'&&s.powered&&!s.island&&!s.night?.failed&&!s.night?.finished&&(s.night?!!s.night.events.echo:!!s.lit);
 const target=s.night?1742:1891;
 const strength=available&&validFrequency?Math.max(0,100-Math.abs(f-target)*2):0;
 return {frequency:validFrequency?f:null,strength,locked:strength===100,available};
}
export function bellSequence(sequence,tone){
 const clean=Array.isArray(sequence)?sequence.filter(x=>x==='BAJO'||x==='ALTO').slice(0,3):[];
 if((tone==='BAJO'||tone==='ALTO')&&clean.length<3)clean.push(tone);
 return clean;
}

// Maintenance is a local instrument session; no partial operation can alter
// campaign state. The original interaction remains the authoritative commit.
export function machineryPlan(s,id){
 if(s.island||s.finale||s.presence||!['generator','lamp'].includes(id))return null;
 const n=s.night,probe=JSON.parse(JSON.stringify(s)),result=interact(probe,id);
 if(result.chapter||probe.room!==s.room)return null;
 const actions=[];
 if(id==='generator'&&probe.powered){
  if(!n&&!s.powered){actions.push('fuel','fuse');}
  if(n&&probe.night.events.repaired&&!n.events.repaired)actions.push('fuse');
  if(n&&probe.night.events.refueled&&!n.events.refueled)actions.push('fuel');
  if(actions.length||!s.powered)actions.push('start');
 }else if(id==='lamp'&&probe.lit){
  if(n&&probe.night.events.cleaned&&!n.events.cleaned)actions.push('clean-left','clean-center','clean-right');
  if(!s.lit)actions.push('light');
 }
 return actions.length?{id,actions}:null;
}
export function machineryStep(plan,completed,action){
 const done=[];if(Array.isArray(completed))for(let i=0;i<plan.actions.length&&completed[i]===plan.actions[i];i++)done.push(completed[i]);
 if(done.length>=plan.actions.length)return {completed:done,complete:true,accepted:false};
 if(action!==plan.actions[done.length])return {completed:done,complete:false,accepted:false};
 const next=[...done,action];return {completed:next,complete:next.length===plan.actions.length,accepted:true};
}

// RC7.2: local mechanism controls. No persistent fields and no automatic
// puzzle completion. Existing clue gates and solvers are still authoritative.
export const ANCIENT_POSITIONS=Object.freeze({
 beacon:Object.freeze(['NORTE','ESTE','SUR','OESTE']),
 valve:Object.freeze(['ENTRADA','RETORNO','CIERRE']),
 alignment:Object.freeze(['MAR','CIELO','TIERRA'])
});
export function turnAncientWheel(index,delta,count){
 if(!Number.isInteger(count)||count<2||count>10)return 0;
 const i=Number.isInteger(index)?index:0,d=Number.isInteger(delta)?delta:0;
 return ((i+d)%count+count)%count;
}
export function ancientAnswer(id,positions){
 if(!Array.isArray(positions))return null;
 if(id==='crate')return positions.length===3&&positions.every(n=>Number.isInteger(n)&&n>=0&&n<=9)?positions.join(''):null;
 const options=ANCIENT_POSITIONS[id];
 return options&&positions.length===1&&Number.isInteger(positions[0])?options[positions[0]]??null:null;
}

// RC8: pure sound mix model. Audio never modifies the world or its save.
export function abyssSoundscape(s,gait='idle',stamina=100){
 const room=ROOMS[s.room],outdoor=OUTDOORS.includes(s.room),w=weather(s);
 const f=presenceFeedback(s),hazard=directorDanger(s);
 const hidden=f?.state==='hidden';
 const finalHazard=s.finale&&!s.finale.failed&&!s.finale.ending&&['gallery','choir'].includes(s.room)&&FINAL_ROOMS[s.finale.stage]===s.room&&s.finale.phase>=6;
 const darkness=s.night&&!s.island?Math.max(0,Math.min(1,s.night.dark/150)):0;
 const tension=Math.min(1,Math.max(darkness*.85,f?.contact?1:f?.dangerous?.45+(f.intensity||0)*.35:hidden?.12:0,(hazard||finalHazard)?.72:0));
 const fatigue=Math.max(0,Math.min(1,1-(Number.isFinite(stamina)?stamina:100)/100));
 const running=gait==='run';
 const breath=Math.min(1,Math.max(fatigue*.65,running?.55:0,tension*.7));
 const shore=outdoor&&['coast','harbor','tidal','landing','watch'].includes(room?.style);
 const rain=w==='Tormenta'?.095:w==='Lluvia'?.055:0;
 const machine=!!s.powered&&['store','lamp','radio'].includes(s.room);
 return {tension,breath,heartbeat:tension>=.35,beatInterval:Math.max(.45,1.05-tension*.57),
  wave:shore?.055:0,rain:rain*(outdoor?1:.22),machine:machine?.026:0,
  storm:outdoor&&w==='Tormenta',quiet:hidden,musicGain:Math.max(.22,1-tension*.65),
  surface:shore?'shore':outdoor?'earth':['hall','bedroom','radio','kitchen','store'].includes(s.room)?'wood':'stone',
  pan:f?.pan??0};
}
