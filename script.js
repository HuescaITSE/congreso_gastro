/* =========================================
   CARRUSEL DEL HERO
========================================= */

const imagenesCarrusel = [

    "assets/carrusel/autobus.jpg",
    "assets/carrusel/chiclero.jpg",
    "assets/carrusel/dann.JPG",
    "assets/carrusel/imagen10.jpg",
    "assets/carrusel/imagen11.jpeg",
    "assets/carrusel/imagen12.jpg",
    "assets/carrusel/monumento.jpg",
    "assets/carrusel/piterpan.jpg",
    "assets/carrusel/puerta.jpg",
    "assets/carrusel/puesta.jpg"

];


const slides =
    document.querySelectorAll(".hero-slide");


let indiceActual = 0;

let slideActual = 0;


/* =========================================
   CARRUSEL REGISTRO
========================================= */

const imagenesRegistro = [
    "assets/carrusel2/CSP-987879.jpeg",
    "assets/carrusel2/Cuadro-7.jpg",
    "assets/carrusel2/Cuadro-16.jpg",
    "assets/carrusel2/Cuadro-17.jpg",
    "assets/carrusel2/DSC_1980-2.jpg",
    "assets/carrusel2/hospita 2l editada.jpg",
    "assets/carrusel2/IMG_5218.jpg",
    "assets/carrusel2/IMG_8514.jpeg",
    "assets/carrusel2/IMG20240914172952-3.jpg",
    "assets/carrusel2/Silla 2 editada.jpg",

];

const registerSlides =
    document.querySelectorAll(".register-slide");

let registerIndex = 0;
let registerSlideActual = 0;

/* Primera imagen */
registerSlides[0].style.backgroundImage =
    `url("${imagenesRegistro[0]}")`;

/* Cambio automático */
setInterval(() => {

    const siguienteIndice =
        (registerIndex + 1) %
        imagenesRegistro.length;

    const siguienteSlide =
        registerSlideActual === 0 ? 1 : 0;

    registerSlides[siguienteSlide].style.backgroundImage =
        `url("${imagenesRegistro[siguienteIndice]}")`;

    registerSlides[siguienteSlide].classList.add("active");

    registerSlides[registerSlideActual].classList.remove("active");

    registerSlideActual = siguienteSlide;
    registerIndex = siguienteIndice;

}, 4000);


/* =========================================
   PRECARGAR IMÁGENES
========================================= */

imagenesCarrusel.forEach((ruta) => {

    const imagen = new Image();

    imagen.src = ruta;

});


/* =========================================
   PRIMERA IMAGEN
========================================= */

slides[0].style.backgroundImage =
    `url("${imagenesCarrusel[0]}")`;


/* =========================================
   CAMBIAR IMAGEN
========================================= */

setInterval(() => {


    const siguienteIndice =
        (indiceActual + 1) %
        imagenesCarrusel.length;


    const siguienteSlide =
        slideActual === 0
            ? 1
            : 0;


    slides[siguienteSlide].style.backgroundImage =
        `url("${imagenesCarrusel[siguienteIndice]}")`;


    slides[siguienteSlide].classList.add("active");


    slides[slideActual].classList.remove("active");


    slideActual =
        siguienteSlide;


    indiceActual =
        siguienteIndice;


},4000);



/* =========================================
   CONTADOR
========================================= */

const targetDate =
    new Date(
        "October 27, 2026 00:00:00"
    ).getTime();


