let catalogo=[];
let ocupadas=[];
let borradorId=null;
const HORAS=["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00"];
const DIAS=["LUN","MAR","MIÉ","JUE","VIE","SÁB"];
const DIA_NOM=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const MESES=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const $=id=>document.getElementById(id);
const estado={paso:1,maxPaso:1,volverARevision:false,ids:[],fecha:null,hora:null,mesVista:new Date(),semanaInicio:inicioSemana(new Date()),reprogramarId:null,citaOriginal:null};
let snapshotRevision=null;
let configuracionHorarios = null;

const money=n=>"$ "+Number(n||0).toLocaleString("es-CO");
const servicios=()=>catalogo.filter(s=>s.visible!==false).map(s=>({...s,id:Number(s.id),precio:Number(s.precio||0)}));
const elegidos=()=>servicios().filter(s=>estado.ids.includes(Number(s.id)));
const total=()=>elegidos().reduce((a,s)=>a+Number(s.precio||0),0);
const etiqueta=()=>{const e=elegidos();return e.length>1?`${e[0].nombre} +${e.length-1}`:(e[0]?.nombre||"");};
const icono=n=>{n=String(n).toLowerCase();if(n.includes("uña"))return"bi-heart";if(n.includes("corte"))return"bi-scissors";if(n.includes("spa")||n.includes("premium"))return"bi-stars";if(n.includes("dental"))return"bi-award";if(n.includes("baño")||n.includes("bano"))return"bi-droplet";return"bi-paw-fill";};
const ymd=f=>{const d=new Date(f);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;};
const hoy=ymd(new Date());
const avis=(titulo,texto,icon="warning")=>Swal.fire({title:titulo,text:texto,icon,confirmButtonColor:"#7C9A4A"});

function inicioSemana(f){const d=new Date(f),n=d.getDay();d.setDate(d.getDate()+(n===0?-6:1-n));d.setHours(0,0,0,0);return d;}

const abierta = (iso, h) => {
    const diaIndice = new Date(iso + "T00:00:00").getDay();
    const mapaDias = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
    const claveDia = mapaDias[diaIndice];

    if (!configuracionHorarios || !configuracionHorarios[claveDia]) {
        if (diaIndice === 0) return false;
        if (diaIndice === 6) return h >= "09:00" && h < "16:00";
        return h >= "08:00" && h < "17:00";
    }

    const reg = configuracionHorarios[claveDia];
    if (!reg.activo) return false;

    return h >= reg.inicio && h < reg.fin;
};
const ocupada=(iso,h)=>ocupadas.find(c=>c.fecha===iso&&c.hora===h&&Number(c.id||0)!==Number(estado.reprogramarId||0));
const clock=h=>{const n=Number(h.slice(0,2));return`${String(n).padStart(2,"0")}.00 ${n<12?"AM":"PM"}`;};
const rango=h=>{const n=Number(h.slice(0,2));return`${n%12||12} ${n<12?"AM":"PM"} - ${(n+1)%12||12} ${n+1<12?"AM":"PM"}`;};
const ampm=h=>{const[H,M]=h.split(":");const n=Number(H);return`${n%12||12}:${M} ${n<12?"a. m.":"p. m."}`;};

const mascota=()=>{
    const s=window.AgendaAuth?.sesion?.();
    return{nombre:$("mascota-nombre").value.trim(),tipo:$("mascota-tipo").value,raza:$("mascota-raza").value.trim(),tamano:$("mascota-tamano").value,dueno:($("dueno-nombre")?.value||"").trim()||s?.nombre||"",correo:($("dueno-correo")?.value||"").trim()||s?.email||"",notas:$("mascota-notas").value.trim()};
};

