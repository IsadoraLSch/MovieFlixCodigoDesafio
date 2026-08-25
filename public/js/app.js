
// =========================
// Dados de filmes e séries
// =========================

const filmes = [
    {
        id: 1,
        tipo: 'filme',
        titulo: 'Avatar',
        categoria: 'Ficção científica',
        ano: 2009,
        duracao: '2h 42min',
        avaliacao: 7.8,
        imagem: 'https://images.pexels.com/photos/799137/pexels-photo-799137.jpeg',
        sinopse: 'Em um futuro distante, Jake Sully, um ex-fuzileiro naval paraplégico, é enviado ao planeta Pandora em uma missão especial. Lá, ele se envolve com os Na\'vi, habitantes locais, e precisa escolher entre seguir ordens ou proteger o novo mundo que aprendeu a amar.'
    },
    {
        id: 2,
        tipo: 'filme',
        titulo: 'Vingadores: Ultimato',
        categoria: 'Ação / Super-herói',
        ano: 2019,
        duracao: '3h 1min',
        avaliacao: 8.4,
        imagem: 'https://images.pexels.com/photos/799131/pexels-photo-799131.jpeg',
        sinopse: 'Após os eventos devastadores de Guerra Infinita, os Vingadores restantes se unem para reverter as ações de Thanos e restaurar a ordem no universo, enfrentando desafios emocionais e físicos em uma batalha épica final.'
    },
    {
        id: 3,
        tipo: 'filme',
        titulo: 'Interestelar',
        categoria: 'Ficção científica / Drama',
        ano: 2014,
        duracao: '2h 49min',
        avaliacao: 9.0,
        imagem: 'https://images.pexels.com/photos/23769/pexels-photo.jpg',
        sinopse: 'Com a Terra à beira do colapso, um grupo de astronautas viaja através de um buraco de minhoca em busca de um novo lar para a humanidade. A jornada explora temas profundos como amor, tempo e sacrifício.'
    },
    {
        id: 4,
        tipo: 'filme',
        titulo: 'Batman',
        categoria: 'Ação / Suspense',
        ano: 2022,
        duracao: '2h 56min',
        avaliacao: 8.2,
        imagem: 'https://images.pexels.com/photos/799127/pexels-photo-799127.jpeg',
        sinopse: 'Bruce Wayne, como Batman, investiga uma série de crimes brutais em Gotham, enfrentando um vilão enigmático enquanto lida com seus próprios demônios internos e a corrupção que domina a cidade.'
    }
];

const series = [
    {
        id: 5,
        tipo: 'serie',
        titulo: 'Stranger Things',
        categoria: 'Ficção científica / Terror',
        temporadas: 4,
        ano: 2016,
        avaliacao: 8.7,
        imagem: 'https://images.pexels.com/photos/799140/pexels-photo-799140.jpeg',
        sinopse: 'Em uma pequena cidade, um grupo de crianças enfrenta eventos sobrenaturais após o desaparecimento de um amigo. Criaturas de outra dimensão, experimentos secretos e mistérios se entrelaçam em uma trama cheia de nostalgia dos anos 80.'
    },
    {
        id: 6,
        tipo: 'serie',
        titulo: 'The Last of Us',
        categoria: 'Drama / Pós-apocalíptico',
        temporadas: 1,
        ano: 2023,
        avaliacao: 9.1,
        imagem: 'https://images.pexels.com/photos/799141/pexels-photo-799141.jpeg',
        sinopse: 'Em um mundo devastado por uma pandemia, Joel e Ellie embarcam em uma jornada perigosa através dos Estados Unidos. A série explora laços humanos, sobrevivência e moralidade em um cenário brutal e emocionante.'
    }
];

// =========================
// Renderização de cards
// =========================