const timer =
    setInterval(function(){


        const now =
            new Date().getTime();


        const distance =
            targetDate - now;


        const days =
            Math.floor(
                distance /
                (1000 * 60 * 60 * 24)
            );


        const hours =
            Math.floor(
                (distance %
                (1000 * 60 * 60 * 24))
                /
                (1000 * 60 * 60)
            );


        const minutes =
            Math.floor(
                (distance %
                (1000 * 60 * 60))
                /
                (1000 * 60)
            );


        const seconds =
            Math.floor(
                (distance %
                (1000 * 60))
                /
                1000
            );


        document.getElementById("days")
            .innerHTML = days;


        document.getElementById("hours")
            .innerHTML = hours;


        document.getElementById("minutes")
            .innerHTML = minutes;


        document.getElementById("seconds")
            .innerHTML = seconds;



        if(distance < 0){

            clearInterval(timer);


            document.querySelector(".countdown")
                .innerHTML =
                "<h2>¡El Congreso ha comenzado!</h2>";

        }


    },1000);



/* =========================================
   PANEL DE INFORMACIÓN DE PONENTES
========================================= */

const speakerCards =
    document.querySelectorAll(
        ".speaker-card"
    );


const speakerModal =
    document.getElementById(
        "speakerModal"
    );


const modalSpeakerImage =
    document.getElementById(
        "modalSpeakerImage"
    );


const modalSpeakerName =
    document.getElementById(
        "modalSpeakerName"
    );


const modalSpeakerDescription =
    document.getElementById(
        "modalSpeakerDescription"
    );


const speakerModalClose =
    document.getElementById(
        "speakerModalClose"
    );



/* =========================================
   ABRIR PANEL
========================================= */

speakerCards.forEach(card => {


    card.addEventListener(
        "click",
        () => {


            /*
                Nombre completo utilizado
                dentro del modal.
            */

            const name =
                card.dataset.modalName ||
                card.dataset.name;


            /*
                Ruta de la fotografía.
            */

            const image =
                card.dataset.image;


            /*
                Contenido oculto de la tarjeta.
            */

            const modalContent =
                card.querySelector(
                    ".speaker-hidden-content"
                );


            /*
                Colocar imagen.
            */

            modalSpeakerImage.src =
                image;


            modalSpeakerImage.alt =
                name;



            /*
                Si es Omar agregamos
                la clase especial que
                evita recortar su fotografía.

                Si es otro ponente,
                la clase se elimina.
            */

            modalSpeakerImage.classList.toggle(

                "omar-modal-image",

                card.dataset.name ===
                "Dr Omar Ramirez"

            );



            /*
                Colocar nombre completo.
            */

            modalSpeakerName.textContent =
                name;



            /*
                Copiar el contenido
                curricular al modal.
            */

            if(modalContent){

                modalSpeakerDescription.innerHTML =
                    modalContent.innerHTML;

            }else{

                modalSpeakerDescription.innerHTML =
                    "";

            }



            /*
                Mostrar modal.
            */

            speakerModal.classList.add(
                "active"
            );


            /*
                Evitar que la página
                principal se desplace
                mientras el modal está abierto.
            */

            document.body.style.overflow =
                "hidden";

        }

    );

});



/* =========================================
   CERRAR CON X
========================================= */

speakerModalClose.addEventListener(

    "click",

    cerrarSpeakerModal

);



/* =========================================
   CERRAR HACIENDO CLICK
   FUERA DEL CONTENIDO
========================================= */

speakerModal.addEventListener(

    "click",

    (event) => {


        if(
            event.target ===
            speakerModal
        ){

            cerrarSpeakerModal();

        }

    }

);



/* =========================================
   CERRAR CON ESC
========================================= */

document.addEventListener(

    "keydown",

    (event) => {


        if(
            event.key === "Escape" &&
            speakerModal.classList.contains(
                "active"
            )
        ){

            cerrarSpeakerModal();

        }

    }

);



/* =========================================
   FUNCIÓN PARA CERRAR MODAL
========================================= */

function cerrarSpeakerModal(){


    speakerModal.classList.remove(
        "active"
    );


    document.body.style.overflow =
        "";


    /*
        Quitamos la clase especial
        de Omar al cerrar.
    */

    modalSpeakerImage.classList.remove(
        "omar-modal-image"
    );


}

/* =========================================
   AGENDA INTERACTIVA
========================================= */