function pintarPick(){
    const n=estado.ids.length,bits=[n?`${n} servicio${n>1?"s":""} · ${money(total())}`:"Elige un servicio"];
    if(estado.fecha&&estado.hora)bits.push(`${estado.fecha.slice(8)} ${MESES[Number(estado.fecha.slice(5,7))-1].slice(0,3)} · ${ampm(estado.hora)}`);
    $("reserva-pick").textContent=bits.join(" · ");

    const tkServ=$("tk-servicios"),tkMasc=$("tk-mascota"),tkFec=$("tk-fecha"),tkTot=$("tk-total");
    if(tkServ){
        const row=tkServ.closest("li");
        if(row)row.classList.add("is-services-row");
        if(n){
            tkServ.innerHTML=`<div class="reserva-ticket__items">${elegidos().map(s=>`<div class="reserva-ticket__item"><span>${s.nombre}</span><span>${money(s.precio)}</span></div>`).join("")}</div>`;
        }else{
            tkServ.textContent="Por elegir";
        }
    }
    if(tkMasc){
        const m=mascota();
        const parts=[m.nombre,m.tipo,m.tamano].filter(Boolean);
        tkMasc.textContent=parts.length?parts.join(" · "):"Por completar";
    }
    if(tkFec)tkFec.textContent=(estado.fecha&&estado.hora)?`${estado.fecha.slice(8)} ${MESES[Number(estado.fecha.slice(5,7))-1].slice(0,3)} · ${ampm(estado.hora)}`:"Por elegir";
    if(tkTot)tkTot.textContent=money(total());
}

function pintarServicios(){
    const lista=servicios();
    $("lista-servicios").innerHTML=lista.length?lista.map(s=>`
        <button type="button" class="reserva-card ${estado.ids.includes(Number(s.id))?"is-selected":""}" data-id="${s.id}">
            <i class="check"></i>
            <span class="ico"><i class="bi ${icono(s.nombre)}"></i></span>
            <span><h2>${s.nombre}</h2><p>${s.descripcion||""}</p></span>
            <span><strong>${money(s.precio)}</strong><small>${s.duracion||""}</small></span>
        </button>`).join(""):`<p class="lead">Aún no hay servicios en el panel de la peluquería.</p>`;
    pintarPick();
}

function pintarFecha(){
    const v=estado.mesVista,y=v.getFullYear(),m=v.getMonth(),off=new Date(y,m,1).getDay(),tot=new Date(y,m+1,0).getDate();
    let h=`<div class="cal-top"><button type="button" data-mes="-1"><i class="bi bi-chevron-left"></i></button><strong>${MESES[m]} ${y}</strong><button type="button" data-mes="1"><i class="bi bi-chevron-right"></i></button></div><table><thead><tr>${["D","L","M","M","J","V","S"].map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>`;
    let d=1-off;
    for(let f=0;f<6;f++){
        h+="<tr>";
        for(let c=0;c<7;c++){
            if(d<1||d>tot)h+="<td></td>";
            else{
                const iso=ymd(new Date(y,m,d));
                const claveDia = DIA_NOM[new Date(iso + "T00:00:00").getDay()].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
                const estaCerrado = configuracionHorarios && configuracionHorarios[claveDia] ? !configuracionHorarios[claveDia].activo : new Date(iso + "T00:00:00").getDay() === 0;
                const past = iso < hoy || estaCerrado;

                h+=`<td><button type="button" class="${estado.fecha===iso?"is-on":""}" data-fecha="${iso}" ${past?"disabled":""}>${d}</button></td>`;
            }
            d++;
        }
        h+="</tr>";
    }
    $("mini-calendario").innerHTML=h+"</tbody></table>";
    if(!estado.fecha){
        $("dia-elegido").textContent="Selecciona un día";
        $("lista-horas").innerHTML="";
        pintarGrilla();
        return;
    }
    const[yy,mm,dd]=estado.fecha.split("-");
    $("dia-elegido").textContent=`${dd} de ${MESES[Number(mm)-1]}`;
    const libres=HORAS.filter(hr=>abierta(estado.fecha,hr)&&!ocupada(estado.fecha,hr)),man=libres.filter(hr=>hr<"13:00"),tar=libres.filter(hr=>hr>="13:00");
    const grupo=(titulo,arr)=>arr.length?`<div class="hora-grupo"><small>${titulo}</small><div>${arr.map(hr=>`<button type="button" class="hora ${estado.hora===hr?"is-on":""}" data-hora="${hr}">${ampm(hr)}</button>`).join("")}</div></div>`:"";
    $("lista-horas").innerHTML=libres.length?grupo("Mañana",man)+grupo("Tarde",tar):`<p class="lead">No hay horarios libres este día.</p>`;
    pintarGrilla();
}

