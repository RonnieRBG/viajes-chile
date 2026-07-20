$(document).ready(function () {
    
    const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));

   
    $('#enviarCorreo').click(function (event) {
        event.preventDefault();
        alert('El correo fue enviado correctamente...');
    });

   
    $(window).scroll(function () {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('bg-info').removeClass('bg-transparent-custom');
        } else {
            $('.navbar').addClass('bg-transparent-custom').removeClass('bg-info');
        }
    });
});