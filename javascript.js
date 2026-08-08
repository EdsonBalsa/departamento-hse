// =========================================
// DEPARTAMENTO HSE - ZONA SUL
// SCRIPT.JS
// =========================================


// NÚMERO OFICIAL DO WHATSAPP
// Colocar o número com indicativo de Angola.
// Exemplo: 244923456789

const whatsappNumber = "244972083912";


// MENSAGEM PADRÃO

const whatsappMessage =
    "Olá! Gostaria de obter informações sobre as formações do Departamento HSE – Zona Sul.";


// CRIAR LINK DO WHATSAPP

const whatsappLink =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;


// TODOS OS BOTÕES DO WHATSAPP

const whatsappButtons = document.querySelectorAll(
    ".btn-whatsapp, .btn-secondary, .whatsapp-floating"
);


// APLICAR O LINK

whatsappButtons.forEach(button => {

    button.href = whatsappLink;

    button.target = "_blank";

    button.rel = "noopener noreferrer";

});