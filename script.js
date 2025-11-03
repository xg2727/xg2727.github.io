function mostrarContenido(idMostrar) {
    document.getElementById('contenido-inicio').classList.add('hidden-view');
    document.getElementById('contenido-detalles').classList.add('hidden-view');
    
    var detalles = document.getElementsByClassName('semana-detalle');
    for (var i = 0; i < detalles.length; i++) {
        detalles[i].classList.add('hidden-view');
    }

    if (idMostrar === 'inicio') {
        document.getElementById('contenido-inicio').classList.remove('hidden-view');
    } else {
        document.getElementById('contenido-detalles').classList.remove('hidden-view');
        var elementoDetalle = document.getElementById(idMostrar);
        if (elementoDetalle) {
            elementoDetalle.classList.remove('hidden-view');
        }
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    cerrarDropdown();
}

document.addEventListener('DOMContentLoaded', function() {
    mostrarContenido('inicio');
});

function toggleDropdown() {
    document.getElementById("myDropdown").classList.toggle("show");
}

function cerrarDropdown() {
    var dropdowns = document.getElementsByClassName("dropdown-content");
    for (var i = 0; i < dropdowns.length; i++) {
        var openDropdown = dropdowns[i];
        if (openDropdown.classList.contains('show')) {
            openDropdown.classList.remove('show');
        }
    }
}

window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        cerrarDropdown();
    }
}