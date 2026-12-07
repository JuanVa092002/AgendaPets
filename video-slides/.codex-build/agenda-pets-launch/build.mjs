import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const workspaceDir = "D:\\Projects_Generation\\AgendaPets";
const SKILL_DIR = "C:\\Users\\JuanC\\.codex\\plugins\\cache\\openai-primary-runtime\\presentations\\26.909.11814\\skills\\presentations";
const TMP_DIR = path.join(workspaceDir, ".codex-build", "agenda-pets-launch");
const FINAL_PPTX = path.join(workspaceDir, "output", "AgendaPets_Lanzamiento_Startup_Video_Reubicado.pptx");
const RUNTIME_PYTHON = "C:\\Users\\JuanC\\.cache\\codex-runtimes\\codex-primary-runtime\\dependencies\\python\\python.exe";
const { resolvePresentationFont, finalizePresentation } = await import(pathToFileURL(path.join(SKILL_DIR, "container_tools/artifact_tool_utils.mjs")).href);
await fs.mkdir(TMP_DIR, { recursive: true });
await fs.mkdir(path.dirname(FINAL_PPTX), { recursive: true });
const font = resolvePresentationFont({ fontFamily: "Arial" });
const W = 1280, H = 720;
// Palette matched to AgendaPets_VC_Pitch_PreSeed_Final.pptx: forest, ivory, lime and coral.
const C = { ink: "#102820", sub: "#6E7C75", sage: "#C7FF4E", deep: "#103F35", mist: "#F3F2EA", bg: "#F3F2EA", white: "#FFFFFF", sand: "#E7E8DF", gold: "#FF705D", muted: "#6E7C75" };
const p = Presentation.create({ slideSize: { width: W, height: H } });
const asset = async (rel) => new Uint8Array(await fs.readFile(path.join(workspaceDir, rel)));
const img = {};
for (const [k, v] of Object.entries({landing:"video/public/screenshots/landing_page.png", services:"video/public/screenshots/paso1_servicios.png", pet:"video/public/screenshots/paso2_mascota.png", availability:"video/public/screenshots/paso3_fecha_hora.png", confirm:"video/public/screenshots/cita_confirmada_modal.png", admin:"video/public/screenshots/admin_mis_servicios.png", logo:"video/public/assets/logo.png"})) img[k] = await asset(v);

function box(s, text, x, y, w, h, size=22, color=C.ink, bold=false, align="left") { const o=s.shapes.add({geometry:"textbox",position:{left:x,top:y,width:w,height:h},fill:"none",line:{fill:"none",width:0}}); o.text=text; o.text.style={typeface:font,fontSize:size,color,bold,autoFit:"shrink",paragraphAlignment:align,verticalAlignment:"middle"}; return o; }
function rect(s,x,y,w,h,fill,r=0){return s.shapes.add({geometry:r?"roundRect":"rect",position:{left:x,top:y,width:w,height:h},fill,line:{fill:"none",width:0},borderRadius:r||undefined});}
function divider(s){ rect(s,72,131,1136,2,C.sage); }
function title(s,t,sub=""){ box(s,t,72,48,1040,58,34,C.ink,true); if(sub) box(s,sub,72,102,1040,25,15,C.sub,false); divider(s); }
function note(s,t){s.speakerNotes.textFrame.setText(t);}
function product(s, bytes, alt, x,y,w,h){ s.images.add({blob:bytes,contentType:"image/png",alt,fit:"contain",position:{left:x,top:y,width:w,height:h},geometry:"roundRect",borderRadius:"rounded-2xl"}); }