function pintarGrilla(){
    const ini=estado.semanaInicio,q=($("buscar-cita").value||"").trim().toLowerCase(),dias=[...Array(6)].map((_,i)=>{const d=new Date(ini);d.setDate(ini.getDate()+i);return d;});
    $("semana-titulo").textContent=`${MESES[ini.getMonth()]} ${ini.getFullYear()}`;
    let h=`<div class="agenda-grid__cell is-head">GMT-5</div>`;
    h+=dias.map(d=>`<div class="agenda-grid__cell is-head">${DIAS[d.getDay()===0?6:d.getDay()-1]} ${d.getDate()}</div>`).join("");
    HORAS.forEach(hora=>{
        h+=`<div class="agenda-grid__cell is-time ${hora===estado.hora||(!estado.hora&&hora==="10:00")?"is-now":""}"><span>${clock(hora)}</span></div>`;
        dias.forEach(d=>{
            const iso=ymd(d),oc=ocupada(iso,hora),ok=abierta(iso,hora)&&iso>=hoy,sel=estado.fecha===iso&&estado.hora===hora;
            const hide=q&&oc&&!`${oc.servicio||"reservado"} ${oc.mascota||""}`.toLowerCase().includes(q);
            const cls=!ok||hide?"is-libre":oc?"is-ocupado":sel?"is-libre is-on":"is-libre";
            const txt=!hide&&oc?`Reservado<br>${rango(hora)}`:sel?`${etiqueta()}<br>${rango(hora)}`:"";
            h+=`<div class="agenda-grid__cell"><button type="button" class="agenda-slot ${cls}" data-fecha="${iso}" data-hora="${hora}" ${!ok||oc?"disabled":""}>${txt}</button></div>`;
        });
    });
    $("grilla-semana").innerHTML=h;
}

function guardarSnapshot(){snapshotRevision={ids:[...estado.ids],fecha:estado.fecha,hora:estado.hora,mascota:mascota()};}

function restaurarSnapshot(){
    if(!snapshotRevision)return;
    estado.ids=[...snapshotRevision.ids];estado.fecha=snapshotRevision.fecha;estado.hora=snapshotRevision.hora;
    const m=snapshotRevision.mascota;
    $("mascota-nombre").value=m.nombre;$("mascota-tipo").value=m.tipo;$("mascota-raza").value=m.raza;$("mascota-tamano").value=m.tamano;
    if($("dueno-nombre"))$("dueno-nombre").value=m.dueno||"";
    if($("dueno-correo"))$("dueno-correo").value=m.correo||"";
    $("mascota-notas").value=m.notas;
    snapshotRevision=null;
}

function irAEditar(paso){guardarSnapshot();estado.volverARevision=true;mostrarPaso(paso);}

