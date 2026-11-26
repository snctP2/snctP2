const LOCAL_SUBMISSION_DATA = {
    'submissao.json': {
        date: '2025-11-14',
        descricao: 'Os autores interessados em apresentar trabalhos na Semana Nacional de Ciência e Tecnologia (SNCT) 2025 poderão submeter seus resumos simples no período de 27 de outubro a 14 de novembro de 2025. A apresentação dos banners será realizada no dia 28 de novembro de 2025, na Praça da Bonelle, a partir das 18h. A confecção e impressão dos banners serão de responsabilidade dos autores. Antes de realizar a submissão, é indispensável a leitura do regulamento disponível no site oficial do evento, onde constam as normas de formatação, critérios de avaliação e demais orientações para participação. Trabalhos enviados fora do prazo ou em desacordo com o regulamento não serão aceitos.',
        regulamento: 'pages/assets/documents/eventos/submissao/submissao_2025_regulamento.docx',
        modelo: 'pages/assets/documents/eventos/submissao/submissao_2025_modelo_resumo.docx',
        template: 'pages/assets/documents/eventos/submissao/submissao_2025_banner_template.pptx'
    },
    'submissao_2025.json': {
        date: '2025-11-14',
        descricao: 'Os autores interessados em apresentar trabalhos na Semana Nacional de Ciência e Tecnologia (SNCT) 2025 poderão submeter seus resumos simples no período de 27 de outubro a 14 de novembro de 2025. A apresentação dos banners será realizada no dia 28 de novembro de 2025, na Praça da Bonelle, a partir das 18h. A confecção e impressão dos banners serão de responsabilidade dos autores. Antes de realizar a submissão, é indispensável a leitura do regulamento disponível no site oficial do evento, onde constam as normas de formatação, critérios de avaliação e demais orientações para participação. Trabalhos enviados fora do prazo ou em desacordo com o regulamento não serão aceitos.',
        regulamento: 'pages/assets/documents/eventos/submissao/submissao_2025_regulamento.docx',
        modelo: 'pages/assets/documents/eventos/submissao/submissao_2025_modelo_resumo.docx',
        template: 'pages/assets/documents/eventos/submissao/submissao_2025_banner_template.pptx'
    },
    'submissao_2026.json': {
        date: '2026-11-26',
        descricao: 'Os autores interessados em apresentar trabalhos na Semana Nacional de Ciência e Tecnologia (SNCT) 2026 poderão submeter seus resumos simples no período da edição, conforme edital oficial. Acompanhe os prazos e normas no regulamento disponível no site e nas redes sociais da organização.',
        regulamento: 'pages/assets/documents/eventos/submissao/Edital de submissao assinado.pdf',
        modelo: '',
        template: ''
    }
};

function getAnoSubmissao() {
    const ano = new URLSearchParams(window.location.search).get('ano');
    return ano ? parseInt(ano, 10) : 2026;
}

function getLocalSubmissionData(file) {
    return LOCAL_SUBMISSION_DATA[file] || null;
}

function configureDocumentLink(id, file, label, icon) {
    const link = document.getElementById(id);
    if (!link) return;

    const container = link.closest('.arquivo');
    const heading = container?.querySelector('h5');

    if (file) {
        link.classList.remove('documento-indisponivel');
        link.removeAttribute('aria-disabled');
        link.removeAttribute('tabindex');
        link.href = file;
        link.download = file.split('/').pop();
        link.setAttribute('aria-label', `Baixar ${label}`);
        link.title = `Baixar ${label}`;
        link.innerHTML = `<img src="${icon}" alt="${label}">`;
        if (heading) heading.textContent = `${label} abaixo`;
        return;
    }

    link.removeAttribute('href');
    link.removeAttribute('download');
    link.classList.add('documento-indisponivel');
    link.setAttribute('aria-disabled', 'true');
    link.setAttribute('tabindex', '-1');
    link.setAttribute('aria-label', `${label}: em breve`);
    link.title = 'Em breve';
    link.innerHTML = '<span class="mensagem-em-breve">Em breve</span>';
    if (heading) heading.textContent = 'Em breve';
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const ano = getAnoSubmissao();
        const arquivos = [
            `pages/assets/data/submissao_${ano}.json`,
            'pages/assets/data/submissao.json'
        ];

        let d = null;
        for (const arquivo of arquivos) {
            const fallback = getLocalSubmissionData(arquivo.split('/').pop());
            if (window.location.protocol === 'file:' && fallback) {
                d = fallback;
                break;
            }

            try {
                const r = await fetch(arquivo);
                if (!r.ok) throw new Error('HTTP ' + r.status);
                d = await r.json();
                break;
            } catch (error) {
                if (fallback) {
                    d = fallback;
                    break;
                }
            }
        }

        if (!d) throw new Error('Nenhum arquivo de submissão encontrado.');

        document.getElementById('descricao').innerHTML = d.descricao || '';
        configureDocumentLink(
            'regulamento',
            d.regulamento,
            'Regulamento',
            'pages/assets/images/geral/pdf_icon.png'
        );
        configureDocumentLink(
            'modelo',
            d.modelo,
            'Modelo do resumo',
            'pages/assets/images/geral/document_icon.png'
        );
        configureDocumentLink(
            'template',
            d.template,
            'Template do banner',
            'pages/assets/images/geral/pptx_icon.png'
        );
        const $date = document.getElementById('date');
        if ($date && d.date) $date.textContent = 'Data Limite: ' + d.date;
    } catch (e) {
        console.error('Erro ao carregar os dados de submissão:', e);
    }
});
