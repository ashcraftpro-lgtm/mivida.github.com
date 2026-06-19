let preguntaActual = 0;
let seleccionadas = [];
let erroresPregunta = 0;


// =========================
// SONIDOS
// =========================

const sonidoOk = new Audio("./audio/correcto.mp3");
const sonidoBad = new Audio("./audio/error.mp3");


function playSound(audio){

audio.pause();
audio.currentTime = 0;
audio.play().catch(()=>{});

}



// =========================
// PREGUNTAS
// =========================


const preguntas = [


{
tipo:"radio",

pregunta:"❤️ ¿Qué soy yo?",

opciones:[

"Celoso",
"Tóxico",
"Spider-Man",
"Bueno",
"Torpe",
"Todas"

],

correcta:["Todas"],

imgOk:"img/img1.jpg"

},




{
tipo:"radio",

pregunta:"😈 ¿Cuál es mi peor enemigo?",

opciones:[

"Mi amigo",
"Todos con quienes me cruzo",
"El otro",
"Todas las opciones XD"

],

correcta:["Todas las opciones XD"],

imgOk:"img/img1.jpg",

imagenError:"img/elotro.jpeg"

},






{
tipo:"multi",

pregunta:"💌 ¿Cuál es el apodo que más te digo? (Marca 2)",

opciones:[

"Darling",
"Mi MJ",
"Mi princesa",
"Genia",
"Marinette"

],

correcta:[

"Darling",
"Mi MJ"

],

imgOk:"img/img1.jpg"

},







{
tipo:"radio",

pregunta:"🎮 ¿Qué juego jugamos recientemente?",

opciones:[

"Minecraft",
"Roblox",
"Brawl Stars",
"Among Us"

],

correcta:["Brawl Stars"],

imgOk:"img/img1.jpg"

},







{
tipo:"radio",

pregunta:"❤️ ¿Qué es lo que me encanta de ti?",

opciones:[

"Tu carita",
"Tus ojitos",
"Tus manitas",
"Tu cabello",
"Todo de ti"

],

correcta:["Todo de ti"],

imgOk:"img/img1.jpg"

},








{
tipo:"radio",

pregunta:"💌 Si algún día estás triste, ¿qué quiero que recuerdes?",

opciones:[

"Que aquí estaré para apoyarte",
"Que tienes que olvidarte de todo",
"Que no me importa",
"Que tienes que solucionarlo sola"

],

correcta:["Que aquí estaré para apoyarte"],

imgOk:"img/img1.jpg"

},







{
tipo:"radio",

pregunta:"📸 ¿Por qué hice esta página?",

opciones:[

"Porque quería crear un recuerdo diferente contigo",
"Porque tenía mucho tiempo libre",
"Porque era una tarea",
"Porque quería presumir código JAJA"

],

correcta:["Porque quería crear un recuerdo diferente contigo"],

imgOk:"img/img1.jpg"

},






{
tipo:"radio",

pregunta:"😈 ¿Quién me enseñó a ser tóxico? >:v",

opciones:[

"Yo",
"Tú",
"La otra XD",
"Aea"

],

correcta:["Yo"],

imgOk:"img/img1.jpeg"

}


];






// =========================
// CARTA
// =========================


let paginaCarta = 1;


function abrirCarta(){

document.querySelector(".sobre").style.display="none";

document.getElementById("cartaMensaje")
.classList.remove("oculto");

}




function siguienteCarta(){


let titulo=document.getElementById("tituloCarta");

let texto=document.getElementById("textoCarta");

let boton=document.getElementById("btnCarta");



if(paginaCarta==1){


titulo.innerHTML="Un pequeño recuerdo ❤️";


texto.innerHTML=

"Desde que te conocí siempre me pareciste una persona especial ✨"

+

"<br><br>"

+

"Aunque muchas cosas fueron por pantalla, vivimos momentos que guardo con cariño 💌"

+

"<br><br>"

+

"Me alegra ver la persona en la que te estás convirtiendo ❤️";


boton.innerHTML="Seguir leyendo 💌";


paginaCarta++;

}



else if(paginaCarta==2){


titulo.innerHTML="Con mucho amor :3 ✨";


texto.innerHTML=

"Preparé algo pequeño para expresarte mis sentimientos en esta carta virtual ❤️"

+

"<br><br>"

+

"No me gusta verte triste, solo quiero verte feliz porque eres alguien importante para mí 💌";


boton.innerHTML="Ver recuerdos 📸";


paginaCarta++;

}


else{


document.getElementById("cartaMensaje").style.display="none";

document.getElementById("album").style.display="block";


}


}






// =========================
// ALBUMS
// =========================


function siguienteAlbum(){

document.getElementById("album").style.display="none";

document.getElementById("album2").style.display="block";

}



function girar(foto){

foto.classList.toggle("girada");

}




function mostrarTrend(){

document.getElementById("album2").style.display="none";

document.getElementById("trend").style.display="block";

}





