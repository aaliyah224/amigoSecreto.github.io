// recuperar datos del localStorage
let datos = JSON.parse(localStorage.getItem("evento"));

// Verificar si hay datos
if (!datos) {
    Swal.fire({
        icon: 'error',
        title: 'No hay evento',
        text: 'Primero debes crear un evento en la página principal',
        background: 'white',
        confirmButtonColor: '#ff6b6b',
        confirmButtonText: 'Ir al inicio'
    }).then(() => {
        window.location.href = "index.html";
    });
}

// mostrar datos
let html = `
<div class="text-center">
    <p><strong>Organizador:</strong> ${datos.organizador}</p>
    <p><strong>Evento:</strong> ${datos.evento}</p>
    <p><strong>Fecha:</strong> ${datos.fecha}</p>
    <p><strong>Presupuesto:</strong> $${datos.presupuesto}</p>
    <br>
    <h5 class="titulo-seccion">Participantes</h5>
`;

datos.participantes.forEach(p => {
    html += `<span class="participante">${p}</span>`;
});

html += "<br><br><h5 class='titulo-seccion'>Exclusiones</h5>";

if (datos.exclusiones.length == 0) {
    html += "<p>No hay exclusiones</p>";
} else {
    datos.exclusiones.forEach(e => {
        html += `<p>${e.p1} ❌ ${e.p2}</p>`;
    });
}

html += "</div>";

document.getElementById("datos").innerHTML = html;

// ============================
// HACER SORTEO
// ============================

function hacerSorteo() {
    let participantes = [...datos.participantes];
    
    if (participantes.length < 3) {
        Swal.fire({
            icon: 'warning',
            title: 'Pocos participantes',
            text: 'Se necesitan al menos 3 participantes',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    let valido = false;
    let resultados = [];
    let intentos = 0;
    const maxIntentos = 1000;

    // mostrar loading
    Swal.fire({
        title: 'Realizando sorteo',
        text: 'Por favor espera...',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    // repetir hasta encontrar sorteo válido
    while (!valido && intentos < maxIntentos) {
        participantes.sort(() => Math.random() - 0.5);
        valido = true;
        resultados = [];

        for (let i = 0; i < participantes.length; i++) {
            let p1 = participantes[i];
            let p2 = participantes[(i + 1) % participantes.length];

            let exclusion = datos.exclusiones.find(e =>
                (e.p1 == p1 && e.p2 == p2) || (e.p1 == p2 && e.p2 == p1)
            );

            if (exclusion) {
                valido = false;
                break;
            }

            resultados.push(p1 + " → " + p2);
        }
        intentos++;
    }

    // cerrar loading
    Swal.close();

    if (!valido) {
        Swal.fire({
            icon: 'error',
            title: 'Error en sorteo',
            text: 'No se pudo realizar el sorteo con las exclusiones actuales',
            background: 'white',
            confirmButtonColor: '#ff6b6b'
        });
        return;
    }

    // mostrar resultados
    let ul = document.getElementById("resultados");
    ul.innerHTML = "";

    resultados.forEach(r => {
        let li = document.createElement("li");
        li.innerText = r;
        ul.appendChild(li);
    });

    Swal.fire({
        icon: 'success',
        title: '¡Sorteo completado!',
        text: 'Se realizó el sorteo exitosamente',
        background: 'white',
        confirmButtonColor: '#ff6b6b',
        timer: 2000,
        showConfirmButton: false
    });
}

// ============================
// REINICIAR SORTEO (IR AL INICIO)
// ============================

function reiniciarSorteo() {
    Swal.fire({
        title: '¿Crear nuevo evento?',
        text: "Se borrarán los datos actuales y volverás al inicio",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#ff6b6b',
        cancelButtonColor: '#ffd93d',
        confirmButtonText: 'Sí, crear nuevo',
        cancelButtonText: 'Cancelar',
        background: 'white'
    }).then((result) => {
        if (result.isConfirmed) {
            // Borrar los datos del localStorage
            localStorage.removeItem("evento");
            
            Swal.fire({
                icon: 'success',
                title: '¡Hasta luego!',
                text: 'Redirigiendo al inicio...',
                background: 'white',
                confirmButtonColor: '#ff6b6b',
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                // Redirigir al index.html
                window.location.href = "index.html";
            });
        }
    });
}