function pintarResumen(){
    const m=mascota(),esBorrador=Boolean(borradorId);
    const fechaParts=estado.fecha?estado.fecha.split("-"):null;
    const diaNom=estado.fecha?DIA_NOM[new Date(estado.fecha+"T00:00:00").getDay()]:"";
    const inicial=(m.nombre||"?").charAt(0).toUpperCase();
    const serviciosHtml=elegidos().map(s=>`<li><span class="revision-chip"><i class="bi ${icono(s.nombre)}"></i>${s.nombre}</span><span>${money(s.precio)}</span></li>`).join("");
    const faltantes=[];
    if(!elegidos().length)faltantes.push("Servicios");
    if(!m.nombre||m.nombre.length<2)faltantes.push("Nombre de mascota");
    if(!m.tipo||!m.tamano)faltantes.push("Tipo y tamaño");
    if(!estado.fecha||!estado.hora)faltantes.push("Fecha y hora");
    const hint=esBorrador?(faltantes.length?`<p class="revision-draft-warn"><i class="bi bi-exclamation-triangle"></i>Para confirmar la cita completa: ${faltantes.join(", ")}</p>`:`<p class="revision-hint"><i class="bi bi-check-circle"></i>Todo listo. Puedes confirmar la cita.</p>`):`<p class="revision-hint"><i class="bi bi-pencil-square"></i>${esReprogramar()?"Revisa el nuevo horario. Si quieres, también puedes cambiar servicios o datos.":"Puedes ajustar servicios, datos o fecha antes de confirmar."}</p>`;
    const fechaCard=estado.fecha?`<article class="revision-card revision-card--fecha" data-edit="3" role="button" tabindex="0"><div class="revision-card__head"><span class="revision-card__icon revision-card__icon--cal"><i class="bi bi-calendar-check"></i></span><div class="revision-card__copy"><h2>${diaNom}, ${fechaParts[2]} de ${MESES[Number(fechaParts[1])-1]}</h2><p>${ampm(estado.hora)} · GMT-5</p></div><span class="revision-edit"><i class="bi bi-pencil"></i>Cambiar</span></div><div class="revision-fecha-badge"><strong>${ampm(estado.hora)}</strong><small>${diaNom} ${fechaParts[2]}/${fechaParts[1]}</small></div></article>`:`<article class="revision-card revision-card--missing" data-edit="3" role="button" tabindex="0"><div class="revision-card__head"><span class="revision-card__icon revision-card__icon--missing"><i class="bi bi-calendar-plus"></i></span><div class="revision-card__copy"><h2>Sin fecha asignada</h2><p>Elegí un día y horario para tu cita</p></div><span class="revision-edit"><i class="bi bi-pencil"></i>Seleccionar</span></div></article>`;
    $("resumen-cita").innerHTML=`
        ${hint}
        <article class="revision-card" data-edit="1" role="button" tabindex="0">
            <div class="revision-card__head"><span class="revision-card__icon"><i class="bi bi-scissors"></i></span><div class="revision-card__copy"><h2>Servicios</h2><p>${elegidos().length} seleccionado${elegidos().length>1?"s":""} · ${money(total())}</p></div><span class="revision-edit"><i class="bi bi-pencil"></i>Cambiar</span></div>
            <ul class="revision-list">${serviciosHtml||"<li>Sin servicios seleccionados</li>"}</ul>
        </article>
        <article class="revision-card" data-edit="2" role="button" tabindex="0">
            <div class="revision-card__head"><span class="revision-card__avatar">${inicial}</span><div class="revision-card__copy"><h2>${m.nombre||"Sin nombre"}</h2><p>${m.tipo||""}${m.tamano?` · ${m.tamano}`:""}${m.raza?` · ${m.raza}`:""}</p></div><span class="revision-edit"><i class="bi bi-pencil"></i>Cambiar</span></div>
            <div class="revision-meta"><span><i class="bi bi-person"></i>${m.dueno||"Se pide al confirmar"}</span><span><i class="bi bi-envelope"></i>${m.correo||"Se pide al confirmar"}</span>${m.notas?`<span class="revision-note"><i class="bi bi-chat-left-text"></i>${m.notas}</span>`:""}</div>
        </article>
        ${fechaCard}
        <footer class="revision-total"><span>Total estimado</span><strong>${money(total())}</strong></footer>`;
}

function esReprogramar(){return Boolean(estado.reprogramarId);}

function btnContinuarTexto(){
    if(estado.paso===4){
        if(borradorId)return"Confirmar cita";
        return esReprogramar()?"Guardar nueva fecha":"Confirmar cita";
    }
    return"Continuar";
}

function mostrarPaso(p){
    estado.paso=p;
    document.body.dataset.step=String(p);
    estado.maxPaso=Math.max(estado.maxPaso||1,p);
    if(p===4)estado.volverARevision=false;
    document.querySelectorAll(".reserva-panel").forEach(el=>el.classList.toggle("d-none",Number(el.dataset.panel)!==p));
    document.querySelectorAll(".reserva-stepper li").forEach(el=>{const n=Number(el.dataset.paso);el.classList.toggle("is-active",n===p);el.classList.toggle("is-done",n<p||(n<=estado.maxPaso&&n!==p));});
    $("btn-continuar").textContent=(estado.volverARevision&&p<4)?"Guardar y volver al resumen":btnContinuarTexto();
    $("btn-atras").textContent=esReprogramar()&&(p===3||p===1)?"Mis citas":"Atrás";
    if(p===1)pintarServicios();
    if(p===3)pintarFecha();
    if(p===4)pintarResumen();
    pintarPick();
}

function validar(){
    if(estado.paso===1&&!estado.ids.length)return"Selecciona uno o más servicios.";
    if(estado.paso===2||estado.paso===4){
        const m=mascota();
        if(m.nombre.length<2)return"Indica el nombre de tu mascota.";
        if(!m.tipo||!m.tamano)return"Completa tipo y tamaño.";
    }
    if((estado.paso===3||estado.paso===4)&&(!estado.fecha||!estado.hora))return esReprogramar()?"Elige el nuevo día y un horario libre.":"Elige un día y un horario libre.";
    if(estado.paso===4&&!estado.ids.length)return"Selecciona al menos un servicio.";
}