function criarCard(item) {
    const card = document.createElement('article');
    card.classList.add('card');
    card.setAttribute('data-id', item.id);

    const imageWrapper = document.createElement('div');
    imageWrapper.classList.add('card-image-wrapper');

    const img = document.createElement('img');
    img.src = item.imagem;
    img.alt = item.titulo;

    const badge = document.createElement('span');
    badge.classList.add('card-badge');
    badge.innerHTML = `
        <i class="fa-solid ${item.tipo === 'filme' ? 'fa-film' : 'fa-tv'}"></i>
        ${item.tipo === 'filme' ? 'Filme' : 'Série'}
    `;

    imageWrapper.appendChild(img);
    imageWrapper.appendChild(badge);

    const content = document.createElement('div');
    content.classList.add('card-content');

    const title = document.createElement('h3');
    title.classList.add('card-title');
    title.textContent = item.titulo;

    const meta = document.createElement('div');
    meta.classList.add('card-meta');

    const categoriaSpan = document.createElement('span');
    categoriaSpan.innerHTML = `<i class="fa-solid fa-tag"></i> ${item.categoria}`;
    meta.appendChild(categoriaSpan);

    const anoSpan = document.createElement('span');
    anoSpan.innerHTML = `<i class="fa-solid fa-calendar"></i> ${item.ano}`;
    meta.appendChild(anoSpan);

    if (item.tipo === 'filme') {
        const duracaoSpan = document.createElement('span');
        duracaoSpan.innerHTML = `<i class="fa-solid fa-clock"></i> ${item.duracao}`;
        meta.appendChild(duracaoSpan);
    } else {
        const temporadasSpan = document.createElement('span');
        temporadasSpan.innerHTML = `<i class="fa-solid fa-layer-group"></i> ${item.temporadas} temporada(s)`;
        meta.appendChild(temporadasSpan);
    }

    const footer = document.createElement('div');
    footer.classList.add('card-footer');

    const ratingSpan = document.createElement('span');
    ratingSpan.classList.add('rating');
    ratingSpan.innerHTML = `<i class="fa-solid fa-star"></i> ${item.avaliacao.toFixed(1)} / 10`;

    const tagSpan = document.createElement('span');
    tagSpan.classList.add('tag');
    tagSpan.textContent = item.tipo === 'filme' ? 'Destaque' : 'Série original';

    footer.appendChild(ratingSpan);
    footer.appendChild(tagSpan);

    content.appendChild(title);
    content.appendChild(meta);
    content.appendChild(footer);

    card.appendChild(imageWrapper);
    card.appendChild(content);

    card.addEventListener('click', () => abrirModal(item));

    return card;
}

function renderizarFilmes(listaFilmes) {
    const filmesGrid = document.getElementById('filmes-grid');
    filmesGrid.innerHTML = '';
    listaFilmes.forEach(filme => {
        filmesGrid.appendChild(criarCard(filme));
    });
    document.getElementById('total-filmes').textContent = listaFilmes.length;
}

function renderizarSeries(listaSeries) {
    const seriesGrid = document.getElementById('series-grid');
    seriesGrid.innerHTML = '';
    listaSeries.forEach(serie => {
        seriesGrid.appendChild(criarCard(serie));
    });
    document.getElementById('total-series').textContent = listaSeries.length;
}

// =========================
// Modal
// =========================

const modalOverlay = document.getElementById('modal-overlay');
const modal = document.getElementById('modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalMeta = document.getElementById('modal-meta');
const modalRating = document.getElementById('modal-rating');
const modalSynopsis = document.getElementById('modal-synopsis');
const modalCloseBtn = document.getElementById('modal-close');

function abrirModal(item) {
    modalImage.src = item.imagem;
    modalImage.alt = item.titulo;
    modalTitle.textContent = item.titulo;

    modalMeta.innerHTML = '';

    const tipoSpan = document.createElement('span');
    tipoSpan.textContent = item.tipo === 'filme' ? 'Filme' : 'Série';
    modalMeta.appendChild(tipoSpan);

    const categoriaSpan = document.createElement('span');
    categoriaSpan.textContent = item.categoria;
    modalMeta.appendChild(categoriaSpan);

    const anoSpan = document.createElement('span');
    anoSpan.textContent = item.ano;
    modalMeta.appendChild(anoSpan);

    if (item.tipo === 'filme') {
        const duracaoSpan = document.createElement('span');
        duracaoSpan.textContent = item.duracao;
        modalMeta.appendChild(duracaoSpan);
    } else {
        const temporadasSpan = document.createElement('span');
        temporadasSpan.textContent = `${item.temporadas} temporada(s)`;
        modalMeta.appendChild(temporadasSpan);
    }

    modalRating.innerHTML = `<i class="fa-solid fa-star"></i> Avaliação: ${item.avaliacao.toFixed(1)} / 10`;
    modalSynopsis.textContent = item.sinopse;

    modalOverlay.classList.add('active');
    modal.classList.add('active');
}

function fecharModal() {
    modalOverlay.classList.remove('active');
    modal.classList.remove('active');
}

modalCloseBtn.addEventListener('click', fecharModal);

modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
        fecharModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        fecharModal();
    }
});

// =========================
// Scroll suave
// =========================

