const DATA = 'pages/assets/data/';
const INSCRIPTION_FORM_URL = 'https://forms.gle/4qTwrdp9AxSVi6mm8';
const INSCRIPTION_START = new Date('2027-01-04T00:00:00-03:00');
const INSCRIPTION_END = new Date('2027-01-26T00:00:00-03:00');

const LOCAL_FALLBACK_DATA = {
    'ficto_2.json': {
        descricao: 'Inscrições dos projetos 04/01 a 25/01/2027',
        documentos: [
            {
                title: 'Edital - FICTO',
                descricao: 'Confira as regras do 2ºFICTO no edital.',
                caminho: 'pages/assets/documents/eventos/ficto/Edital finalizado.pdf'
            },
            {
                title: 'Modelo do Resumo - FICTO',
                descricao: 'Modelo do resumo do 2ºFICTO.',
                caminho: 'pages/assets/documents/eventos/ficto/TEMPLATE - II FICTO.docx'
            }
        ],
        trabalhos: [
        ]
    },
    'ficto_1.json': {
        documentos: [
            {
                title: 'Edital - FICTO',
                descricao: 'Edital FICTO.',
                caminho: "Expirado"
            },
            {
                title: 'Modelo do Resumo - FICTO',
                descricao: 'Modelo de resumo - FICTO.',
                caminho: "Expirado"
            },
            {
                title: 'Template do banner - FICTO',
                descricao: 'Template do banner do FICTO.',
                caminho: "Expirado"
            }
        ],
        trabalhos: [
            { posicao: 1, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_01.png' },
            { posicao: 2, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_02.png' },
            { posicao: 3, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_03.png' },
            { posicao: 4, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_04.png' },
            { posicao: 5, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_05.png' },
            { posicao: 6, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_06.png' },
            { posicao: 7, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_07.png' },
            { posicao: 8, caminho: 'pages/assets/images/eventos/ficto_trabalhos_2025/ficto_2025_trabalho_08.png' }
        ],
        bonelle: [
            { posicao: 1, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_01.jpeg' },
            { posicao: 2, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_02.jpeg' },
            { posicao: 3, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_03.jpeg' },
            { posicao: 4, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_04.jpeg' },
            { posicao: 5, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_05.jpeg' },
            { posicao: 6, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_06.jpeg' },
            { posicao: 7, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_07.jpeg' },
            { posicao: 8, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_08.jpeg' },
            { posicao: 9, caminho: 'pages/assets/images/eventos/ficto_praca_2025/snct_09.jpeg' }
        ]
    }
};

function getLocalFallback(file) {
    return LOCAL_FALLBACK_DATA[file] || null;
}

async function getJSON(file) {
    const fallback = getLocalFallback(file);
    if (window.location.protocol === 'file:' && fallback) {
        return fallback;
    }

    try {
        const r = await fetch(DATA + file);
        if (!r.ok) throw new Error(`${file}: HTTP ${r.status}`);
        return await r.json();
    } catch (error) {
        if (fallback) {
            console.warn(`Usando fallback local para ${file}`);
            return fallback;
        }
        throw error;
    }
}

function getPageEdition() {
    const params = new URLSearchParams(window.location.search);
    const edition = params.get('edicao');
    if (edition) return Number(edition);

    return 2;
}

function getEditionDataFile() {
    return getPageEdition() === 1 ? 'ficto_1.json' : 'ficto_2.json';
}

function configureFictoDocument(row, doc) {
    const link = row.querySelector('a');
    const heading = row.querySelector('h5');

    if (doc.caminho === 'Expirado') {
        link.removeAttribute('href');
        link.removeAttribute('download');
        link.classList.add('documento-indisponivel');
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('tabindex', '-1');
        link.setAttribute('aria-label', `${doc.title || 'Documento'}:`);
        link.title = 'Expirado';
        link.innerHTML = '<span class="mensagem-indisponivel">Expirado</span>';
        if (heading) heading.textContent = '';
        return;
    }

    if (doc.caminho) {
        link.href = doc.caminho;
        link.download = doc.caminho.split('/').pop();
        link.setAttribute('aria-label', `Baixar ${doc.title || 'documento'}`);
        link.title = `Baixar ${doc.title || 'documento'}`;
        link.innerHTML = '<img src="pages/assets/images/geral/pdf_icon.png" alt="Ícone de documento" class="ficto-img">';
        if (heading) heading.textContent = 'Baixar arquivo';
        return;
    }

    link.removeAttribute('href');
    link.removeAttribute('download');
    link.classList.add('documento-indisponivel');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('tabindex', '-1');
    link.setAttribute('aria-label', `${doc.title || 'Documento'}: em breve`);
    link.title = 'Em breve';
    link.innerHTML = '<span class="mensagem-em-breve">Em breve</span>';
    if (heading) heading.textContent = 'Em breve';
}

function configureInscriptionButton(edition) {
    const button = document.getElementById('btnInscricao');
    if (!button || edition !== 2) return;

    button.hidden = false;
    const now = Date.now();
    if (now < INSCRIPTION_START.getTime() || now >= INSCRIPTION_END.getTime()) return;

    button.disabled = false;
    button.addEventListener('click', () => {
        window.location.assign(INSCRIPTION_FORM_URL);
    });
}

async function loadInfo() {
    try {
        const ficto = await getJSON(getEditionDataFile());

        const $desc = document.getElementById('descricao');
        const $docs = document.getElementById('ficto-docs-container');
        $desc.innerHTML = '';
        $docs.innerHTML = '';

        if (ficto.descricao) {
            $desc.insertAdjacentHTML('beforeend', `<h5>${ficto.descricao}</h5>`);
        }

        (ficto.documentos || []).forEach(doc => {
            if (doc.descricao) {
                $desc.insertAdjacentHTML('beforeend', `<h5>${doc.descricao}</h5>`);
            }

            const row = document.createElement('div');
            row.className = 'submit-item ficto-doc-row';
            row.innerHTML = `
                <h2>${doc.title || 'Documento'}</h2>
                <div class="arquivo ficto-doc-card">
                    <h5>Baixar arquivo</h5>
                    <a href="#" aria-label="Documento"></a>
                </div>
            `;
            configureFictoDocument(row, doc);
            $docs.appendChild(row);
        });
    } catch (e) {
        console.error('Erro ao carregar dados da FICTO:', e);
    }
}

async function loadCarousel(key, innerId, indicatorsId, carouselId) {
    try {
        const data = await getJSON(getEditionDataFile());
        const images = (data[key] || [])
            .filter(image => image.caminho)
            .slice()
            .sort((a, b) => a.posicao - b.posicao);
        const inner = document.getElementById(innerId);
        const indicators = document.getElementById(indicatorsId);
        if (!inner || !indicators) return;

        inner.innerHTML = '';
        indicators.innerHTML = '';

        const section = document.getElementById(
            key === 'trabalhos' ? 'secaoTrabalhos' : 'secaoImagensEvento'
        );
        if (!images.length) {
            if (section) section.hidden = true;
            return;
        }
        if (section) section.hidden = false;

        images.forEach((img, i) => {
            inner.insertAdjacentHTML('beforeend',
                `<div class="carousel-item ${i === 0 ? 'active' : ''}">
                    <img src="${img.caminho}" class="d-block w-100" alt="Imagem ${i + 1}">
                </div>`);
            indicators.insertAdjacentHTML('beforeend',
                `<button type="button" data-bs-target="#${carouselId}" data-bs-slide-to="${i}"
                    ${i === 0 ? 'class="active" aria-current="true"' : ''}></button>`);
        });

        if (images.length) bootstrap.Carousel.getOrCreateInstance('#' + carouselId);
    } catch (e) {
        console.error(`Erro ao carregar ${key}:`, e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const edition = getPageEdition();
    const main = document.querySelector('.ficto-main');
    const titleText = `${edition}º FICTO`;
    const title = document.querySelector('.ficto-main h1');
    if (main) main.classList.add(`ficto-main--edition-${edition}`);
    if (title) title.textContent = titleText;
    document.title = titleText;

    configureInscriptionButton(edition);
    loadInfo();
    loadCarousel('trabalhos', 'innerTrabalhos', 'indicatorsTrabalhos', 'carouselTrabalhos');
    loadCarousel('bonelle', 'innerFicto', 'indicatorsFicto', 'carouselFicto');
});
