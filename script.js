$(document).ready(function() {
    let noClickCount = 0;
    const noMessages = ["¿Segura?", "¿En serio?", "¡Piénsalo bien!", "¡Vamos!", "Última oportunidad...", "¡Sí!"];

    const audio = document.getElementById("love-audio");

    // Abrir carta
    $('#open').click(function() {
        $('#envelope').removeClass('close').addClass('open');
        $(this).fadeOut();

        // Reproducir música
        audio.volume = 0.4;
        audio.play();
    });

    // Botón Sí
    $('#yes-btn').click(function() {
        $('.second-letter').addClass('show');
        $('.buttons-container').fadeOut();
    });

    // Botón No
    $('#no-btn').click(function(e) {
        e.preventDefault();

        const envelope = $('#envelope');
        const envelopeRect = envelope[0].getBoundingClientRect();

        const randomX = Math.random() * 300 - 150;
        const randomY = Math.random() * 200 - 100;

        $(this).addClass('moving-no');

        setTimeout(() => {
            $(this).removeClass('moving-no');

            $(this).css({
                'position': 'fixed',
                'left': `${envelopeRect.left + envelopeRect.width/2 + randomX}px`,
                'top': `${envelopeRect.top + envelopeRect.height/2 + randomY}px`,
                'transform': 'none',
                'z-index': '1000'
            });

            if (noClickCount < noMessages.length) {
                $(this).text(noMessages[noClickCount]);
                noClickCount++;

                if (noClickCount === noMessages.length) {
                    $(this).off('click').click(function() {
                        $('#yes-btn').click();
                    });
                }
            }
        }, 500);
    });

    // Botón Volver
    $('#back-btn').click(function() {
        $('.second-letter').removeClass('show');
        $('.buttons-container').fadeIn();

        const noBtn = $('#no-btn');
        noBtn.text('No');
        noBtn.css({
            'position': '',
            'left': '',
            'top': '',
            'transform': '',
            'z-index': ''
        });
        noClickCount = 0;
    });
});
