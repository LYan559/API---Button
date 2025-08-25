// Lista de instrumentos com links de compra
const instrumentos = [
    {
        nome: "Guitarra Fender Stratocaster",
        descricao: "Clássica guitarra elétrica com timbre inconfundível, ideal para rock e blues.",
        preco: "R$ 5.499,00",
        imagem: "img/whatsapp-image-2023-05-10-at-21-28-081-c3e75907c7752473b116838251682852-1024-1024.jpeg",
        link: "https://www.fender.com/en-US/electric-guitars/stratocaster/"
    },
    {
        nome: "Teclado Yamaha PSR-E373",
        descricao: "Teclado portátil de 61 teclas com centenas de timbres e recursos interativos.",
        preco: "R$ 2.199,00",
        imagem: "img/D_Q_NP_2X_932393-MLA81161607980_122024-T.webp",
        link: "https://br.yamaha.com/pt/products/musical_instruments/keyboards/portable_keyboards/psr-e373/index.html"
    },
    {
        nome: "Bateria Pearl Export",
        descricao: "Bateria acústica completa com som poderoso, perfeita para iniciantes e profissionais.",
        preco: "R$ 6.799,00",
        imagem: "img/bateria-new-pearl-export-series-satin-shadow-black-221012141614cx-somente-tambores-145124.jpeg",
        link: "https://pearldrum.com/products/drumsets/export/"
    },
    {
        nome: "Saxofone Yamaha YAS-280",
        descricao: "Saxofone alto com acabamento impecável e excelente afinação, ideal para jazz e orquestra.",
        preco: "R$ 8.999,00",
        imagem: "img/saxofone-alto-yas-280-id-yamaha_8_300.webp",
        link: "https://br.yamaha.com/pt/products/musical_instruments/winds/saxophones/yas-280/index.html"
    },
    {
        nome: "Baixo Music Man StingRay",
        descricao: "Baixo elétrico lendário, timbre encorpado e construção impecável para todos os estilos.",
        preco: "R$ 7.299,00",
        imagem: "img/img_7213-41610101c7eb25f83617283259190911-1024-1024.jpg",
        link: "https://www.music-man.com/instruments/basses/stingray"
    }
];

// Função para mostrar os dados do instrumento
function mostrarInstrumento(index) {
    const item = instrumentos[index];

    // Atualiza os elementos na página
    document.getElementById("imagem").innerHTML = `<img src="${item.imagem}" width="250px">`;
    document.getElementById("nome").innerHTML = `<h2>${item.nome}</h2>`;
    document.getElementById("descricao").innerHTML = `<p>${item.descricao}</p>`;
    document.getElementById("preco").innerHTML = `<strong>Preço: ${item.preco}</strong>`;
    document.getElementById("link").innerHTML = `<a href="${item.link}" target="_blank"> Ver mais detalhes</a>`;

    // Aplica a classe show para exibir a imagem com animação
    const img = document.querySelector("#imagem img");
    setTimeout(() => {
        img.classList.add("show");
    }, 50);

    // Adiciona a animação de transição nos textos
    ["imagem", "nome", "descricao", "preco", "link"].forEach(id => {
        document.getElementById(id).classList.add("fade-in");
    });

    // Remove a animação depois para reutilizar
    setTimeout(() => {
        ["imagem", "nome", "descricao", "preco", "link"].forEach(id => {
            document.getElementById(id).classList.remove("fade-in");
        });
    }, 600);
}
