onload = () =>{
        document.body.classList.remove("container");
};
window.addEventListener("load", () => {
    setTimeout(() => {
        let mensaje = document.getElementById("mensaje");
        if(mensaje){
            mensaje.style.opacity = "1";
        }
    }, 3000);
});
window.addEventListener("load", () => {

    const audio = document.getElementById("musica");

    function reproducirMusica(){
        if(audio){
            audio.volume = 90;
            audio.play().catch(() => {});
        }
    }


    setInterval(() => {
        if(audio && audio.paused){
            audio.play().catch(()=>{});
        }
    }, 1000);

    // también cuando el usuario toque la pantalla
    document.addEventListener("click", reproducirMusica);
    // TEXTO ANIMADO
    const texto = `🌻Podría llenarte de mil flores amor🌻, pero ninguna sería tan hermosa como tú Alejita  💘 ,
porque simplemente no existe nadie como tú👩‍❤️‍👨














 📅 Llevamos 1 año❤️,5 meses💫, 13 días🌸 juntos`;

    let i = 0;
    const velocidad = 60;
    const mensaje = document.getElementById("mensaje");

    function escribir(){
        if(i < texto.length){
            if(texto.charAt(i) === "\n"){
                mensaje.innerHTML += "<br>";
            } else {
                mensaje.innerHTML += texto.charAt(i);
            }
            i++;
            setTimeout(escribir, velocidad);
        }
    }

    setTimeout(escribir, 1000);
});