// 1. Cover
{ const s=p.slides.add(); s.background.fill=C.deep; rect(s,0,0,W,H,C.deep); s.images.add({blob:img.landing,contentType:"image/png",alt:"AgendaPets landing page",fit:"cover",position:{left:700,top:0,width:580,height:720}}); rect(s,650,0,170,720,"#174F43"); s.images.add({blob:img.logo,contentType:"image/png",alt:"AgendaPets logo",fit:"contain",position:{left:76,top:80,width:225,height:62}}); box(s,"La reserva que libera tiempo para cuidar mascotas",76,188,540,215,48,C.white,true); box(s,"Lanzamiento de producto\nPlataforma web para peluquerías de mascotas",76,438,455,70,21,"#DCE6DF"); box(s,"AGENDA PETS  |  2026",76,626,320,22,14,C.sage,true); note(s,"Activos de AgendaPets suministrados por el proyecto."); }

// 2 Problem
{ const s=p.slides.add(); s.background.fill=C.bg; title(s,"El costo oculto de una cita", "La operación manual interrumpe el trabajo que más importa"); box(s,"Cada reserva compite con la atención al animal",72,180,650,56,32,C.deep,true); box(s,"Cuando una peluquería depende de llamadas y mensajes, el cliente espera una respuesta y el equipo deja de atender su operación.",72,255,560,112,21,C.sub); const items=[["Cliente","No sabe qué servicios, precios u horarios están disponibles"],["Equipo","Interrumpe el cuidado para responder y coordinar"],["Negocio","Pierde visibilidad sobre su agenda y sus servicios"]]; items.forEach((it,i)=>{const y=424+i*72; rect(s,72,y,22,22,C.sage,11); box(s,it[0],116,y-4,145,28,19,C.ink,true); box(s,it[1],280,y-4,680,30,18,C.sub);}); box(s,"La coordinación debería ocurrir sin fricción, incluso cuando el equipo está ocupado.",72,654,900,24,17,C.deep,true); note(s,"Problema basado en el guion y storyboard internos del proyecto."); }

// 3 Insight
{ const s=p.slides.add(); s.background.fill=C.mist; title(s,"Dos expectativas que hoy chocan"); rect(s,72,186,522,366,C.white,28); rect(s,686,186,522,366,C.white,28); box(s,"Dueño de mascota",112,222,390,40,26,C.deep,true); box(s,"Quiere ver opciones claras y reservar a su ritmo.",112,294,388,78,27,C.ink,true); box(s,"Servicios\nPrecio\nHorario",112,418,230,88,19,C.sub); box(s,"Peluquería",726,222,390,40,26,C.deep,true); box(s,"Necesita mantener el foco en el cuidado y la operación.",726,294,388,78,27,C.ink,true); box(s,"Agenda\nServicios\nPrecios",726,418,230,88,19,C.sub); box(s,"AgendaPets alinea ambas experiencias en una misma reserva.",72,607,1000,40,25,C.sage,true); note(s,"Insight basado en el guion interno del lanzamiento."); }

function addProductDeepDive(){ const s=p.slides.add(); s.background.fill=C.deep; box(s,"El producto detrás de la experiencia",72,56,560,52,38,C.white,true); box(s,"AgendaPets reúne la información que antes vivía en mensajes dispersos",72,128,560,64,24,"#DCE6DF"); product(s,img.services,"Pantalla de servicios de AgendaPets",650,70,550,520); box(s,"La reserva empieza con información clara",72,258,485,105,36,C.white,true); box(s,"Servicios y precios visibles.\nDatos de la mascota.\nHorarios disponibles.\nConfirmación y gestión de la cita.",72,410,420,150,21,"#DCE6DF"); box(s,"Pantalla real del producto",72,648,520,20,14,C.sage); note(s,"Captura de producto suministrada por AgendaPets. Funcionalidades demostradas en el storyboard interno."); }