$("lista-servicios").onclick=e=>{
    const c=e.target.closest(".reserva-card");if(!c)return;
    const id=Number(c.dataset.id);
    estado.ids=estado.ids.includes(id)?estado.ids.filter(x=>x!==id):estado.ids.concat(id);
    pintarServicios();
};

$("btn-atras").onclick=()=>{
    if(snapshotRevision){
        restaurarSnapshot();
        mostrarPaso(4);
        return;
    }
    if(estado.paso===1||(esReprogramar()&&estado.paso===3)){
        location.href=esReprogramar()?"citas-usuario.html":"index.html";
        return;
    }
    mostrarPaso(estado.paso-1);
};

$("btn-continuar").onclick=()=>{
    const err=validar();
    if(err){avis("Falta un dato",err);return;}
    if(estado.volverARevision&&estado.paso!==4){estado.volverARevision=false;mostrarPaso(4);return;}
    if(estado.paso!==4){mostrarPaso(estado.paso+1);return;}
    const confirmar=usuario=>{void guardarReserva(usuario);};
    if(window.AgendaAuth&&AgendaAuth.sesion()){confirmar(AgendaAuth.sesion());return;}
    if(window.AgendaAuth){AgendaAuth.abrir({intent:"confirm",email:mascota().correo,nombre:mascota().dueno,onSuccess:confirmar});return;}
    confirmar();
};

function payloadReserva(usuario){
    const m=mascota(),correo=usuario?.email||m.correo;
    return{
        fecha:estado.fecha,
        hora:estado.hora,
        horaString:estado.hora,
        nombreMascota:m.nombre,
        tipoMascota:m.tipo,
        razaMascota:m.raza,
        tamanoMascota:m.tamano,
        notasMascota:m.notas,
        correoDueno:correo,
        nombreDueno:usuario?.nombre||m.dueno,
        servicioIds:estado.ids
    };
}

async function guardarReserva(usuario){
    const m=mascota(),correo=usuario?.email||m.correo;
    if(correo&&$("dueno-correo")&&correo!==m.correo)$("dueno-correo").value=correo;
    if(window.AgendaAuth)AgendaAuth.pintar();
    const datos=payloadReserva(usuario);
    try{
        if(esReprogramar()){
            await AgendaApi.actualizarReserva(estado.reprogramarId,datos);
            await Swal.fire({title:"Cita reprogramada",text:`El nuevo horario de ${m.nombre} quedó guardado.`,icon:"success",confirmButtonColor:"#7C9A4A"});
            window.location.href="citas-usuario.html";
            return;
        }
        if(borradorId){
            datos.estado="PENDIENTE";
            await AgendaApi.actualizarReserva(borradorId,datos);
            await Swal.fire({title:"Cita confirmada",text:`La cita de ${m.nombre} fue confirmada correctamente.`,icon:"success",confirmButtonColor:"#7C9A4A"});
            window.location.href="citas-usuario.html";
            return;
        }
        await AgendaApi.crearReserva(datos);
        await Swal.fire({title:"Cita confirmada",text:`La cita de ${m.nombre} fue reservada correctamente.`,icon:"success",confirmButtonColor:"#7C9A4A"});
        window.location.href="index.html";
    }catch(err){
        avis("No se pudo guardar la cita",err.message||"Inténtalo de nuevo.","error");
    }
}

async function guardarBorrador(usuario){
    const m=mascota(),correo=usuario?.email||m.correo;
    if(correo&&$("dueno-correo")&&correo!==m.correo)$("dueno-correo").value=correo;
    if(window.AgendaAuth)AgendaAuth.pintar();
    const datos=payloadReserva(usuario);
    datos.estado="BORRADOR";
    try{
        if(borradorId){
            await AgendaApi.actualizarReserva(borradorId,datos);
            await Swal.fire({title:"Borrador actualizado",text:`El borrador de ${m.nombre} se guardó correctamente.`,icon:"success",confirmButtonColor:"#7C9A4A"});
        }else{
            await AgendaApi.crearReserva(datos);
            await Swal.fire({title:"Borrador guardado",text:`Puedes continuar con la reserva de ${m.nombre} desde "Mis citas".`,icon:"success",confirmButtonColor:"#7C9A4A"});
        }
        window.location.href="citas-usuario.html";
    }catch(err){
        avis("No se pudo guardar el borrador",err.message||"Inténtalo de nuevo.","error");
    }
}