const timelineEntries =
    document.querySelectorAll(".timeline-entry");


timelineEntries.forEach(entry => {

    const timelineItem =
        entry.querySelector(".timeline-item");


    timelineItem.addEventListener("click", () => {


        /*
            Si ya está abierto,
            simplemente lo cerramos.
        */

        if(entry.classList.contains("active")){

            entry.classList.remove("active");

            return;

        }


        /*
            Cerrar cualquier otra
            actividad abierta.
        */

        timelineEntries.forEach(otherEntry => {

            otherEntry.classList.remove("active");

        });


        /*
            Abrir la actividad
            seleccionada.
        */

        entry.classList.add("active");

    });

});

/* =========================================
   REGISTRO DE TALLERES
========================================= */

const workshopToggle =
    document.querySelector(".workshop-toggle");

const workshopsPanel =
    document.querySelector(".workshops-panel");


if (workshopToggle && workshopsPanel) {

    workshopToggle.addEventListener("click", () => {

        const abierto =
            workshopsPanel.style.display === "block";


        if (abierto) {

            workshopsPanel.style.display = "none";

        } else {

            workshopsPanel.style.display = "block";

            workshopsPanel.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });

        }

    });

}

/* =========================================
   NAVEGACIÓN INTERNA SIN CAMBIAR LA URL
========================================= */

const scrollLinks =
    document.querySelectorAll(".scroll-link");