// 4 Video: after the problem, before product details.
// Video placeholder, intended for the presenter to replace with the final product video.
{ const s=p.slides.add(); s.background.fill=C.deep; box(s,"AgendaPets en acción",72,58,760,52,40,C.white,true); box(s,"Video: qué es AgendaPets y cómo funciona para cada lado de la reserva",72,118,850,32,21,"#DCE6DF"); rect(s,72,196,760,428,"#174F43",24); rect(s,388,344,128,128,C.sage,64); box(s,"▶",420,359,65,65,46,C.deep,true,"center"); box(s,"INSERTAR VIDEO AQUÍ",265,526,380,26,16,C.sage,true,"center"); box(s,"Cliente",900,233,220,28,19,C.sage,true); box(s,"Explora servicios\nRegistra su mascota\nElige un horario\nConfirma su cita",900,278,240,128,23,C.white,true); box(s,"Administrador",900,463,220,28,19,C.sage,true); box(s,"Mantiene servicios, precios y disponibilidad actualizados.",900,508,236,86,22,C.white,true); note(s,"Placeholder para el video de AgendaPets. Reemplazar el rectángulo central con el archivo de video antes de la presentación."); }

// 5 Product deep dive: follows the product video without repeating its narrative.
addProductDeepDive();

// 6 Customer flow
{ const s=p.slides.add(); s.background.fill=C.bg; title(s,"Reserva en cuatro pasos", "Una ruta simple desde el servicio hasta la confirmación"); const steps=[["1","Elegir servicios",img.services],["2","Registrar mascota",img.pet],["3","Seleccionar horario",img.availability],["4","Confirmar cita",img.confirm]]; steps.forEach((a,i)=>{const x=72+i*286; rect(s,x,192,250,52,C.deep,18); box(s,a[0],x+16,202,28,25,20,C.sage,true); box(s,a[1],x+54,201,180,28,17,C.white,true); product(s,a[2],a[1],x,270,250,285);}); box(s,"El cliente conserva control sobre su tiempo y su cita.",72,622,850,34,27,C.deep,true); note(s,"Capturas de producto suministradas por AgendaPets. Los pasos representan la funcionalidad demostrada en el storyboard interno."); }

// 6 operational value
{ const s=p.slides.add(); s.background.fill=C.white; title(s,"Una agenda que trabaja con el equipo", "El panel administrativo mantiene la oferta actualizada"); product(s,img.admin,"Panel administrativo de AgendaPets",720,180,460,420); box(s,"Operación centralizada",72,195,480,45,32,C.deep,true); box(s,"La peluquería mantiene sus servicios, precios y duración actualizados desde su panel administrativo.",72,270,520,100,23,C.sub); box(s,"Menos coordinación manual.\nMás claridad para el cliente.\nUna oferta que refleja la operación real.",72,433,510,120,25,C.ink,true); box(s,"El producto no reemplaza el cuidado. Protege el tiempo para hacerlo bien.",72,630,530,45,20,C.sage,true); note(s,"Captura del panel administrativo suministrada por AgendaPets. Claim basado en el storyboard interno."); }

// 7 proof
{ const s=p.slides.add(); s.background.fill=C.mist; title(s,"Lo que ya funciona", "El lanzamiento se apoya en flujos demostrados por el producto"); const facts=[["Catálogo","Servicios y precios en COP"],["Mascota","Ficha con datos relevantes para la atención"],["Disponibilidad","Horarios consultables y bloqueo de turnos ocupados"],["Autogestión","Confirmar, reprogramar y cancelar citas"],["Panel admin","Edición de servicio, precio, duración y visibilidad"]]; facts.forEach((a,i)=>{let y=170+i*85; rect(s,72,y,490,61,C.white,16); box(s,a[0],96,y+13,150,27,18,C.deep,true); box(s,a[1],254,y+11,285,32,16,C.sub);}); product(s,img.confirm,"Confirmación de reserva AgendaPets",650,170,500,390); box(s,"Sin pagos online ni recordatorios automáticos en esta versión.",650,596,510,42,17,C.muted); note(s,"Claims verificados en README-render.md del proyecto. La nota limita explícitamente funcionalidades no incluidas."); }