$("btn-borrador").onclick=()=>{
    const sesion=window.AgendaAuth?.sesion?.();
    if(!sesion){
        Swal.fire({title:"Inicia sesión",text:"Debes iniciar sesión para guardar un borrador.",icon:"warning",confirmButtonColor:"#7C9A4A"});
        return;
    }
    guardarBorrador(sesion);
};

document.querySelector(".reserva-form")?.addEventListener("submit",e=>e.preventDefault());

$("resumen-cita").onclick=e=>{
    const b=e.target.closest("[data-edit]");if(!b)return;
    irAEditar(Number(b.dataset.edit));
};

$("resumen-cita").onkeydown=e=>{
    if(e.key!=="Enter"&&e.key!==" ")return;
    const b=e.target.closest("[data-edit]");if(!b)return;
    e.preventDefault();irAEditar(Number(b.dataset.edit));
};

$("mini-calendario").onclick=e=>{
    const m=e.target.closest("[data-mes]");
    if(m){
        estado.mesVista=new Date(estado.mesVista.getFullYear(),estado.mesVista.getMonth()+Number(m.dataset.mes),1);
        pintarFecha();return;
    }
    const d=e.target.closest("[data-fecha]");
    if(!d||d.disabled)return;
    estado.fecha=d.dataset.fecha;estado.hora=null;
    estado.semanaInicio=inicioSemana(new Date(estado.fecha+"T00:00:00"));
    pintarFecha();pintarPick();
};

$("lista-horas").onclick=e=>{
    const b=e.target.closest("[data-hora]");if(!b)return;
    estado.hora=b.dataset.hora;pintarFecha();pintarPick();
};

$("grilla-semana").onclick=e=>{
    const s=e.target.closest(".agenda-slot.is-libre");if(!s)return;
    estado.fecha=s.dataset.fecha;estado.hora=s.dataset.hora;
    estado.mesVista=new Date(estado.fecha+"T00:00:00");
    pintarFecha();pintarPick();
};

$("semana-prev").onclick=()=>{
    estado.semanaInicio.setDate(estado.semanaInicio.getDate()-7);
    pintarFecha();
};

$("semana-next").onclick=()=>{
    estado.semanaInicio.setDate(estado.semanaInicio.getDate()+7);
    pintarFecha();
};

$("buscar-cita").oninput=pintarGrilla;

function idsDeCita(cita){
    const deServicios=(cita.servicios||[]).map(s=>Number(s.id)).filter(Boolean);
    if(deServicios.length)return deServicios;
    const nombre=cita.servicio||"";
    const hallado=servicios().find(s=>s.nombre===nombre);
    return hallado?[Number(hallado.id)]:[];
}

function tamanoUi(t){
    const n=String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
    if(n.startsWith("peq"))return"Pequeño";
    if(n.startsWith("gran"))return"Grande";
    if(n.startsWith("med"))return"Mediano";
    return t||"";
}

function aplicarCita(cita){
    estado.ids=idsDeCita(cita);
    if($("mascota-nombre"))$("mascota-nombre").value=cita.nombre||cita.mascota||"";
    if($("mascota-tipo"))$("mascota-tipo").value=cita.tipo||"";
    if($("mascota-raza"))$("mascota-raza").value=cita.raza||"";
    if($("mascota-tamano"))$("mascota-tamano").value=tamanoUi(cita.tamano);
    if($("mascota-notas"))$("mascota-notas").value=cita.notas||"";
    if($("dueno-nombre"))$("dueno-nombre").value=cita.dueno||"";
    if($("dueno-correo"))$("dueno-correo").value=cita.correo||cita.duenoId||"";
}