scrollLinks.forEach(link => {

    link.addEventListener("click", (event) => {

        event.preventDefault();

        const targetId =
            link.dataset.target;

        const target =
            document.getElementById(targetId);

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================
   GALERÍA DE RECUERDOS
========================================= */


/* =========================================
   1. CONFIGURACIÓN DE ÁLBUMES
========================================= */

/*
   Cada objeto representa un álbum.

   La primera fotografía se utiliza como imagen
   principal de la tarjeta.

   Las fotografías 2 y 3 aparecen a la derecha.

   Las restantes se muestran en el visor.
*/


const galeriasActividades = [

    {
        id: 1,
        titulo: "Cena de bienvenida",

        fotos: [
            "assets/fotos/Cena de Bienvenida/foto_1.jpg",
            "assets/fotos/Cena de Bienvenida/foto_2.jpg",
            "assets/fotos/Cena de Bienvenida/foto_3.jpg",
            "assets/fotos/Cena de Bienvenida/foto_4.jpg",
            "assets/fotos/Cena de Bienvenida/foto_5.jpg"
        ]
    },
    {
        id: 2,
        titulo: "Concurso gastronómico",

        fotos: [
            "assets/fotos/Concurso gastronomico/foto_concurso_1.jpeg",
            "assets/fotos/Concurso gastronomico/foto_concurso_2.jpeg",
            "assets/fotos/Concurso gastronomico/foto_concurso_3.jpeg",
            "assets/fotos/Concurso gastronomico/foto_concurso_4.jpeg",
            "assets/fotos/Concurso gastronomico/foto_concurso_5.jpeg"
        ]
    },
    {
        id: 3,
        titulo: "Taller de elaboracion de cochinita pibil",

        fotos: [
            "assets/fotos/Talleres/Taller de Elaboración de cochinita pibil/taller_pibil_1.jpg",
            "assets/fotos/Talleres/Taller de Elaboración de cochinita pibil/taller_pibil_2.jpg",
            "assets/fotos/Talleres/Taller de Elaboración de cochinita pibil/taller_pibil_3.jpg",
            "assets/fotos/Talleres/Taller de Elaboración de cochinita pibil/taller_pibil_4.jpg",
            "assets/fotos/Talleres/Taller de Elaboración de cochinita pibil/taller_pibil_5.jpg"
        ]
    },
    {
        id: 4,
        titulo: "Taller de elaboracion de Alfareria", 

        fotos: [
            "assets/fotos/Talleres/Taller de alfareria/taller_alfa_1.jpeg",
            "assets/fotos/Talleres/Taller de alfareria/taller_alfa_2.jpeg",
            "assets/fotos/Talleres/Taller de alfareria/taller_alfa_3.jpeg",
            "assets/fotos/Talleres/Taller de alfareria/taller_alfa_4.jpeg",
            "assets/fotos/Talleres/Taller de alfareria/taller_alfa_5.jpeg"
        ]
    },
    {
        id: 5,
        titulo: "Taller de Diversificacion de productos de la colmena", 

        fotos: [
            "assets/fotos/Talleres/Taller de Diversificacion de productos colmena/taller_colmena_1.jpg",
            "assets/fotos/Talleres/Taller de Diversificacion de productos colmena/taller_colmena_2.jpg",
            "assets/fotos/Talleres/Taller de Diversificacion de productos colmena/taller_colmena_3.jpeg",
            "assets/fotos/Talleres/Taller de Diversificacion de productos colmena/taller_colmena_4.jpeg",
            "assets/fotos/Talleres/Taller de Diversificacion de productos colmena/taller_colmena_5.jpeg",
        ]
    },
    {
        id: 6,
        titulo: "Taller de dulces Campechanos", 

        fotos: [
            "assets/fotos/Talleres/Taller de Dulces campechanos/taller_dc_1.jpg",

        ]
    },
    {
        id: 7,
        titulo: "Taller de elaboracion de quesos",  

        fotos: [
            
            "assets/fotos/Talleres/Taller de Elaboracion de Quesos/taller_eq_1.jpeg",
            "assets/fotos/Talleres/Taller de Elaboracion de Quesos/taller_eq_2.jpeg",
            "assets/fotos/Talleres/Taller de Elaboracion de Quesos/taller_eq_3.jpeg",
            "assets/fotos/Talleres/Taller de Elaboracion de Quesos/taller_eq_4.jpeg",
            "assets/fotos/Talleres/Taller de Elaboracion de Quesos/taller_eq_5.jpeg",
            "assets/fotos/Talleres/Taller de Elaboracion de Quesos/taller_eq_6.jpeg"
        ]
    },
    {
        id: 8,
        titulo: "Taller de La cosmovision de la muerte entre los mayas de ayer y hoy",  

        fotos: [
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_1.jpeg",
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_2.jpeg",
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_3.jpeg",
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_4.jpeg",
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_5.jpeg",
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_6.jpeg",
            "assets/fotos/Talleres/Taller de La cosmovision de la muerte entre los mayas de ayer y hoy/taller_maya_7.jpeg"
        ]
    },

];


const galeriasConferencias = [

    

    {
        id: 9,
        titulo: "La jícama de maxcanu: símbolo de identidad y tradición del poniente de Yucatán",

        fotos: [
            "assets/fotos/Conferencias/Conferencia_La jicama de maxcanu/jicama_1.jpeg"
        ]
    },

    {
        id: 10,
        titulo: "Turismo y desarrollo local: alojamiento, gastronomía y empleo en los territorios de México",

        fotos: [
            "assets/fotos/Conferencias/Conferencia_Turismo y desarrollo local/turismo_desarrollo_1.JPG",
            "assets/fotos/Conferencias/Conferencia_Turismo y desarrollo local/turismo_desarrollo_2.JPG",
            "assets/fotos/Conferencias/Conferencia_Turismo y desarrollo local/turismo_desarrollo_3.JPG",
            "assets/fotos/Conferencias/Conferencia_Turismo y desarrollo local/turismo_desarrollo_4.JPG"
        ]
    },

    {
        id: 11,
        titulo: "Gestión de destinos turísticos",

        fotos: [
            "assets/fotos/Conferencias/Conferencia_Gestion de destinos/gestion_destinos_1.jpeg",
            "assets/fotos/Conferencias/Conferencia_Gestion de destinos/gestion_destinos_2.jpeg",
            "assets/fotos/Conferencias/Conferencia_Gestion de destinos/gestion_destinos_3.jpeg"

        
        ]
    },

    {
        id: 12,
        titulo: "La jícama de maxcanu: símbolo de identidad y tradición del poniente de Yucatán",

        fotos: [
            "assets/fotos/Conferencias/Conferencia_La jicama de maxcanu/jicama_1.jpeg",
            "assets/fotos/Conferencias/Conferencia_La jicama de maxcanu/jicama_2.jpeg",
            "assets/fotos/Conferencias/Conferencia_La jicama de maxcanu/jicama_3.jpeg",
            "assets/fotos/Conferencias/Conferencia_La jicama de maxcanu/jicama_4.jpeg",
            "assets/fotos/Conferencias/Conferencia_La jicama de maxcanu/jicama_5.jpeg"
        ]
    }

];


/* =========================================
   2. GENERAR TARJETAS
========================================= */

function generarAlbumes(lista, contenedorId) {

    const contenedor =
        document.getElementById(contenedorId);

    if (!contenedor) return;

    lista.forEach((album, index) => {

        const tarjeta = document.createElement("article");

        tarjeta.classList.add("gallery-album");

        const fotoPrincipal = album.fotos[0];

        const fotoSecundaria1 =
            album.fotos[1] || fotoPrincipal;

        const fotoSecundaria2 =
            album.fotos[2] || fotoPrincipal;


        tarjeta.innerHTML = `

            <div class="gallery-album-title">
                ${album.titulo}
            </div>

            <div class="gallery-album-images">

                <img
                    class="gallery-main-photo"
                    src="${fotoPrincipal}"
                    alt="${album.titulo}"
                    loading="lazy"
                >

                <div class="gallery-side-photos">

                    <img
                        src="${fotoSecundaria1}"
                        alt="${album.titulo}"
                        loading="lazy"
                    >

                    <img
                        src="${fotoSecundaria2}"
                        alt="${album.titulo}"
                        loading="lazy"
                    >

                </div>

            </div>

        `;


        tarjeta.addEventListener("click", () => {

            abrirAlbum(lista, index);

        });


        contenedor.appendChild(tarjeta);

    });

}


/* =========================================
   3. INICIALIZAR LAS DOS FILAS
========================================= */

generarAlbumes(
    galeriasActividades,
    "activitiesTrack"
);

generarAlbumes(
    galeriasConferencias,
    "conferencesTrack"
);


/* =========================================
   4. FLECHAS DE LOS CARRUSELES
========================================= */

const galleryArrows =
    document.querySelectorAll(".gallery-arrow");


galleryArrows.forEach(boton => {

    boton.addEventListener("click", () => {

        const targetId = boton.dataset.target;

        const direction =
            Number(boton.dataset.direction);

        const track =
            document.getElementById(targetId);

        if (!track) return;


        const tarjeta =
            track.querySelector(".gallery-album");

        if (!tarjeta) return;


        const distancia =
            tarjeta.offsetWidth + 25;


        track.scrollBy({

            left: distancia * direction,

            behavior: "smooth"

        });

    });

});


/* =========================================
   5. ELEMENTOS DEL VISOR
========================================= */

const memoryLightbox =
    document.getElementById("memoryLightbox");

const memoryClose =
    document.getElementById("memoryClose");

const memoryMainImage =
    document.getElementById("memoryMainImage");

const memoryAlbumTitle =
    document.getElementById("memoryAlbumTitle");

const memoryPhotoCounter =
    document.getElementById("memoryPhotoCounter");


const memoryPhotoPrev =
    document.getElementById("memoryPhotoPrev");

const memoryPhotoNext =
    document.getElementById("memoryPhotoNext");

const memoryAlbumPrev =
    document.getElementById("memoryAlbumPrev");

const memoryAlbumNext =
    document.getElementById("memoryAlbumNext");


/* =========================================
   6. VARIABLES DE NAVEGACIÓN
========================================= */

let listaActual = [];

let indiceAlbumActual = 0;

let indiceFotoActual = 0;


/* =========================================
   7. ABRIR UN ÁLBUM
========================================= */

function abrirAlbum(lista, indice) {

    listaActual = lista;

    indiceAlbumActual = indice;

    indiceFotoActual = 0;


    mostrarAlbumActual();

    memoryLightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


/* =========================================
   8. MOSTRAR FOTOGRAFÍA ACTUAL
========================================= */

function mostrarFotografia() {

    const album =
        listaActual[indiceAlbumActual];

    const foto =
        album.fotos[indiceFotoActual];


    memoryMainImage.src = foto;

    memoryMainImage.alt =
        `${album.titulo} - Fotografía ${indiceFotoActual + 1}`;


    memoryPhotoCounter.textContent =

        `${indiceFotoActual + 1} / ${album.fotos.length}`;

}


/* =========================================
   9. MOSTRAR ÁLBUM ACTUAL
========================================= */

function mostrarAlbumActual() {

    const album =
        listaActual[indiceAlbumActual];


    memoryAlbumTitle.textContent =
        album.titulo;


    indiceFotoActual = 0;


    mostrarFotografia();

}


/* =========================================
   10. SIGUIENTE FOTOGRAFÍA
========================================= */

function siguienteFotografia() {

    const album =
        listaActual[indiceAlbumActual];


    indiceFotoActual++;


    if (indiceFotoActual >= album.fotos.length) {

        indiceFotoActual = 0;

    }


    mostrarFotografia();

}


/* =========================================
   11. FOTOGRAFÍA ANTERIOR
========================================= */

function anteriorFotografia() {

    const album =
        listaActual[indiceAlbumActual];


    indiceFotoActual--;


    if (indiceFotoActual < 0) {

        indiceFotoActual = album.fotos.length - 1;

    }


    mostrarFotografia();

}


/* =========================================
   12. SIGUIENTE ÁLBUM
========================================= */

function siguienteAlbum() {

    indiceAlbumActual++;


    if (indiceAlbumActual >= listaActual.length) {

        indiceAlbumActual = 0;

    }


    mostrarAlbumActual();

}


/* =========================================
   13. ÁLBUM ANTERIOR
========================================= */

function anteriorAlbum() {

    indiceAlbumActual--;


    if (indiceAlbumActual < 0) {

        indiceAlbumActual = listaActual.length - 1;

    }


    mostrarAlbumActual();

}


/* =========================================
   14. CONECTAR BOTONES
========================================= */

memoryPhotoNext.addEventListener(
    "click",
    siguienteFotografia
);

memoryPhotoPrev.addEventListener(
    "click",
    anteriorFotografia
);

memoryAlbumNext.addEventListener(
    "click",
    siguienteAlbum
);

memoryAlbumPrev.addEventListener(
    "click",
    anteriorAlbum
);


/* =========================================
   15. CERRAR VISOR
========================================= */

function cerrarMemoryLightbox() {

    memoryLightbox.classList.remove("active");

    document.body.style.overflow = "";

    memoryMainImage.src = "";

}


memoryClose.addEventListener(
    "click",
    cerrarMemoryLightbox
);


memoryLightbox.addEventListener("click", event => {

    if (event.target === memoryLightbox) {

        cerrarMemoryLightbox();

    }

});


/* =========================================
   16. CONTROLES DE TECLADO
========================================= */

document.addEventListener("keydown", event => {

    if (!memoryLightbox.classList.contains("active")) {
        return;
    }


    if (event.key === "Escape") {

        cerrarMemoryLightbox();

    }

    if (event.key === "ArrowRight") {

        siguienteFotografia();

    }

    if (event.key === "ArrowLeft") {

        anteriorFotografia();

    }

});