function scrollToSection(id) {
    const section = document.getElementById(id);
    if (!section) return;

    const headerHeight = document.querySelector('header').offsetHeight;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const offsetTop = sectionTop - headerHeight + 5;

    window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
    });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            const id = href.substring(1);
            scrollToSection(id);
        }
    });
});

// =========================
// Menu hambúrguer
// =========================

const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    if (mobileMenu.classList.contains('open')) {
        mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
    } else {
        mobileMenu.style.maxHeight = '0';
    }
});

mobileMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileMenu.style.maxHeight = '0';
    });
});

// =========================
// Botão voltar ao topo
// =========================

const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =========================
// Barra de pesquisa de filmes
// =========================

const searchInput = document.getElementById('search-input');

searchInput.addEventListener('input', () => {
    const termo = searchInput.value.toLowerCase().trim();
    const filtrados = filmes.filter(filme =>
        filme.titulo.toLowerCase().includes(termo) ||
        filme.categoria.toLowerCase().includes(termo)
    );
    renderizarFilmes(filtrados);
});

// =========================
// Validação de formulários
// =========================

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Cadastro
const cadastroForm = document.getElementById('cadastro-form');
const cadastroMensagem = document.getElementById('cadastro-mensagem');

cadastroForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('cadastro-nome').value.trim();
    const email = document.getElementById('cadastro-email').value.trim();
    const senha = document.getElementById('cadastro-senha').value;
    const confirmar = document.getElementById('cadastro-confirmar').value;

    cadastroMensagem.textContent = '';
    cadastroMensagem.className = 'message';

    if (!nome || !email || !senha || !confirmar) {
        cadastroMensagem.textContent = 'Por favor, preencha todos os campos obrigatórios.';
        cadastroMensagem.classList.add('error');
        return;
    }

    if (!validarEmail(email)) {
        cadastroMensagem.textContent = 'Por favor, informe um e-mail válido.';
        cadastroMensagem.classList.add('error');
        return;
    }

    if (senha.length < 6) {
        cadastroMensagem.textContent = 'A senha deve ter pelo menos 6 caracteres.';
        cadastroMensagem.classList.add('error');
        return;
    }

    if (senha !== confirmar) {
        cadastroMensagem.textContent = 'A senha e a confirmação não coincidem.';
        cadastroMensagem.classList.add('error');
        return;
    }

    cadastroMensagem.textContent = 'Cadastro realizado com sucesso! Bem-vindo ao MovieFlix.';
    cadastroMensagem.classList.add('success');

    cadastroForm.reset();
});

// Login
const loginForm = document.getElementById('login-form');
const loginMensagem = document.getElementById('login-mensagem');

loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const email = document.getElementById('login-email').value.trim();
    const senha = document.getElementById('login-senha').value;

    loginMensagem.textContent = '';
    loginMensagem.className = 'message';

    if (!email || !senha) {
        loginMensagem.textContent = 'Por favor, preencha e-mail e senha.';
        loginMensagem.classList.add('error');
        return;
    }

    if (!validarEmail(email)) {
        loginMensagem.textContent = 'Por favor, informe um e-mail válido.';
        loginMensagem.classList.add('error');
        return;
    }

    if (senha.length < 6) {
        loginMensagem.textContent = 'Senha inválida. Verifique e tente novamente.';
        loginMensagem.classList.add('error');
        return;
    }

    loginMensagem.textContent = 'Login realizado com sucesso! (Simulação, sem integração com servidor).';
    loginMensagem.classList.add('success');

    loginForm.reset();
});

// Contato
const contatoForm = document.getElementById('contato-form');
const contatoMensagemStatus = document.getElementById('contato-mensagem-status');

contatoForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('contato-nome').value.trim();
    const email = document.getElementById('contato-email').value.trim();
    const mensagem = document.getElementById('contato-mensagem').value.trim();

    contatoMensagemStatus.textContent = '';
    contatoMensagemStatus.className = 'message';

    if (!nome || !email || !mensagem) {
        contatoMensagemStatus.textContent = 'Por favor, preencha todos os campos.';
        contatoMensagemStatus.classList.add('error');
        return;
    }

    if (!validarEmail(email)) {
        contatoMensagemStatus.textContent = 'Por favor, informe um e-mail válido.';
        contatoMensagemStatus.classList.add('error');
        return;
    }

    contatoMensagemStatus.textContent = 'Mensagem enviada com sucesso!';
    contatoMensagemStatus.classList.add('success');

    contatoForm.reset();
});

// =========================
// Inicialização
// =========================

document.addEventListener('DOMContentLoaded', () => {
    renderizarFilmes(filmes);
    renderizarSeries(series);
});