function pintarModoReprogramar(cita){
    document.title="Reprogramar cita | AgendaPets";
    document.body.classList.add("is-reprogramar");
    const cierre=document.querySelector(".reserva-brand__close");
    if(cierre)cierre.setAttribute("href","citas-usuario.html");
    if($("titulo-fecha"))$("titulo-fecha").textContent="Elige un nuevo horario";
    const fechaTxt=formatearFechaCita(cita.fecha);
    const horaTxt=cita.hora?ampm(cita.hora):"";
    if($("lead-fecha"))$("lead-fecha").textContent=`La cita de ${cita.mascota||cita.nombre||"tu mascota"} está el ${fechaTxt}${horaTxt?` a las ${horaTxt}`:""}. Escoge otro día u hora libre.`;
    if($("titulo-confirma"))$("titulo-confirma").textContent="Confirma el cambio";
    if($("lead-confirma"))$("lead-confirma").textContent="Si el nuevo horario se ve bien, guárdalo. Puedes tocar Cambiar si quieres ajustar algo más.";
    const aviso=$("aviso-reprogramar");
    if(aviso){
        aviso.hidden=false;
        const etiqueta=aviso.querySelector("span");
        if(etiqueta)etiqueta.textContent=`Horario actual: ${fechaTxt}${horaTxt?` · ${horaTxt}`:""}`;
    }
}

function formatearFechaCita(iso){
    if(!iso)return"";
    const[y,mo,d]=iso.split("-");
    const diaNom=DIA_NOM[new Date(iso+"T00:00:00").getDay()];
    return `${diaNom} ${d} de ${MESES[Number(mo)-1]}`;
}

async function iniciarReprogramacion(id){
    let cita=null;
    try{
        const lista=await AgendaApi.reservas();
        cita=lista.find(c=>Number(c.id)===Number(id));
    }catch(err){
        avis("No pudimos cargar la cita",err.message||"Te devolvemos a Mis citas.","error");
        setTimeout(()=>{location.href="citas-usuario.html";},1400);
        return false;
    }
    if(!cita){
        avis("No encontramos la cita","Te devolvemos a Mis citas.","error");
        setTimeout(()=>{location.href="citas-usuario.html";},1400);
        return false;
    }
    const sesion=window.AgendaAuth?.sesion?.();
    const correoSesion=(sesion?.email||"").toLowerCase();
    const correoCita=(cita.correo||cita.duenoId||"").toLowerCase();
    if(correoSesion&&correoCita&&correoSesion!==correoCita){
        avis("Esa cita no es tuya","Abre Mis citas e inicia sesión con tu correo.","warning");
        setTimeout(()=>{location.href="citas-usuario.html";},1400);
        return false;
    }
    estado.reprogramarId=Number(cita.id);
    estado.citaOriginal=cita;
    aplicarCita(cita);
    if(sesion){
        if($("dueno-nombre")&&sesion.nombre)$("dueno-nombre").value=sesion.nombre;
        if($("dueno-correo")&&sesion.email)$("dueno-correo").value=sesion.email;
    }
    if(cita.fecha&&cita.fecha>=hoy){
        estado.fecha=cita.fecha;
        estado.hora=null;
        estado.mesVista=new Date(cita.fecha+"T00:00:00");
        estado.semanaInicio=inicioSemana(estado.mesVista);
    }
    pintarModoReprogramar(cita);
    return true;
}

async function cargarBorrador(id){
    let cita=null;
    try{
        const lista=await AgendaApi.reservas();
        cita=lista.find(c=>Number(c.id)===Number(id)&&String(c.estado||"").toUpperCase()==="BORRADOR");
    }catch(err){
        avis("No pudimos cargar el borrador",err.message||"Te devolvemos a Mis citas.","error");
        setTimeout(()=>{location.href="citas-usuario.html";},1400);
        return false;
    }
    if(!cita){
        avis("No encontramos el borrador","Te devolvemos a Mis citas.","error");
        setTimeout(()=>{location.href="citas-usuario.html";},1400);
        return false;
    }
    const sesion=window.AgendaAuth?.sesion?.();
    const correoSesion=(sesion?.email||"").toLowerCase();
    const correoCita=(cita.correo||cita.duenoId||"").toLowerCase();
    if(correoSesion&&correoCita&&correoSesion!==correoCita){
        avis("Ese borrador no es tuyo","Inicia sesión con tu correo para editarlo.","warning");
        setTimeout(()=>{location.href="citas-usuario.html";},1400);
        return false;
    }
    borradorId=Number(cita.id);
    estado.ids=idsDeCita(cita);
    if(cita.fecha)estado.fecha=cita.fecha;
    if(cita.hora)estado.hora=cita.hora;
    estado.mesVista=new Date((cita.fecha||hoy)+"T00:00:00");
    estado.semanaInicio=inicioSemana(estado.mesVista);
    aplicarCita(cita);
    if(sesion){
        if($("dueno-nombre")&&sesion.nombre)$("dueno-nombre").value=sesion.nombre;
        if($("dueno-correo")&&sesion.email)$("dueno-correo").value=sesion.email;
    }
    document.title="Continuar borrador | AgendaPets";
    return true;
}