// 8 vision
{ const s=p.slides.add(); s.background.fill=C.deep; box(s,"Una entrada precisa a un mercado grande",72,62,880,54,38,C.white,true); box(s,"Empezamos por la operación de pequeños negocios de grooming",72,126,680,32,21,"#DCE6DF"); const phases=[["Ahora","Reservas y operación de servicios"],["Después","Mejor coordinación con clientes"],["Visión","Infraestructura digital para el cuidado de mascotas"]]; phases.forEach((a,i)=>{const x=72+i*370; rect(s,x,255,328,172,"#174F43",22); box(s,a[0],x+28,283,240,28,19,C.sage,true); box(s,a[1],x+28,330,270,62,25,C.white,true);}); box(s,"La expansión futura queda marcada como próxima etapa, no como promesa presente.",72,580,930,28,18,C.sage); note(s,"Visión basada en el storyboard interno. Las etapas posteriores se presentan como futuras."); }

// 9 market narrative
{ const s=p.slides.add(); s.background.fill=C.bg; title(s,"La oportunidad", "Digitalizar una tarea diaria antes de resolver problemas más amplios"); box(s,"Una cita parece pequeña.",72,208,600,58,38,C.deep,true); box(s,"Pero para un negocio, la agenda toca la relación con el cliente, la capacidad del equipo y la calidad de la operación.",72,290,570,120,25,C.sub); rect(s,742,190,380,330,C.white,28); box(s,"Punto de entrada",784,234,260,25,18,C.sage,true); box(s,"Reservas",784,280,270,53,34,C.ink,true); box(s,"Base para una plataforma que acompaña el crecimiento del negocio.",784,365,265,85,21,C.sub); box(s,"La propuesta de AgendaPets comienza donde el valor resulta visible desde el primer día.",72,592,1000,45,25,C.ink,true); note(s,"Narrativa estratégica. No incluye métricas de mercado no suministradas por el usuario."); }

// 10 closing
{ const s=p.slides.add(); s.background.fill=C.deep; s.images.add({blob:img.logo,contentType:"image/png",alt:"AgendaPets logo",fit:"contain",position:{left:72,top:68,width:250,height:70}}); box(s,"Menos tiempo coordinando citas.",72,232,850,70,43,C.white,true); box(s,"Más tiempo cuidando mascotas.",72,310,850,70,43,C.white,true); box(s,"AgendaPets está listo para convertir la reserva en una mejor experiencia para clientes y peluquerías.",72,438,710,70,24,"#DCE6DF"); box(s,"Lanzamiento de producto",72,616,350,24,16,C.sage,true); note(s,"Cierre de lanzamiento basado en el guion interno de AgendaPets."); }

const candidatePath = path.join(TMP_DIR,"candidate.pptx");
await (await PresentationFile.exportPptx(p)).save(candidatePath);
const requirements={explicitTotalSlideCount:11,requiredNativeTableOwnerSlides:[],requiredNativeChartOwnerSlides:[]};
await finalizePresentation({ ...requirements, workspaceDir, candidatePath, finalPath: FINAL_PPTX, pythonExecutable:RUNTIME_PYTHON, integrityValidatorPath:path.join(SKILL_DIR,"container_tools/inspect_presentation_package_integrity.py"), layoutValidatorPath:path.join(SKILL_DIR,"container_tools/inspect_presentation_layout_geometry.py"), layoutArgs:["--expected-slide-size-emu","12192000,6858000","--validate-bullet-geometry","--validate-heading-fit"], fontPolicy:{basis:"design",families:[font]}, verifyArtifactToolImport:true, receiptPath:path.join(TMP_DIR,"AgendaPets_video_reubicado.validation.json") });
for(let i=0;i<p.slides.length;i++){ const out=await p.export({slide:p.slides.getItemAt(i),format:"png",scale:1}); await fs.writeFile(path.join(TMP_DIR,`slide-${i+1}.png`),new Uint8Array(await out.arrayBuffer())); }
const montage=await p.export({format:"webp",montage:true,scale:0.6}); await fs.writeFile(path.join(TMP_DIR,"montage.webp"),new Uint8Array(await montage.arrayBuffer()));
console.log(FINAL_PPTX);
