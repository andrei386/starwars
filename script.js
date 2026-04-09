document.addEventListener('DOMContentLoaded', function() {
  
  const audio = document.getElementById('star-music');
  const CRAWL_DURATION = 33000; 
  let musicStopped = false;
  let musicStarted = false; // Garante que o timer de 60s só comece ao tocar

  if (!audio) {
    console.error("❌ Elemento de áudio não encontrado!");
    return;
  }

  audio.volume = 0.5;
  audio.loop = true;

  // Função para iniciar a música e o cronômetro
  function startExperience() {
    if (musicStopped || musicStarted) return;

    audio.play()
      .then(() => {
        musicStarted = true;
        console.log("🎵 Que a força esteja com você! Música iniciada.");

        // Inicia o contador de 60 segundos APENAS após o play de sucesso
        setTimeout(function() {
          stopMusic();
        }, CRAWL_DURATION);
      })
      .catch(err => console.error("Erro ao dar play:", err));
  }

  function stopMusic() {
    musicStopped = true;
    audio.pause();
    audio.currentTime = 0;
    console.log("⏸️ Música parada (tempo esgotado).");
  }

  // Escuta a tecla de ESPAÇO
  document.addEventListener('keydown', function(e) {
    // Verifica se a tecla pressionada é Espaço (código "Space")
    if (e.code === "Space" || e.keyCode === 32) {
      e.preventDefault(); // Impede o scroll da página ao apertar espaço
      
      if (!musicStarted) {
        startExperience();
      } else if (!musicStopped) {
        // Opcional: Se apertar espaço de novo, ele pausa/despausa
        if (audio.paused) {
          audio.play();
        } else {
          audio.pause();
        }
      }
    }
  });

  console.log("⌨️ Aguardando a tecla ESPAÇO para iniciar...");
});