function irTest(){

document.getElementById("trend").style.display="none";

document.getElementById("test").style.display="block";

mostrarPregunta();

}








// =========================
// TEST
// =========================


function actualizarProgreso(){


let progreso =

(preguntaActual / preguntas.length) * 100;


document.getElementById("progreso").style.width =
progreso+"%";


}







function mostrarPregunta(){


seleccionadas=[];

erroresPregunta=0;


let p=preguntas[preguntaActual];


actualizarProgreso();



document.getElementById("contador").innerHTML=

"Pregunta "+(preguntaActual+1)+" de "+preguntas.length;



document.getElementById("pregunta").innerHTML=p.pregunta;



let contenedor=document.getElementById("opciones");


contenedor.innerHTML="";



p.opciones.sort(()=>Math.random()-0.5);



p.opciones.forEach(op=>{


let btn=document.createElement("button");


btn.className="opcion";


btn.innerHTML=op;



btn.onclick=()=>{


seleccionar(btn,op,p);


};



contenedor.appendChild(btn);


});



document.getElementById("imagenPregunta").style.display="none";

document.getElementById("mensajeError").innerHTML="";


}









function seleccionar(btn,opcion,p){


if(p.tipo=="radio"){


seleccionadas=[opcion];


document.querySelectorAll(".opcion")
.forEach(b=>b.classList.remove("seleccionado"));


btn.classList.add("seleccionado");



setTimeout(()=>{

validarRespuesta(p);

},500);


}





else{


if(seleccionadas.includes(opcion)){


seleccionadas=
seleccionadas.filter(x=>x!=opcion);


btn.classList.remove("seleccionado");


}

else{


if(seleccionadas.length<p.correcta.length){


seleccionadas.push(opcion);


btn.classList.add("seleccionado");


}


}



if(seleccionadas.length==p.correcta.length){


setTimeout(()=>{


validarRespuesta(p);


},500);


}



}



}










function validarRespuesta(p){


let correcto=false;



if(p.tipo=="multi"){


correcto=

p.correcta.every(x=>seleccionadas.includes(x))

&&

seleccionadas.length==p.correcta.length;


}

else{


correcto=p.correcta.includes(seleccionadas[0]);


}



let img=document.getElementById("imagenPregunta");

let mensaje=document.getElementById("mensajeError");



if(correcto){


playSound(sonidoOk);


img.src=p.imgOk;

img.style.display="block";


mensaje.style.color="green";

mensaje.innerHTML="Correcto ❤️";



setTimeout(()=>{


preguntaActual++;


if(preguntaActual>=preguntas.length){


document.getElementById("test").style.display="none";


document.getElementById("final").style.display="block";


escribirTexto();


}

else{


mostrarPregunta();


}


},1000);



}

else{


erroresPregunta++;


playSound(sonidoBad);



if(erroresPregunta>=2){


img.src="img/mepicalamano.jpg";


mensaje.innerHTML="JAJA ya van 2 errores, me pica la mano 😭";


}


else if(p.imagenError){


img.src=p.imagenError;


mensaje.innerHTML="Quedate con el ps 😭";


}


else{


img.src="img/enojado.jpg";


mensaje.innerHTML="Ya pues JAJAJA 😭";


}




img.style.display="block";


mensaje.style.color="red";



}



}






// =========================
// CARTA FINAL
// =========================


const texto=

`Querida Britney ❤️

Quizás no soy el chico perfecto ni como los libros, animes o kdramas.

Pero quiero seguir creando recuerdos contigo, aprender de ti y adecuarme a ti porque me gusta tu presencia en mi vida.

Me encanta tu forma de ser y la amabilidad que tienes con los demás.

Entiendo eso porque yo también intento ayudar a las personas cuando puedo.

Quizás no siempre quieras pedirme ayuda, pero quiero que recuerdes que aquí estaré para ti pase lo que pase.

Si algún día estás triste recuerda que aquí habrá alguien para escucharte y acompañarte ❤️

Hice esta página porque sentía que un mensaje no era suficiente.

Gracias por estar en mi vida Britney ❤️`;



let i=0;



function escribirTexto(){


let caja=document.getElementById("mensajeFinal");


caja.innerHTML="";


i=0;



function escribir(){


if(i<texto.length){


caja.innerHTML+=texto.charAt(i);


i++;


setTimeout(escribir,30);


}


}


escribir();


}







function mostrarVideo(){


document.getElementById("videoFinal")
.style.display="block";


}







// =========================
// CORAZONES
// =========================


function crearCorazon(){


const contenedor=document.getElementById("corazones");


if(!contenedor)return;



let corazon=document.createElement("span");


corazon.className="corazon";


corazon.innerHTML="❤️";


corazon.style.left=Math.random()*100+"%";


corazon.style.animationDuration=(3+Math.random()*3)+"s";



contenedor.appendChild(corazon);



setTimeout(()=>{


corazon.remove();


},6000);



}


setInterval(crearCorazon,500);