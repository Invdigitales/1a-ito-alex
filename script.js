
let diaEvento = new Date('December 29, 2026 21:00:00').getTime();
let boton = document.querySelector("#btn")

// Lógica para simular la carga y actualizar el porcentaje
    const percentageEl = document.getElementById('percentage');
    const progressBarEl = document.getElementById('progress-bar');
    const preloaderEl = document.getElementById('preloader');

    let currentProgress = 0;

    const interval = setInterval(() => {
      // Incremento aleatorio para dar sensación de carga real
      currentProgress += Math.floor(Math.random() * 8) + 2;

      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Ocultar el preloader al terminar
        setTimeout(() => {
          preloaderEl.classList.add('hidden');
          document.body.style.overflow = 'auto'; // Habilitar scroll de la página
        }, 500);
      }

      percentageEl.textContent = `${currentProgress}%`;
      progressBarEl.style.width = `${currentProgress}%`;
    }, 120);

// diaEvento = new Date().getTime() + 1_000 * 20;

let relojE = document.getElementById('reloj');

const diaM = 86_400_000;
const horaM = 3_600_000;
const minutoM = 60_000;
const segundoM = 1_000;
const ejecutarReloj = setInterval(
    () => {

        let hoy = new Date().getTime();
        let distancia = diaEvento - hoy;

        let diaR = Math.trunc(distancia / diaM);

        let horaR = Math.trunc((distancia % diaM) / horaM);

        let minutoR = Math.trunc((distancia % horaM) / minutoM);

        let segundoR = Math.trunc((distancia % minutoM) / segundoM);

        if (distancia  < 1) {
            clearInterval(ejecutarReloj);
            diaEventoAhora();
        }

        pintarElementos(diaR, horaR, minutoR, segundoR);

    }
, 1000);

let creDia = document.getElementById('cre-dia');
let creHora = document.getElementById('cre-hora');
let creMinuto = document.getElementById('cre-minuto');
let creSegundo = document.getElementById('cre-segundo');
function pintarElementos(dia, hora, minuto, segundo) {

    segundo = (segundo < 10) ? '0' + segundo : segundo;

    minuto = (minuto < 10) ? '0' + minuto : minuto;

    hora = (hora < 10) ? '0' + hora : hora;

    creDia.innerHTML = dia;
    creHora.innerHTML = hora;
    creMinuto.innerHTML = minuto;
    creSegundo.innerHTML = segundo;
}



  boton.addEventListener("click", () => {

    Swal.fire({
      title: '<strong>VER LA UBICACION<u></u></strong>',
      icon: 'success',
      html:
        'INGRESÁ' +
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2891.0051715124755!2d-66.8468649!3d-29.439453099999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9427d98686da77bd%3A0x585b75a82b78f2a9!2sSal%C3%B3n%20de%20Fiestas%20EQ!5e1!3m2!1ses!2sar!4v1796994929288!5m2!1ses!2sar" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>',
        
        
    })
  });

  