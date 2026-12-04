// Dados da loja usados no site inteiro.
export const loja = {
  nome: 'Legare Essence',
  whatsapp: '5533998056536',
  whatsappExibicao: '(33) 99805-6536',
  instagram: '@legareessence',
  instagramUrl: 'https://www.instagram.com/legareessence/',
  cidade: 'Governador Valadares, MG',
  frase: 'Perfume não é só cheiro — é identidade!'
};

export const formatarPreco = (valor) =>
  typeof valor === 'number'
    ? valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : 'Consulte';

export const linkWhatsApp = (mensagem) =>
  `https://wa.me/${loja.whatsapp}?text=${encodeURIComponent(mensagem)}`;

export const mensagemProduto = (p) =>
  `Olá, Legare! Vi no catálogo e tenho interesse no *${p.nome}*${p.ml ? ` (${p.ml}ml)` : ''}. Ainda tem disponível?`;