async function iniciarReserva() {
    if (window.AgendaAuth) {
        AgendaAuth.mount();
        const s = AgendaAuth.sesion();
        if (s) {
            if ($("dueno-nombre")) $("dueno-nombre").value = s.nombre || "";
            if ($("dueno-correo")) $("dueno-correo").value = s.email || "";
        }
    }
    try {
        const [lista, slots, negocio] = await Promise.all([
            AgendaApi.servicios(),
            AgendaApi.ocupadas(),
            AgendaApi.obtenerNegocio()
        ]);
        catalogo = lista || [];
        ocupadas = slots || [];
        if (negocio && negocio.horariosJson) {
            configuracionHorarios = JSON.parse(negocio.horariosJson);
        }
    } catch (err) {
        catalogo = [
            { id: 1, nombre: "Baño y secado", descripcion: "Shampoo hipoalergénico, acondicionador y secado profesional.", precio: 45000, duracion: "45 min", visible: true },
            { id: 2, nombre: "Baño + Corte", descripcion: "Baño completo, secado y corte personalizado según raza.", precio: 65000, duracion: "75 min", visible: true },
            { id: 3, nombre: "Spa completo", descripcion: "Baño, corte, mascarilla hidratante, aromaterapia y accesorios.", precio: 95000, duracion: "90 min", visible: true },
            { id: 4, nombre: "Corte de uñas", descripcion: "Limado y corte seguro para mayor comodidad al caminar.", precio: 18000, duracion: "15 min", visible: true }
        ];
        const base = inicioSemana(new Date());
        if (new Date().getDay() === 0) base.setDate(base.getDate() + 7);
        const addDays = (n) => { const d = new Date(base); d.setDate(d.getDate() + n); return ymd(d); };
        ocupadas = [
            { id: 901, fecha: addDays(0), hora: "09:00", servicio: "Baño y secado" },
            { id: 902, fecha: addDays(1), hora: "08:00", servicio: "Spa completo" },
            { id: 903, fecha: addDays(2), hora: "10:00", servicio: "Baño + Corte" },
            { id: 904, fecha: addDays(3), hora: "11:00", servicio: "Corte de pelo" },
            { id: 905, fecha: addDays(4), hora: "09:00", servicio: "Baño y secado" }
        ];
        const demoBanner = $("reserva-demo-banner");
        if (demoBanner) demoBanner.hidden = false;
    }
    pintarServicios();
    const params = new URLSearchParams(location.search);
    const reprogramarId = Number(params.get("reprogramar"));
    if (reprogramarId) {
        if (!await iniciarReprogramacion(reprogramarId)) return;
        mostrarPaso(3);
        return;
    }
    const borradorParam=Number(params.get("borrador"));
    if(borradorParam){
        if(!await cargarBorrador(borradorParam))return;
        mostrarPaso(4);
        return;
    }
    const pasoURL = Number(params.get("paso"));
    mostrarPaso(pasoURL || 1);
}

document.querySelector(".reserva-stepper")?.addEventListener("click",e=>{
    const li=e.target.closest("li[data-paso]");
    if(!li)return;
    const target=Number(li.dataset.paso);
    if(target<=estado.maxPaso&&target!==estado.paso){
        if(estado.paso===4)estado.volverARevision=true;
        mostrarPaso(target);
    }
});

document.querySelectorAll(".ap-choice-pills[data-sync-select]").forEach(group=>{
    const sel=$(group.dataset.syncSelect);
    if(!sel)return;
    group.querySelectorAll(".ap-choice-pill").forEach(btn=>{
        btn.addEventListener("click",()=>{
            group.querySelectorAll(".ap-choice-pill").forEach(b=>b.classList.remove("is-active"));
            btn.classList.add("is-active");
            sel.value=btn.dataset.value;
            pintarPick();
        });
    });
});

$("mascota-nombre")?.addEventListener("input",pintarPick);

iniciarReserva();