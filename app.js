// Arreglo donde se guardan participantes
let participantes = [];

// Arreglo donde se guardan exclusiones
let exclusiones = [];

// ============================
// MOSTRAR CAMPO "OTRO EVENTO"
// ============================

function mostrarOtroEvento() {
    let tipo = document.getElementById("tipoEvento").value;

    if (tipo == "otro") {
        document.getElementById("otroEvento").style.display = "block";
    } else {
        document.getElementById("otroEvento").style.display = "none";
    }
}

// ============================
// AGREGAR PARTICIPANTE
// ============================

function agregarParticipante() {
    let nombre = document.getElementById("nombreParticipante").value;

    if (!nombre.trim()) {
        Swal.fire({
            icon: 'warning',
            title: 'Nombre vacío',
            text: 'Por favor ingresa un nombre',
            background: 'white',
            confirmButtonColor: '#ff6b6b',
            iconColor: '#ffd93d'
        });
        return;
    }

    // guardar en arreglo
    participantes.push(nombre);

    // crear div
    let div = document.createElement("div");
    div.innerText = nombre;
    div.className = "participante";
    div.draggable = true;
    div.id = "p" + participantes.length;
    div.ondragstart = drag;

    // mostrar en pantalla
    document.getElementById("listaParticipantes").appendChild(div);

    // agregar a selects de exclusiones
    let opt1 = new Option(nombre, nombre);
    let opt2 = new Option(nombre, nombre);

    document.getElementById("persona1").add(opt1);
    document.getElementById("persona2").add(opt2);

    // limpiar input
    document.getElementById("nombreParticipante").value = "";

    Swal.fire({
        icon: 'success',
        title: '¡Agregado!',
        text: nombre + ' se agregó correctamente',
        background: 'white',
        confirmButtonColor: '#ff6b6b',
        timer: 1500,
        showConfirmButton: false
    });
}

// ============================
// DRAG
// ============================

function drag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

// ============================
// ALLOW DROP
// ============================

function allowDrop(ev) {
    ev.preventDefault();
}

// ============================
// DROP
// ============================

function drop(ev) {
    ev.preventDefault();
    let data = ev.dataTransfer.getData("text");
    let elemento = document.getElementById(data);
    ev.target.appendChild(elemento);
}

// ============================
// AGREGAR EXCLUSIONES
// ============================

function agregarExclusion() {
    let p1 = document.getElementById("persona1").value;
    let p2 = document.getElementById("persona2").value;

    if (p1 == p2) {
        Swal.fire({
            icon: 'error',
            title: 'Exclusión inválida',
            text: 'No puedes excluir a alguien de sí mismo',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    // Verificar si ya existe la exclusión
    let existe = exclusiones.some(e => (e.p1 == p1 && e.p2 == p2) || (e.p1 == p2 && e.p2 == p1));
    
    if (existe) {
        Swal.fire({
            icon: 'warning',
            title: 'Ya existe',
            text: 'Esta exclusión ya fue agregada',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    exclusiones.push({ p1, p2 });

    let li = document.createElement("li");
    li.innerText = p1 + " ❌ " + p2;
    document.getElementById("listaExclusiones").appendChild(li);

    Swal.fire({
        icon: 'success',
        title: 'Exclusión agregada',
        text: p1 + ' no puede regalar a ' + p2,
        background: 'white',
        confirmButtonColor: '#ff6b6b',
        timer: 1500,
        showConfirmButton: false
    });
}

// ============================
// GUARDAR EVENTO
// ============================

function guardarEvento() {
    let organizador = document.getElementById("organizador").value;

    if (!organizador.trim()) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Por favor ingresa el nombre del organizador',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    let participaOrganizador = document.getElementById("participaOrganizador").value;
    let tipoEvento = document.getElementById("tipoEvento").value;
    let otroEvento = document.getElementById("otroEvento").value;
    let fecha = document.getElementById("fecha").value;
    let presupuesto = document.getElementById("presupuesto").value;

    if (!fecha) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Por favor selecciona una fecha',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    if (tipoEvento == "otro" && !otroEvento.trim()) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Por favor escribe el nombre del evento',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    // decidir nombre final del evento
    let evento = (tipoEvento == "otro") ? otroEvento : tipoEvento;

    // obtener participantes dentro del dropzone
    let participantesFinal = [];
    let lista = document.getElementById("dropzone").children;

    for (let i = 0; i < lista.length; i++) {
        participantesFinal.push(lista[i].innerText);
    }

    // Verificar si el organizador participa
    if (participaOrganizador == "si") {
        participantesFinal.push(organizador);
    }

    if (participantesFinal.length < 3) {
        Swal.fire({
            icon: 'warning',
            title: 'Pocos participantes',
            text: 'Se necesitan al menos 3 participantes para hacer el sorteo',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    // crear objeto
    let datos = {
        organizador,
        participaOrganizador,
        evento,
        fecha,
        presupuesto,
        participantes: participantesFinal,
        exclusiones
    };

    // guardar en localStorage
    localStorage.setItem("evento", JSON.stringify(datos));

    Swal.fire({
        icon: 'success',
        title: '¡Evento guardado!',
        text: 'Todos los datos se han guardado correctamente',
        background: 'white',
        confirmButtonColor: '#ff6b6b',
        confirmButtonText: 'Ir al sorteo',
        showCancelButton: true,
        cancelButtonText: 'Seguir editando'
    }).then((result) => {
        if (result.isConfirmed) {
            window.location.href = "sorteo.html";
        }
    });
}