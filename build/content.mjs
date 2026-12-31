// Conteúdo único do site. Tudo que aparece nas páginas, no JSON-LD,
// no sitemap e no llms.txt sai daqui — edite aqui e rode `npm run build`.

import { planosErp, compare as compareErp } from "./planos2027.mjs";

export const site = {
  name: "Brinderoz",
  url: "https://www.brinderoz.com.br",
  erp: "https://brinderozerp.com.br",
  signup: "https://brinderozerp.com.br/Register",
  login: "https://brinderozerp.com.br/Login",
  whatsapp: "https://wa.me/5582993287935?text=Ol%C3%A1%2C%20quero%20conhecer%20o%20Brinderoz",
  whatsappNumber: "+55 82 99328-7935",
  youtube: "https://www.youtube.com/@brinderoz",
  appStore: "https://apps.apple.com/br/app/brinderoz/id6818638116",
  playStore: "https://play.google.com/store/apps/details?id=br.com.brinderoz",
  updated: "2026-12-31",
  tagline: "O maior ERP do Brasil para empresas de personalizados",
  oneLiner:
    "Brinderoz é um ERP online para empresas de personalizados: gráficas rápidas, papelarias personalizadas, sublimação, estamparia, gravação a laser, impressão 3D e brindes corporativos. Reúne orçamento com margem, aprovação de arte, produção em Kanban, estoque de insumos, PDV, financeiro e loja online BrinderozSHOP, no navegador e nos aplicativos para iPhone e Android.",
};

// Recursos do ERP que não aparecem no site.
const foraDoSite = new Set(["Banco Inter", "Cora", "Sicredi"]);
export const compare = compareErp.map(([area, rows]) => [area, rows.filter(([n]) => !foraDoSite.has(n))]);

const textosPlano = {
  basico: ["Para quem produz sozinho e quer sair da planilha.", ["Pedidos, orçamentos e clientes", "PDV para venda no balcão", "Painel de produção e agenda", "Estoque de produtos e caixa"]],
  plus: ["Para vender online e emitir nota fiscal.", ["Tudo do Básico", "Loja virtual e nota fiscal", "Preço por m², faixa e insumos", "Aprovação de arte e fluxo de caixa"]],
  intermediario: ["Para ter controle completo da operação.", ["Tudo do Plus", "DRE e lucro líquido do pedido", "Catálogos XBZ, Asia Import e outros", "Controle de facção e retrabalhos"]],
  crescimento: ["Para equipes que vendem em vários canais.", ["Tudo do Intermediário", "Integração com Shopee", "Integração com Mercado Livre", "Chat interno da equipe"]],
  avancado: ["Para operações maiores, com mais volume."],
  master: ["Para empresas com várias frentes de venda."],
  enterprise: ["Para grandes produções."],
  enterprise2: ["Para o maior volume de operação."],
};

const limite = (nome, i) => compare[0][1].find(([n]) => n === nome)?.[1][i];

export const plans = planosErp.map((p, i) => ({
  ...p,
  priceNum: String(p.price),
  users: p.users === 1 ? "1 usuário" : `até ${p.users} usuários`,
  userCount: p.users,
  for: textosPlano[p.id][0],
  highlights: textosPlano[p.id][1] || [
    "Todos os recursos do Brinderoz",
    `${limite("Espaço para dados", i)} para dados`,
    `${limite("Espaço para arquivos", i)} para arquivos`,
  ],
}));

// [nome, o que faz, arquivo da logo em /assets/integracoes/, grupo]
export const integrations = [
  ["XBZ", "Catálogo de brindes com foto, preço e estoque", "xbz.jpg", "Fornecedores de brindes"],
  ["Asia Import", "Importação de produtos para orçamento", "asia-import.png", "Fornecedores de brindes"],
  ["Spot Gifts", "Catálogo Spot (Stricker) integrado", "spot.png", "Fornecedores de brindes"],
  ["SM Revenda", "Catálogo com foto, preço e estoque atualizados", "sm-revenda.jpg", "Fornecedores de brindes"],
  ["Brinde Leve", "Catálogo de neoprene com fotos e preços por quantidade", "brinde-leve.png", "Fornecedores de brindes"],
  ["Mercado Pago", "Pix, cartão e carteiras no checkout", "mercado-pago.png", "Pagamentos"],
  ["InfinitePay", "Checkout com parcelamento em até 12x", "infinitepay.png", "Pagamentos"],
  ["Asaas", "Cobranças, boletos e Pix", "asaas.png", "Pagamentos"],
  ["SumUp", "Maquininha no balcão", "sumup.png", "Pagamentos"],
  ["Pagar.me", "Pix, cartão e boleto na sua conta", "pagarme.png", "Pagamentos"],
  ["Melhor Envio", "Cotação e etiquetas de envio", "melhor-envio.png", "Fretes"],
  ["SuperFrete", "Etiquetas com desconto", "superfrete.png", "Fretes"],
  ["Frenet", "Gateway de frete unificado", "frenet.png", "Fretes"],
  ["NF-e", "Nota de produto para venda e envio", null, "Nota fiscal"],
  ["NFC-e", "Cupom fiscal do PDV de balcão", null, "Nota fiscal"],
  ["NFS-e", "Nota de serviço: arte, criação e personalização", null, "Nota fiscal"],
  ["DF-e", "Notas que os fornecedores emitem para o seu CNPJ", null, "Nota fiscal"],
  ["IBS e CBS", "Reforma tributária: campos preenchidos automaticamente em todas as notas", null, "Nota fiscal"],
  ["Shopee", "Pedidos, vendas, taxas e lucro em um só lugar", "shopee.png", "Marketplaces"],
  ["Mercado Livre", "Pedidos e vendas da sua loja no Mercado Livre", "mercado-livre.png", "Marketplaces"],
  ["BrinderozChat", "WhatsApp, agente de IA e CRM conectados ao ERP", "brinderozchat.png", "Atendimento"],
];

// Grupos de funcionalidades (página /funcionalidades/ e índice da home)
export const featureGroups = [
  {
    id: "vendas",
    name: "Vendas e orçamentos",
    intro: "Do primeiro contato no WhatsApp ao pedido fechado, com o preço calculado e a margem à vista.",
    items: [
      ["Orçamento inteligente", "Monte o orçamento com produtos, variações e quantidades; o sistema mostra custo, preço e margem antes de enviar."],
      ["Proposta comercial em PDF", "Gere a proposta com a sua marca e o QR Code do Pix, e envie pelo WhatsApp em um clique."],
      ["Pedidos", "Converta o orçamento aprovado em pedido sem redigitar, com prazo, forma de entrega e pagamento."],
      ["Acompanhamento do pedido", "O cliente recebe um link para ver em que etapa está a encomenda e o código de rastreio."],
      ["PDV de balcão", "Venda rápida na loja física com busca por foto, desconto e várias formas de pagamento."],
      ["CRM de orçamentos", "Acompanhe orçamentos enviados, em negociação e perdidos, e saiba quem precisa de retorno."],
      ["Caixa", "Abertura, sangria, suprimento e fechamento de caixa com histórico por operador."],
      ["Clientes", "Cadastro com histórico de pedidos, valores e preferências de cada cliente."],
      ["Link de pagamento", "Com a InfinitePay, envie um link para o cliente pagar pelo celular."],
      ["Links com o nome da sua empresa", "As páginas que o cliente abre usam um endereço como suaempresa.brinderozerp.com.br, com a sua marca."],
      ["Programa de fidelidade", "Recompense quem compra sempre com um benefício depois de um número de pedidos."],
      ["Recibos e cupom não fiscal", "Emita recibos de pagamento e imprima o cupom do pedido."],
      ["Relatório por vendedor", "Vendas, ticket médio e comissões de cada vendedor no período."],
      ["Relatórios do PDV", "Acompanhe as vendas feitas no balcão."],
      ["Lucro líquido do pedido", "Veja quanto sobra em cada pedido depois dos custos e taxas."],
      ["Faturamento por região", "Descubra em quais cidades e estados a sua empresa mais vende."],
      ["Venda sem produção", "Registre vendas de pronta entrega sem ocupar o quadro da produção."],
    ],
  },
  {
    id: "producao",
    name: "Produção e arte",
    intro: "A produção inteira em um quadro: cada pedido mostra o que é, para quando é e em que etapa está.",
    items: [
      ["Kanban de produção", "Colunas configuráveis para as suas etapas: arte, impressão, prensa, acabamento, expedição."],
      ["Aprovação de arte por produto", "Cada produto do pedido pode ter a própria arte e aprovação. O cliente aprova pelo celular e aceita os termos de responsabilidade."],
      ["Lista de nomes pelo cliente", "O cliente preenche por um link os nomes, tamanhos e números de cada peça, digitando ou enviando uma planilha."],
      ["Ordem de serviço por produto", "Folha de produção com itens, medidas, observações e grade de tamanhos por modelagem."],
      ["Retrabalhos", "Registre o motivo de cada erro de produção e veja o prejuízo no pedido e no financeiro."],
      ["Controle de facção", "Envie etapas para terceiros, acompanhe o que saiu, o que voltou e quanto pagar."],
      ["Várias opções de arte", "Envie mais de um modelo para o cliente escolher o preferido."],
      ["Etapas da produção no pedido", "Acompanhe e mude a etapa de produção sem sair do pedido."],
      ["Calendário e agenda de entregas", "Veja os prazos da semana e os eventos dos clientes em um calendário."],
      ["Briefing de arte", "Formulário público para o cliente enviar textos, fotos e referências antes da criação."],
      ["Arte avulsa", "Venda e acompanhe criação de arte como serviço, separada da produção."],
      ["Grades de camisas", "Tamanhos e quantidades por modelo, prontos para estamparia e uniformes."],
      ["Dashboard de produção", "Pedidos atrasados, urgentes e concluídos por etapa e por período."],
    ],
  },
  {
    id: "precificacao",
    name: "Precificação e margem",
    intro: "Preço calculado a partir do custo real, e não do preço do concorrente.",
    items: [
      ["Precificação por m² e metro linear", "Para lona, adesivo, vinil, tecido e qualquer material vendido por medida."],
      ["Preço por faixa, quantidade e pacote", "Defina preços diferentes conforme o volume da compra."],
      ["Composição do produto", "Informe os insumos de cada produto e tenha o custo calculado automaticamente."],
      ["Calculadora de sublimação", "Calcule o custo real de malha, papel e tinta na sublimação total."],
      ["Rateio de custos fixos", "Aluguel, energia e salários distribuídos no preço de cada produto."],
      ["Inteligência de produtos", "Ranking de rentabilidade: quais produtos dão lucro e quais só dão trabalho."],
      ["Configuração de custos", "Insumos, mão de obra, taxas de cartão e frete no cálculo do preço."],
      ["Calculadora rápida", "Simule preço e margem em segundos durante o atendimento."],
    ],
  },
  {
    id: "estoque",
    name: "Produtos, estoque e compras",
    intro: "Produto acabado e matéria-prima no mesmo lugar, com baixa automática quando o pedido é produzido.",
    items: [
      ["Produtos e variações", "Cores, tamanhos, acabamentos e kits com preço próprio por variação."],
      ["Estoque de insumos", "Papel, tinta sublimática, vinil, canecas brancas, camisetas lisas, com alerta de mínimo."],
      ["Estoque compartilhado", "Um único saldo usado por vários produtos, como a mesma camiseta lisa em estampas diferentes."],
      ["Estoque só onde precisa", "Escolha quais variações controlam estoque. Opções de personalização, como impressão com ou sem nome, ficam de fora."],
      ["Compras de insumos", "Pedidos de compra ao fornecedor e entrada no estoque com custo atualizado."],
      ["Catálogos de fornecedores", "XBZ, Asia Import, Spot, SM Revenda e Brinde Leve com foto, preço e estoque, direto no orçamento e no pedido."],
      ["Importação da nota de compra", "Importe o XML da nota do fornecedor para dar entrada nos insumos."],
      ["Cadastro em massa e importação", "Suba o catálogo inteiro por planilha ou migre de outro sistema."],
      ["Fornecedores", "Cadastro de fornecedores e histórico de compras."],
    ],
  },
  {
    id: "financeiro",
    name: "Financeiro",
    intro: "Quanto entrou, quanto falta receber e quanto sobrou de verdade no fim do mês.",
    items: [
      ["Contas a pagar e a receber", "Vencimentos, parcelas, anexos e baixas ligadas aos pedidos e às compras."],
      ["Fluxo de caixa", "Saldo diário e projeção dos próximos dias."],
      ["DRE gerencial", "Faturamento, CPV, despesas e lucro líquido calculados automaticamente."],
      ["Conciliação bancária", "Importe o extrato do banco e confira com os lançamentos do sistema."],
      ["Folha de pagamento", "Salários, vales e pagamentos da equipe no financeiro."],
      ["Metas, comissões e ponto de equilíbrio", "Quanto vender no mês para pagar as contas e quanto cada vendedor recebe."],
      ["Ponto de crescimento", "Defina a meta de faturamento do mês e acompanhe quanto falta para chegar lá."],
      ["Dashboard de vendas", "Faturamento, lucro, recebido, a receber, ticket médio e comparação entre períodos."],
    ],
  },
  {
    id: "loja",
    name: "Loja online e divulgação",
    intro: "O BrinderozSHOP é o catálogo online e a loja virtual do Brinderoz: usa os mesmos produtos, preços e estoque do ERP. Incluso a partir do plano Plus.",
    items: [
      ["Catálogo e loja em um link", "Seus produtos e preços em um link para mandar no WhatsApp e no Instagram, com carrinho, frete e pagamento."],
      ["Link Bio", "Página para a bio do Instagram no endereço suamarca.personalizar.me, com botões, produto em destaque, banners e QR Code. A partir do plano Plus."],
      ["Orçamento pela loja", "O cliente escolhe os produtos e as variações na loja e o orçamento chega no sistema."],
      ["Cupons e promoções", "Cupons de desconto, promoções, oferta relâmpago, lançamentos e destaques."],
      ["Pixel do Meta e Google", "Acompanhe as compras da loja nos seus anúncios do Meta e do Google."],
      ["Domínio próprio", "Use o endereço da sua marca na loja."],
      ["Pedido pelo WhatsApp", "O cliente monta o pedido na loja e finaliza pelo WhatsApp."],
      ["Banners e visual da loja", "Banners com arte própria para o celular, perguntas frequentes e fotos do Instagram."],
      ["Tabelas de preço dos catálogos", "Defina como os preços dos fornecedores aparecem na sua loja."],
      ["Modo férias", "Pause as compras da loja por um período. Ela volta a vender sozinha na data marcada."],
      ["Meus pedidos do cliente", "O cliente acompanha o status do pedido pela loja."],
      ["Análise de marketing", "Veja de quais canais vêm as suas vendas e acompanhe eventos e campanhas."],
    ],
  },
  {
    id: "logistica",
    name: "Fretes, pagamentos e nota fiscal",
    intro: "Cobrar, emitir e despachar sem sair do pedido.",
    items: [
      ["Nota fiscal eletrônica", "NF-e, NFC-e no PDV e NFS-e de serviço, já com IBS e CBS da reforma tributária. Inclusa a partir do plano Plus."],
      ["DF-e: notas recebidas de fornecedores", "O Brinderoz busca na SEFAZ as notas emitidas para o seu CNPJ, e você baixa o XML e o PDF de cada uma."],
      ["Envio para o contador", "Mande as notas fiscais automaticamente para o e-mail da sua contabilidade."],
      ["Frete inteligente", "Cotação com Melhor Envio, SuperFrete e Frenet, além de fretes próprios e transportadoras."],
      ["Pagamentos online", "Mercado Pago, InfinitePay, Asaas, SumUp e Pagar.me: Pix, cartão, boleto e parcelamento."],
      ["Shopee e Mercado Livre", "Traga os pedidos dos marketplaces para o Brinderoz. A partir do plano Crescimento."],
      ["Etiquetas de envio e identificação", "Imprima etiquetas com os dados do pedido e o endereço de entrega."],
      ["Devolução e DANFE simplificada", "Faça a devolução total ou parcial de uma nota e use a DANFE simplificada quando precisar."],
      ["Balcões de retirada", "Pontos de retirada com controle do que já foi entregue."],
    ],
  },
  {
    id: "equipe",
    name: "Equipe e aplicativo",
    intro: "Cada pessoa vê o que precisa, no computador ou no celular.",
    items: [
      ["Usuários e permissões", "Até 40 usuários, conforme o plano, com permissões por função: vendas, produção, financeiro."],
      ["BrinderozChat", "Conecte o ERP ao BrinderozChat para atender no WhatsApp com agente de IA e CRM."],
      ["Chat interno", "Conversas entre a equipe ligadas aos pedidos."],
      ["Cada vendedor com as suas vendas", "Limite o acesso para que cada vendedor veja apenas os próprios pedidos e vendas."],
      ["Senha para exclusões", "Proteja a exclusão de registros com um PIN definido por você."],
      ["Aplicativo iPhone e Android", "O ERP no bolso: pedidos, produção e vendas do dia pelo app oficial."],
      ["100% online", "Nada para instalar; acesse do navegador em qualquer computador."],
    ],
  },
];

// Recursos extras da home, sem repetir o que já tem seção própria: [grupo, título, descrição, ícone]
export const highlights = [
  ["vendas", "PDV para vender no balcão", "Busca por foto, desconto, várias formas de pagamento e fechamento de caixa.", "bag"],
  ["precificacao", "Calculadora de sublimação", "O custo de malha, papel e tinta na sublimação total, antes de passar o preço.", "percent"],
  ["financeiro", "Conciliação bancária", "Importe o extrato do banco e confira com os lançamentos do sistema.", "trend"],
  ["financeiro", "Metas e comissões", "Quanto falta para a meta do mês e quanto cada vendedor tem a receber.", "users"],
  ["producao", "Controle de facção", "O que saiu para terceiros, o que voltou e quanto você precisa pagar.", "shirt"],
  ["vendas", "Programa de fidelidade", "Um benefício para o cliente que volta a comprar com você.", "gift"],
  ["logistica", "Notas para o contador", "As notas fiscais seguem para o email da sua contabilidade.", "paper"],
  ["loja", "Modo férias na loja", "Pause as compras por um período e a loja volta sozinha na data marcada.", "calendar"],
];

/* Segmentos — cada um vira uma página /sistema-para-<slug>/ */
export const segments = [
  {
    slug: "sistema-para-personalizados",
    nav: "Personalizados",
    navNote: "Lojas e fábricas de produtos personalizados",
    title: "Sistema para Personalizados: ERP Completo | Brinderoz",
    description:
      "ERP para personalizados: orçamento com margem, aprovação de arte, produção em Kanban, estoque de insumos, PDV e financeiro. Teste grátis por 20 dias.",
    h1: "Sistema para personalizados que organiza do orçamento à entrega",
    lead:
      "Canecas, copos, camisetas, agendas, topos de bolo, kits. O Brinderoz junta pedido, arte, produção, estoque e dinheiro em um só sistema, feito para negócios de personalizados.",
    keywords: ["sistema para personalizados", "ERP para personalizados", "sistema para loja de personalizados", "gestão de personalizados", "programa para personalizados", "sistema de pedidos personalizados"],
    summaryQ: "O que é um sistema para personalizados?",
    summary: [
      "Um sistema para personalizados é um software de gestão (ERP) pensado para quem fabrica sob encomenda: cada pedido tem arte, aprovação do cliente, etapas de produção e insumos diferentes. Sistemas genéricos de loja controlam só produto e venda; o de personalizados controla também a arte, o prazo de cada etapa e a matéria-prima consumida.",
      "O Brinderoz é o ERP brasileiro feito para esse mercado. Ele calcula o preço a partir do custo real, envia o orçamento em PDF pelo WhatsApp, coleta a aprovação da arte por link, organiza a produção em Kanban e baixa os insumos do estoque automaticamente.",
    ],
    products: ["Canecas", "Copos e taças", "Camisetas", "Agendas e cadernos", "Topos de bolo", "Kits de festa", "Chaveiros", "Almofadas", "Squeezes e garrafas", "Caixas e embalagens", "Bonés", "Ecobags"],
    pairs: [
      ["Pedido perdido no WhatsApp", "Todo pedido vira um card com prazo", "O orçamento aprovado entra no Kanban com cliente, itens, data de entrega e forma de envio. Ninguém precisa rolar conversa para saber o que fazer hoje."],
      ["Preço no chute", "Preço calculado com custo e margem", "Insumo, mão de obra, taxa do cartão e custos fixos entram no cálculo. Você vê a margem antes de mandar o orçamento."],
      ["Arte aprovada só de boca", "Aprovação registrada com termos", "O cliente recebe um link, confere a arte no celular e aprova aceitando os termos de responsabilidade. Erro de nome deixa de ser prejuízo seu."],
      ["Insumo acaba no meio da produção", "Estoque de matéria-prima com alerta", "Cada produto consome seus insumos. Quando o pedido é produzido, o estoque baixa e o sistema avisa o que está acabando."],
    ],
    columns: ["Registrado", "Arte aprovada", "Em produção", "Pronto", "Entregue"],
    items: [["Caneca de porcelana 325ml", 12], ["Copo long drink personalizado", 50], ["Camiseta dry fit", 20], ["Topo de bolo em papel", 2], ["Kit festa caixa milk", 30], ["Almofada 40x40", 4], ["Squeeze alumínio 500ml", 25], ["Agenda 2027 capa dura", 10]],
    quote: { client: "Buffet Estrela", items: [["Copo long drink 350ml", 100, 2.9], ["Caixa milk personalizada", 100, 1.35], ["Tag com fita", 100, 0.42]] },
    stock: [["Copo long drink transparente", "unidades", 340, 72], ["Papel fotográfico A4 180g", "folhas", 120, 34], ["Tinta sublimática ciano", "ml", 90, 12], ["Caneca branca 325ml", "unidades", 48, 52]],
    art: "Buffet Estrela · copo 350ml",
    faqs: [
      ["Qual o melhor sistema para loja de personalizados?", "O melhor sistema é o que entende que cada pedido tem arte, aprovação e etapas de produção. O Brinderoz foi criado para esse mercado: orçamento com margem, aprovação de arte por link, Kanban de produção, estoque de insumos, PDV, financeiro e loja online, com aplicativo para iPhone e Android."],
      ["O Brinderoz serve para quem trabalha em casa e sozinho?", "Sim. O plano Básico custa R$ 49 por mês, tem 1 usuário e cobre pedidos, orçamentos em PDF pelo WhatsApp, painel de produção, PDV e caixa. Dá para começar em um dia."],
      ["Consigo controlar a matéria-prima, como canecas brancas e papel?", "Sim. A partir do plano Plus você cadastra os insumos, define quanto cada produto consome e o estoque baixa sozinho quando o pedido é produzido, com alerta de estoque mínimo."],
      ["Dá para vender pela internet com o mesmo sistema?", "Sim. Com o BrinderozSHOP, incluso a partir do plano Plus, você tem catálogo online e loja virtual usando os mesmos produtos e o mesmo estoque do ERP."],
    ],
  },
  {
    slug: "sistema-para-papelaria",
    nav: "Papelaria personalizada",
    navNote: "Agendas, festas, convites e lembrancinhas",
    title: "Sistema para Papelaria Personalizada | Brinderoz",
    description:
      "Sistema para papelaria personalizada: orçamento de kit festa, aprovação de arte, agenda por evento, estoque de papel e produção. Teste grátis por 20 dias.",
    h1: "Sistema para papelaria personalizada com prazo de festa sob controle",
    lead:
      "Kit festa, convites, topos de bolo, agendas e planners. Organize as datas de cada evento, a aprovação das artes e o papel que você tem na prateleira.",
    keywords: ["sistema para papelaria", "sistema para papelaria personalizada", "programa para papelaria personalizada", "gestão de papelaria", "sistema papelaria", "controle de pedidos papelaria"],
    summaryQ: "O que faz um sistema para papelaria personalizada?",
    summary: [
      "Um sistema para papelaria personalizada controla pedidos que têm data de evento, arte exclusiva e muitos itens pequenos por kit. Ele precisa mostrar o que entregar nesta semana, qual arte ainda não foi aprovada e quanto papel e acetato restam.",
      "No Brinderoz, cada festa vira um pedido com data na agenda de entregas, briefing de arte enviado pelo próprio cliente, aprovação por link e produção em Kanban. O custo de cada kit é calculado com papel, impressão, corte e acabamento.",
    ],
    products: ["Kit festa", "Convites", "Topos de bolo", "Caixas milk e cone", "Tags e adesivos", "Agendas e planners", "Cadernos personalizados", "Lembrancinhas de maternidade", "Cardápios", "Etiquetas escolares", "Rótulos", "Lápis personalizados"],
    pairs: [
      ["Três festas no mesmo sábado", "Agenda de entregas por data de evento", "Os pedidos aparecem no calendário pela data da festa, e o Kanban mostra o que ainda está na arte, na impressão ou no corte."],
      ["Cliente manda tema em vinte áudios", "Briefing de arte por formulário", "Envie um link de briefing: o cliente preenche nome, idade, tema, cores e fotos. A designer recebe tudo organizado no pedido."],
      ["Kit vendido sem lucro", "Custo do kit item por item", "Papel, impressão, acetato, fita e horas de corte entram no preço. Você sabe a margem de cada kit antes de fechar."],
      ["Papel acaba na véspera", "Estoque de papel e acabamentos", "Papel fotográfico, perolado, adesivo e acetato com estoque mínimo e baixa automática na produção."],
    ],
    columns: ["Briefing", "Arte aprovada", "Impressão", "Corte e montagem", "Entregue"],
    items: [["Kit festa safari 20 pessoas", 1], ["Convite digital + impresso", 40], ["Topo de bolo 3D", 1], ["Caixa milk tema fundo do mar", 30], ["Tag de agradecimento", 60], ["Agenda escolar 2027", 15], ["Planner semanal", 8], ["Adesivo redondo 4cm", 120]],
    quote: { client: "Ateliê Girassol", items: [["Caixa milk personalizada", 30, 1.6], ["Tag de agradecimento", 60, 0.28], ["Topo de bolo 3D", 1, 9.5]] },
    stock: [["Papel fotográfico A4 230g", "folhas", 260, 64], ["Papel perolado A4", "folhas", 40, 16], ["Acetato A4", "folhas", 35, 28], ["Fita de cetim 7mm", "metros", 180, 80]],
    art: "Kit festa safari · Theo 2 anos",
    faqs: [
      ["Qual sistema usar para papelaria personalizada?", "Um sistema que organize pedidos por data de evento, receba briefing e aprovação de arte e calcule o custo de cada kit. O Brinderoz faz isso e ainda controla o estoque de papel, o caixa e o financeiro, com app para celular."],
      ["Consigo mandar o orçamento do kit festa pelo WhatsApp?", "Sim. O orçamento sai em PDF com a sua marca e é enviado pelo WhatsApp em um clique. Quando o cliente aprova, ele vira pedido sem redigitar."],
      ["O sistema ajuda com a aprovação da arte do convite?", "Sim. A partir do plano Plus o cliente recebe um link para ver a arte, aprovar e aceitar os termos de responsabilidade. A aprovação fica registrada no pedido, com data e hora."],
      ["Tem controle de agenda das festas?", "Sim. A agenda de entregas mostra os pedidos por data de entrega e de evento, e o Kanban mostra em que etapa cada um está."],
    ],
  },
  {
    slug: "sistema-para-grafica",
    nav: "Gráfica rápida",
    navNote: "Comunicação visual, impressos e plotagem",
    title: "Sistema para Gráfica Rápida com Orçamento por m² | Brinderoz",
    description:
      "Sistema para gráfica rápida e comunicação visual: orçamento por m², ordens de serviço em Kanban, aprovação de arte, estoque de lona e vinil, PDV e NF-e.",
    h1: "Sistema para gráfica rápida com orçamento por metro quadrado",
    lead:
      "Banner, adesivo, cartão de visita, panfleto, fachada. Calcule por m² ou metro linear com custo real, acompanhe cada ordem de serviço e saiba quanto de lona e vinil ainda tem.",
    keywords: ["sistema para gráfica", "sistema para gráfica rápida", "sistema para comunicação visual", "software para gráfica", "programa para gráfica", "orçamento por m²", "ERP para gráfica"],
    summaryQ: "O que é um sistema para gráfica rápida?",
    summary: [
      "Um sistema para gráfica rápida é um ERP que calcula orçamentos por medida (m², metro linear, milheiro), controla ordens de serviço por etapa (arte, impressão, acabamento e instalação) e acompanha o estoque de mídias como lona, adesivo vinil e papel couché.",
      "O Brinderoz faz a precificação por m² e metro linear com rateio de custos fixos, mostra a margem no orçamento, coleta a aprovação da arte por link e coloca cada serviço no Kanban de produção, do balcão até a entrega.",
    ],
    products: ["Banners e faixas", "Adesivo vinil", "Lona e fachada", "Cartão de visita", "Panfletos e flyers", "Placas em PVC e ACM", "Plotagem", "Envelopamento", "Etiquetas e rótulos", "Wind banner", "Imã de geladeira", "Blocos e talões"],
    pairs: [
      ["Orçamento de banner feito na calculadora", "Precificação por m² e metro linear", "Informe largura e altura: o sistema aplica o custo da mídia, da tinta, do acabamento e dos custos fixos, e mostra o preço com a margem que você definiu."],
      ["Ordem de serviço em papel na parede", "Kanban de produção por etapa", "Arte, impressão, acabamento e instalação em colunas. A equipe move o card e o balcão sabe na hora o que está pronto."],
      ["Erro de arte vira reimpressão", "Aprovação registrada antes de imprimir", "Nada vai para a impressora sem o cliente aprovar a arte pelo link e aceitar os termos de responsabilidade."],
      ["Rolo de lona acaba sem aviso", "Estoque de mídias em metro", "Lona, vinil e papel controlados por metro ou folha, com baixa a cada serviço e alerta de mínimo."],
    ],
    columns: ["Recebido", "Arte", "Impressão", "Acabamento", "Entregue"],
    items: [["Banner lona 440g 90x120", 2], ["Adesivo vinil recortado", 1], ["Cartão de visita 4x4 couché", 1000], ["Panfleto A5 frente e verso", 2500], ["Placa PVC 3mm 60x40", 6], ["Fachada em lona 4x1m", 1], ["Rótulo BOPP redondo", 500], ["Wind banner 2,5m", 2]],
    quote: { client: "Construtora Base", items: [["Banner lona 440g (m²)", 8, 22], ["Ilhós e bastão", 4, 6.5], ["Adesivo vinil (m²)", 3, 31]] },
    stock: [["Lona frontlight 440g", "metros", 64, 40], ["Adesivo vinil branco", "metros", 22, 14], ["Papel couché 300g", "folhas", 800, 70], ["Tinta solvente preto", "litros", 1.2, 18]],
    art: "Construtora Base · banner 2x4m",
    faqs: [
      ["Qual o melhor sistema para gráfica rápida?", "Para gráfica rápida, o sistema precisa calcular por m² e metro linear, controlar ordens de serviço por etapa e o estoque de mídias. O Brinderoz faz tudo isso, além de PDV de balcão, aprovação de arte por link, financeiro com DRE e emissão de NF-e."],
      ["O Brinderoz calcula orçamento por metro quadrado?", "Sim. A partir do plano Plus a precificação avançada calcula por m², metro linear e rateio de custos fixos, mostrando a margem no orçamento antes de enviar ao cliente."],
      ["Serve para comunicação visual?", "Sim. Fachadas, placas, adesivos, envelopamento e plotagem usam a mesma precificação por medida e o Kanban permite criar etapas como instalação."],
      ["Emite nota fiscal?", "Sim. A emissão de nota fiscal está inclusa a partir do plano Plus."],
    ],
  },
  {
    slug: "sistema-para-sublimacao",
    nav: "Sublimação",
    navNote: "Canecas, camisetas e produtos sublimados",
    title: "Sistema para Sublimação e Controle de Insumos | Brinderoz",
    description:
      "Sistema para sublimação: custo real por peça, estoque de canecas e camisetas brancas, fila de prensa em Kanban, aprovação de arte, PDV e loja online.",
    h1: "Sistema para sublimação que conhece o custo de cada caneca",
    lead:
      "Papel, tinta, peça branca, energia da prensa. O Brinderoz calcula o custo real de cada produto sublimado, baixa os insumos e mostra a fila da prensa do dia.",
    keywords: ["sistema para sublimação", "controle de estoque sublimação", "programa para sublimação", "gestão de sublimação", "sistema para canecas personalizadas", "custo caneca sublimada"],
    summaryQ: "Para que serve um sistema para sublimação?",
    summary: [
      "Um sistema para sublimação controla o custo e o estoque dos insumos que cada peça consome, como papel sublimático, tinta e peça branca, e organiza a fila de impressão e prensa.",
      "No Brinderoz, a ficha de cada produto define o consumo de insumos; quando o pedido é produzido, o estoque baixa sozinho. O preço é calculado sobre esse custo, e a produção aparece no Kanban por etapa.",
    ],
    products: ["Canecas de porcelana", "Canecas mágicas", "Camisetas de poliéster", "Azulejos", "Squeezes", "Almofadas", "Mouse pads", "Quebra-cabeças", "Chinelos", "Bonés", "Garrafas térmicas", "Ecobags"],
    pairs: [
      ["Não sabe quanto custa uma caneca", "Ficha técnica com consumo de insumos", "Caneca branca, folha de papel, tinta e tempo de prensa: o custo é somado e o preço sai com a margem definida."],
      ["Caneca branca acaba no pedido grande", "Estoque de peças brancas com alerta", "O estoque baixa a cada produção e avisa antes de faltar. Compras de insumos entram com o custo atualizado."],
      ["Fila da prensa desorganizada", "Kanban com etapas de impressão e prensa", "Separe impressão, prensa e embalagem; a equipe vê o que é urgente pelo prazo de cada card."],
      ["Vende no balcão, no Instagram e no site", "Pedidos de todos os canais no mesmo lugar", "PDV, pedidos do balcão e a loja BrinderozSHOP alimentam a mesma produção e o mesmo estoque."],
    ],
    columns: ["Registrado", "Arte aprovada", "Impressão", "Prensa", "Entregue"],
    items: [["Caneca porcelana 325ml", 24], ["Caneca mágica preta", 6], ["Camiseta poliéster branca", 30], ["Azulejo 15x15", 4], ["Squeeze alumínio 600ml", 15], ["Almofada cetim 30x30", 8], ["Mouse pad retangular", 10], ["Quebra-cabeça A4", 3]],
    quote: { client: "Academia Pulso", items: [["Camiseta poliéster sublimada", 40, 14.2], ["Squeeze alumínio 600ml", 40, 9.8], ["Arte e ajuste de logo", 1, 0]] },
    stock: [["Caneca branca 325ml AAA", "unidades", 96, 48], ["Papel sublimático A4 100g", "folhas", 300, 60], ["Tinta sublimática magenta", "ml", 80, 11], ["Camiseta poliéster M", "unidades", 25, 31]],
    art: "Academia Pulso · camiseta",
    faqs: [
      ["Como controlar o estoque de sublimação?", "Cadastre cada insumo (papel, tinta, peças brancas) e defina quanto cada produto consome. No Brinderoz o estoque baixa automaticamente quando o pedido é produzido e o sistema avisa quando um insumo chega ao mínimo."],
      ["O sistema calcula o custo da sublimação total?", "Sim. A calculadora de sublimação do Brinderoz calcula o custo real de malha, papel e tinta. Ela está disponível a partir do plano Plus."],
      ["O Brinderoz calcula o custo de uma caneca sublimada?", "Sim. O custo soma peça branca, papel, tinta, mão de obra, taxas e rateio dos custos fixos. O preço de venda é calculado com a margem que você escolher."],
      ["Funciona para quem tem uma prensa só e trabalha em casa?", "Sim. O plano Básico atende 1 usuário por R$ 49 por mês, com pedidos, orçamentos, painel de produção, PDV e caixa."],
      ["Consigo vender pela internet?", "Sim. Com o BrinderozSHOP, incluso a partir do plano Plus, você tem catálogo online e loja virtual ligados ao mesmo estoque do ERP."],
    ],
  },
  {
    slug: "sistema-para-brindes",
    nav: "Brindes corporativos",
    navNote: "Brindes promocionais para empresas",
    title: "Sistema para Brindes Corporativos com XBZ | Brinderoz",
    description:
      "ERP para brindes corporativos: catálogos XBZ, Asia Import, Spot, SM Revenda e Brinde Leve integrados, proposta comercial em PDF, margem por item, produção e financeiro.",
    h1: "Sistema para brindes corporativos com os catálogos dos fornecedores dentro",
    lead:
      "Importe produtos da XBZ, Asia Import, Spot Gifts, SM Revenda e Brinde Leve, monte a proposta com margem, acompanhe a gravação e fature, sem copiar e colar de site de fornecedor.",
    keywords: ["sistema para brindes", "sistema para empresa de brindes", "ERP brindes corporativos", "sistema brindes promocionais", "integração XBZ", "integração Asia Import", "catálogo Spot Gifts"],
    summaryQ: "O que é um sistema para empresa de brindes corporativos?",
    summary: [
      "Um sistema para brindes corporativos centraliza o catálogo dos fornecedores, as propostas comerciais para empresas, a gravação ou personalização de cada item e o faturamento. A margem depende do custo do fornecedor, da gravação e do frete.",
      "O Brinderoz integra os catálogos XBZ, Asia Import, Spot Gifts, SM Revenda e Brinde Leve, gera proposta comercial em PDF com a sua marca, mostra a margem por item e acompanha o pedido no Kanban até a entrega ao cliente corporativo.",
    ],
    products: ["Canetas", "Garrafas e squeezes", "Cadernetas", "Mochilas", "Power banks", "Kits executivos", "Ecobags", "Copos térmicos", "Chaveiros", "Pen drives", "Guarda-chuvas", "Kits de boas-vindas"],
    pairs: [
      ["Copiar produto do site do fornecedor", "Catálogos de fornecedores integrados", "Busque produtos da XBZ, Asia Import, Spot, SM Revenda e Brinde Leve e leve foto, descrição e preço direto para a proposta."],
      ["Proposta feita em editor de texto", "Proposta comercial em PDF com sua marca", "Monte a proposta com imagens, quantidades e prazos e envie pelo WhatsApp ou e-mail."],
      ["Margem some no frete e na gravação", "Margem por item com todos os custos", "Custo do fornecedor, gravação, frete e impostos entram no cálculo antes de enviar o preço."],
      ["Pedido corporativo com várias etapas", "Kanban com compra, gravação e expedição", "Acompanhe cada pedido desde a compra no fornecedor até a entrega, com prazos e responsáveis."],
    ],
    columns: ["Proposta aceita", "Compra no fornecedor", "Gravação", "Expedição", "Entregue"],
    items: [["Caneta metal gravação laser", 500], ["Garrafa térmica inox 500ml", 150], ["Caderneta capa couro sintético", 200], ["Mochila executiva notebook", 40], ["Kit boas-vindas 4 itens", 80], ["Power bank 5.000mAh", 60], ["Ecobag algodão cru", 300], ["Copo térmico 473ml", 120]],
    quote: { client: "Construtora Base", items: [["Garrafa térmica inox 500ml", 150, 21.4], ["Gravação laser 1 cor", 150, 2.1], ["Caixa individual kraft", 150, 3.2]] },
    stock: [["Caneta metal (estoque próprio)", "unidades", 420, 70], ["Ecobag algodão cru", "unidades", 60, 22], ["Caixa kraft individual", "unidades", 180, 45], ["Fita de cetim azul", "metros", 30, 15]],
    art: "Construtora Base · gravação",
    faqs: [
      ["Existe sistema integrado com XBZ e Asia Import?", "Sim. O Brinderoz tem integração com os catálogos da XBZ, Asia Import, Spot Gifts, SM Revenda e Brinde Leve a partir do plano Intermediário: você importa produtos com foto, descrição e preço do fornecedor."],
      ["Consigo fazer proposta comercial para empresas?", "Sim. A proposta comercial sai em PDF com a sua marca, imagens dos produtos, quantidades e condições, e pode ser enviada pelo WhatsApp ou e-mail."],
      ["Como saber a margem de um pedido de brindes?", "O orçamento inteligente mostra custo, preço e margem de cada item, incluindo gravação, frete, taxas e rateio de custos fixos."],
      ["Quantos usuários posso ter?", "De 1 a 40 usuários, conforme o plano, com permissões por função para vendedores, compras, produção e financeiro."],
    ],
  },
  {
    slug: "sistema-para-estamparia",
    nav: "Estamparia e confecção",
    navNote: "Camisetas, uniformes e facção",
    title: "Sistema para Estamparia e Controle de Facção | Brinderoz",
    description:
      "Sistema para estamparia, silk, DTF e uniformes: grade de tamanhos no pedido, controle de facção, produção em Kanban e estoque de peças lisas.",
    h1: "Sistema para estamparia com grade de tamanhos e controle de facção",
    lead:
      "Silk, DTF, sublimação total ou bordado. Monte a grade de cada pedido, envie etapas para a facção e saiba quantas camisetas lisas restam por tamanho.",
    keywords: ["sistema para estamparia", "sistema para confecção", "controle de facção", "sistema para uniformes", "sistema para DTF", "sistema para silk", "grade de camisetas"],
    summaryQ: "O que um sistema para estamparia precisa ter?",
    summary: [
      "Um sistema para estamparia precisa registrar a grade de cada pedido (modelos, cores e tamanhos), controlar a produção por etapa (corte, estampa, costura, acabamento) e acompanhar o que foi para terceiros, a chamada facção.",
      "O Brinderoz tem grades de camisas por pedido, controle de facção com envio, retorno e valor a pagar, Kanban de produção e estoque de peças lisas por tamanho, além de orçamento, financeiro e PDV.",
    ],
    products: ["Camisetas", "Uniformes escolares", "Uniformes empresariais", "Abadás", "Moletons", "Bonés", "Camisas polo", "Aventais", "Jalecos", "Bodies infantis", "Regatas", "Shorts esportivos"],
    pairs: [
      ["Grade anotada no caderno", "Grade de tamanhos dentro do pedido", "PP ao XGG, baby look e infantil, por modelo e cor. A produção recebe a grade pronta, sem conferir conversa."],
      ["Não sabe o que está na facção", "Controle de facção", "Registre o que saiu para costura ou estampa, quanto voltou e quanto pagar a cada terceirizado."],
      ["Camiseta lisa falta no tamanho G", "Estoque de peças por tamanho", "Peças lisas com estoque por variação e alerta de mínimo antes de fechar o pedido."],
      ["Uniforme da escola atrasa", "Prazos por etapa no Kanban", "Corte, estampa, costura e embalagem com prazo; cards urgentes ficam em destaque."],
    ],
    columns: ["Pedido", "Arte e fotolito", "Estampa", "Facção / costura", "Entregue"],
    items: [["Camiseta algodão 30.1, grade", 60], ["Uniforme escolar polo", 120], ["Abadá evento", 200], ["Moletom canguru", 25], ["Camisa polo bordada", 40], ["Avental sarja", 15], ["Body infantil", 30], ["Regata dry fit", 50]],
    quote: { client: "Escola Arco-Íris", items: [["Camiseta polo piquet", 120, 18.5], ["Bordado do brasão", 120, 4.2], ["Estampa DTF costas", 120, 3.6]] },
    stock: [["Camiseta lisa branca, M", "unidades", 38, 30], ["Camiseta lisa branca, G", "unidades", 9, 9], ["Filme DTF 60cm", "metros", 45, 38], ["Tinta plastisol branca", "kg", 2.5, 50]],
    art: "Escola Arco-Íris · polo",
    faqs: [
      ["Tem sistema para controle de facção?", "Sim. O controle de facção do Brinderoz registra o envio de peças para terceiros, o retorno e o valor a pagar a cada facção, ligado ao pedido de origem."],
      ["Como receber a lista de nomes e números dos uniformes?", "Você envia um link e o próprio cliente preenche nomes, tamanhos e números, digitando ou enviando uma planilha. A lista fica no pedido e na ordem de serviço."],
      ["Consigo registrar a grade de tamanhos do pedido?", "Sim. A grade de camisas permite informar modelo, cor e quantidade por tamanho dentro do pedido, e ela segue para a produção."],
      ["Serve para DTF, silk e sublimação?", "Sim. As etapas do Kanban são configuráveis e o estoque controla filme DTF, tintas, papel e peças lisas."],
      ["Controla estoque de camiseta por tamanho?", "Sim. Produtos com variação de cor e tamanho têm estoque separado por variação."],
    ],
  },
  {
    "slug": "sistema-para-gravacao-a-laser",
    "nav": "Gravação a laser",
    "navNote": "Copos térmicos, MDF, acrílico, placas e brindes gravados",
    "title": "Sistema para Gravação a Laser e Corte em MDF | Brinderoz",
    "description": "Sistema para gravação e corte a laser: orçamento com margem, lista de nomes por link, aprovação de arte, Kanban de produção e estoque de MDF e acrílico.",
    "h1": "Sistema para gravação a laser, do orçamento à peça gravada",
    "lead": "Copos térmicos, MDF, acrílico, placas e troféus. O Brinderoz recebe os nomes do cliente por link, registra a aprovação da arte e mostra a fila da máquina por prazo.",
    "keywords": [
      "sistema para gravação a laser",
      "sistema para corte a laser",
      "programa para gravação a laser",
      "ERP para laser",
      "controle de produção laser",
      "orçamento gravação a laser"
    ],
    "summaryQ": "Para que serve um sistema para gravação a laser?",
    "summary": [
      "Um sistema para gravação a laser organiza os pedidos, os nomes que vão em cada peça, a aprovação da arte, a fila da máquina e o estoque de materiais como MDF, acrílico, couro e copos térmicos.",
      "No Brinderoz, o cliente preenche a lista de nomes por um link, confere a arte no celular e registra a aprovação antes da gravação. O preço é calculado com insumo, mão de obra, taxas e custos fixos."
    ],
    "products": [
      "Copos térmicos",
      "Garrafas",
      "Tábuas de corte",
      "Chaveiros",
      "Placas de homenagem",
      "Troféus",
      "Canetas",
      "Caixas em MDF",
      "Letreiros em acrílico",
      "Cadernos em couro sintético",
      "Topos de bolo",
      "Kits churrasco"
    ],
    "pairs": [
      [
        "Nome gravado errado não tem volta",
        "Lista de nomes confirmada pelo cliente",
        "O cliente digita ou envia uma planilha com os nomes, confere cada um e confirma. A lista fica no pedido, na ordem das peças."
      ],
      [
        "Preço da gravação no chute",
        "Custo e margem de cada peça",
        "Material, mão de obra, taxas e custos fixos entram no cálculo. Você define preços diferentes conforme a quantidade."
      ],
      [
        "Fila da máquina sem ordem",
        "Kanban com corte, gravação e acabamento",
        "Cada pedido aparece com prazo e quantidade. A equipe vê o que entra na máquina primeiro."
      ],
      [
        "Chapa acaba no meio do pedido",
        "Estoque de chapas e peças lisas",
        "MDF, acrílico e copos baixam conforme a produção, com aviso de estoque mínimo."
      ]
    ],
    "columns": [
      "Registrado",
      "Arte aprovada",
      "Gravação",
      "Acabamento",
      "Entregue"
    ],
    "items": [
      [
        "Copo térmico 473ml",
        40
      ],
      [
        "Tábua de corte bambu",
        12
      ],
      [
        "Chaveiro em MDF",
        100
      ],
      [
        "Placa de homenagem",
        3
      ],
      [
        "Caneta metálica",
        200
      ],
      [
        "Caixa MDF 20x20",
        15
      ],
      [
        "Troféu em acrílico",
        6
      ],
      [
        "Caderno couro sintético",
        30
      ]
    ],
    "quote": {
      "client": "Construtora Base",
      "items": [
        [
          "Copo térmico 473ml gravado",
          60,
          24.5
        ],
        [
          "Caneta metálica gravada",
          200,
          2.1
        ],
        [
          "Vetorização do logo",
          1,
          0
        ]
      ]
    },
    "stock": [
      [
        "Chapa MDF 3mm",
        "chapas",
        24,
        55
      ],
      [
        "Acrílico cristal 3mm",
        "chapas",
        3,
        14
      ],
      [
        "Copo térmico preto 473ml",
        "unidades",
        72,
        60
      ],
      [
        "Caneta metálica azul",
        "unidades",
        310,
        72
      ]
    ],
    "art": "Construtora Base · copo térmico",
    "faqs": [
      [
        "O Brinderoz funciona para quem trabalha só com gravação a laser?",
        "Sim. As etapas da produção são configuráveis, então você cria colunas como corte, gravação e acabamento e cadastra seus materiais como insumos."
      ],
      [
        "Como recebo a lista de nomes para gravar?",
        "Você envia um link do pedido. O cliente digita os nomes ou importa uma planilha Excel ou CSV, confere e confirma. O sistema avisa quando há nomes repetidos."
      ],
      [
        "O sistema calcula o preço da gravação a laser?",
        "Sim. O custo soma material, mão de obra, taxas e o rateio dos custos fixos, como energia e aluguel. O preço sai com a margem que você escolher."
      ],
      [
        "O Brinderoz controla a máquina de laser?",
        "Não. O Brinderoz cuida do pedido, da arte, da produção, do estoque e do financeiro. O arquivo continua sendo enviado para a máquina pelo programa que você já usa."
      ],
      [
        "Consigo emitir nota fiscal da gravação?",
        "Sim. A partir do plano Plus você emite NF-e, NFC-e e NFS-e direto do pedido."
      ]
    ]
  },
  {
    "slug": "sistema-para-impressao-3d",
    "nav": "Impressão 3D",
    "navNote": "Chaveiros, miniaturas, luminárias e peças sob encomenda",
    "title": "Sistema para Impressão 3D: Pedidos e Custos | Brinderoz",
    "description": "Sistema para impressão 3D: custo por peça com filamento e mão de obra, fila de produção em Kanban, estoque por cor, loja virtual e vendas da Shopee.",
    "h1": "Sistema para impressão 3D com custo e fila sob controle",
    "lead": "Filamento, resina, acabamento e prazo. O Brinderoz calcula o custo de cada peça, baixa o material do estoque e mostra o que precisa ser impresso hoje.",
    "keywords": [
      "sistema para impressão 3D",
      "sistema para loja de impressão 3D",
      "controle de pedidos impressão 3D",
      "custo impressão 3D",
      "estoque de filamento",
      "ERP para impressão 3D"
    ],
    "summaryQ": "Para que serve um sistema para impressão 3D?",
    "summary": [
      "Um sistema para impressão 3D reúne os pedidos, calcula o custo das peças, controla o estoque de filamento e resina e organiza a fila de impressão e acabamento por prazo.",
      "No Brinderoz, cada produto tem uma composição com o material que consome. O estoque baixa conforme a produção e os pedidos do balcão, da loja virtual, da Shopee e do Mercado Livre seguem para o mesmo Kanban."
    ],
    "products": [
      "Chaveiros",
      "Miniaturas",
      "Luminárias",
      "Vasos",
      "Suportes para celular",
      "Letras e placas",
      "Porta-canetas",
      "Topos de bolo",
      "Lembrancinhas",
      "Organizadores",
      "Troféus",
      "Peças sob encomenda"
    ],
    "pairs": [
      [
        "Não sabe quanto custa cada peça",
        "Composição com filamento e mão de obra",
        "Informe o material que a peça consome. O custo soma mão de obra, taxas e custos fixos, e o preço sai com a margem definida."
      ],
      [
        "Pedido grande sem prazo claro",
        "Fila de impressão no Kanban",
        "Separe impressão, acabamento e embalagem. Cada pedido mostra a quantidade e a data de entrega."
      ],
      [
        "A cor do filamento acaba na hora errada",
        "Estoque de material por cor",
        "Cadastre PLA, PETG e resina por cor, acompanhe o saldo e receba o aviso de estoque mínimo."
      ],
      [
        "Vendas espalhadas em vários canais",
        "Todos os pedidos na mesma produção",
        "Loja virtual, balcão, WhatsApp, Shopee e Mercado Livre reunidos em um só painel."
      ]
    ],
    "columns": [
      "Registrado",
      "Modelo aprovado",
      "Impressão",
      "Acabamento",
      "Entregue"
    ],
    "items": [
      [
        "Chaveiro 3D com nome",
        80
      ],
      [
        "Miniatura personalizada",
        2
      ],
      [
        "Luminária lua",
        5
      ],
      [
        "Vaso geométrico",
        12
      ],
      [
        "Suporte de celular",
        25
      ],
      [
        "Placa com nome",
        10
      ],
      [
        "Topo de bolo 3D",
        3
      ],
      [
        "Porta-canetas",
        18
      ]
    ],
    "quote": {
      "client": "Escola Arco-Íris",
      "items": [
        [
          "Chaveiro 3D com nome",
          120,
          2.4
        ],
        [
          "Placa de porta com nome",
          12,
          9.8
        ],
        [
          "Modelagem da peça",
          1,
          0
        ]
      ]
    },
    "stock": [
      [
        "Filamento PLA branco",
        "gramas",
        3200,
        64
      ],
      [
        "Filamento PLA azul",
        "gramas",
        350,
        12
      ],
      [
        "Filamento PETG preto",
        "gramas",
        1800,
        45
      ],
      [
        "Argola para chaveiro",
        "unidades",
        420,
        70
      ]
    ],
    "art": "Escola Arco-Íris · chaveiro 3D",
    "faqs": [
      [
        "Como calcular o custo de uma peça em impressão 3D?",
        "Some o material consumido, a mão de obra de preparo e acabamento, as taxas e uma parte dos custos fixos, como energia e aluguel. No Brinderoz, você cadastra essa composição no produto e o custo é calculado."
      ],
      [
        "O sistema controla o estoque de filamento?",
        "Sim. Cadastre cada filamento ou resina como insumo, por tipo e cor, e informe quanto cada produto consome. O estoque baixa conforme a produção."
      ],
      [
        "O Brinderoz se conecta à impressora 3D ou ao fatiador?",
        "Não. O Brinderoz organiza pedido, custo, produção, estoque e financeiro. O fatiamento e a impressão continuam no programa que você já usa."
      ],
      [
        "Consigo vender peças 3D pela internet?",
        "Sim. A loja virtual BrinderozSHOP está inclusa a partir do plano Plus, e as integrações com Shopee e Mercado Livre a partir do Crescimento."
      ],
      [
        "O cliente pode aprovar o modelo antes da impressão?",
        "Sim. Você envia as imagens por link, o cliente escolhe o modelo, confirma ou pede ajuste, e a resposta fica registrada no pedido."
      ]
    ]
  },
];

// Perguntas gerais (home e llms.txt)
export const faqs = [
  ["O que é o Brinderoz?", "O Brinderoz é um ERP online brasileiro para empresas de personalizados: gráficas rápidas, papelarias personalizadas, sublimação, estamparia, gravação a laser, impressão 3D e brindes corporativos. Ele reúne orçamento com margem, aprovação de arte, produção em Kanban, estoque de insumos, PDV, financeiro e loja online BrinderozSHOP."],
  ["O teste é grátis de verdade?", "Sim. São 20 dias grátis, sem cadastrar cartão e sem agendar demonstração. Você cria a conta e já começa a cadastrar produtos, orçamentos e pedidos."],
  ["Preciso falar com um vendedor para testar?", "Não. O cadastro é feito por você, na hora. Se quiser ajuda para começar, o suporte atende pelo WhatsApp."],
  ["O que acontece quando os 20 dias terminam?", "Você escolhe um plano para continuar usando e segue na mesma conta, com o que já cadastrou. Nada é cobrado automaticamente, porque o teste não pede cartão."],
  ["Tem contrato de fidelidade?", "Não. Os planos são mensais, sem contrato de fidelidade e sem multa. Você pode cancelar quando quiser."],
  ["O Brinderoz serve para o meu tipo de negócio?", "Se você produz sob encomenda, sim. As etapas da produção, os produtos e os insumos são configuráveis, então o sistema atende também bordado, serigrafia, comunicação visual, convites, embalagens e outros negócios de personalizados."],
  ["Meu cliente precisa baixar aplicativo ou criar conta para aprovar a arte?", "Não. Ele abre um link no celular, confere a arte e aprova ou pede ajuste. Pelo mesmo caminho ele envia a lista de nomes e acompanha o pedido."],
  ["Consigo trazer meus produtos e clientes de uma planilha?", "Sim. Você importa produtos e clientes por planilha, faz cadastro em massa e pode migrar dados de outro sistema."],
  ["Minha equipe pode usar junto?", "Sim. Cada pessoa tem o próprio acesso, com permissões por função. A quantidade vai de 1 a 40 usuários, conforme o plano."],
  ["Funciona no celular?", "Sim. O Brinderoz tem aplicativo para iPhone, iPad e Android e também abre no navegador de qualquer computador, sem instalar nada."],
  ["Como funciona o suporte?", "O suporte é feito por pessoas, pelo WhatsApp."],
];

// Nota fiscal (seção animada + página /nota-fiscal/). Valores são exemplos.
export const fiscal = {
  intro: "Emita NF-e, NFC-e e NFS-e a partir do pedido ou do PDV, sem redigitar nada. O Brinderoz já preenche os campos da reforma tributária (CST e classificação tributária de IBS e CBS) em cada produto.",
  reform: [
    "A reforma tributária (EC 132/2023 e LC 214/2025) está trocando os impostos sobre consumo pelo IBS (Imposto sobre Bens e Serviços) e pela CBS (Contribuição sobre Bens e Serviços). A transição começou em 2026 e avança ano a ano, e as notas fiscais precisam trazer as informações desses novos tributos.",
    "No Brinderoz, cada produto tem a aba Fiscal com CST IBS/CBS e cClassTrib. Na hora de emitir, o sistema calcula os valores, confere o que falta e avisa antes de enviar, sem rejeição da SEFAZ por campo vazio.",
  ],
  docs: [
    {
      id: "nfe", tab: "NF-e", sub: "Venda de produtos", title: "NF-e (modelo 55)", authority: "SEFAZ",
      what: "Nota fiscal eletrônica de produto, para vendas a empresas e clientes que pedem nota, com DANFE em PDF e XML.",
      number: "NF-e nº 000.482 · Série 1", nature: "Venda de mercadoria",
      client: ["Construtora Base Ltda", "CNPJ 12.345.678/0001-90 · Maceió/AL"],
      items: [["Garrafa térmica inox 500ml", 150, 38.9], ["Gravação laser 1 cor", 150, 4.5], ["Caixa kraft individual", 150, 6.2]],
      taxes: [["ICMS", 0.18], ["CBS", 0.009], ["IBS", 0.001]],
      key: "2726 1112 3456 7800 0190 5500 1000 0004 8211 2345 6789",
    },
    {
      id: "nfce", tab: "NFC-e", sub: "Cupom no PDV", title: "NFC-e (modelo 65)", authority: "SEFAZ",
      what: "Nota fiscal de consumidor emitida no PDV do balcão, com cupom de 58 ou 80 mm, QR Code e contingência offline quando a internet cai.",
      number: "NFC-e nº 001.937 · Série 1", nature: "Consumidor final",
      client: ["Consumidor não identificado", "Venda no balcão · PDV 01"],
      items: [["Caneca porcelana 325ml", 2, 39.9], ["Camiseta poliéster sublimada", 1, 49.9], ["Embalagem presente", 1, 5]],
      taxes: [["CBS", 0.009], ["IBS", 0.001]],
      key: "2726 1112 3456 7800 0190 6500 1000 0019 3710 9876 5432",
    },
    {
      id: "nfse", tab: "NFS-e", sub: "Prestação de serviço", title: "NFS-e (padrão nacional)", authority: "Emissor Nacional",
      what: "Nota fiscal de serviço para criação de arte, composição gráfica e personalização, com código LC 116, CNAE e ISS configurados.",
      number: "NFS-e nº 000.211", nature: "LC 116 · 13.05 Composição gráfica",
      client: ["Escola Arco-Íris", "CNPJ 98.765.432/0001-10 · Recife/PE"],
      items: [["Criação de arte para uniforme", 1, 350], ["Ajuste de logotipo e vetorização", 1, 100]],
      taxes: [["ISS", 0.02], ["CBS", 0.009], ["IBS", 0.001]],
      key: "Código de verificação 8F3K-27QX-M4PD",
    },
  ],
  dfe: [
    ["Busca direto na SEFAZ", "As notas que os fornecedores emitem para o seu CNPJ chegam ao Brinderoz, sem precisar pedir o XML para ninguém."],
    ["XML e PDF para baixar", "Abra os detalhes de cada nota recebida e baixe os arquivos quando precisar."],
    ["Tudo separado por situação", "Veja as notas recebidas, as recusadas e as canceladas, com o total de cada período."],
    ["Conexão com o seu certificado", "Basta enviar o certificado digital A1 da empresa uma vez."],
  ],
  extras: [
    "DANFE e XML para baixar e enviar ao cliente",
    "Carta de correção e cancelamento pelo sistema",
    "DF-e: notas recebidas de fornecedores direto da SEFAZ",
    "Envio automático das notas para o contador",
    "Devolução total ou parcial de nota",
    "DANFE simplificada opcional",
    "Conferência de campos fiscais antes de enviar",
    "NFC-e em contingência offline no PDV",
    "Inclusa a partir do plano Plus",
  ],
  faqs: [
    ["O Brinderoz emite nota fiscal?", "Sim. O Brinderoz emite NF-e (produto), NFC-e (consumidor, no PDV) e NFS-e (serviço) a partir do pedido ou da venda no balcão. A emissão está inclusa a partir do plano Plus, com uma quantidade de notas por mês conforme o plano."],
    ["O sistema já está pronto para a reforma tributária (IBS e CBS)?", "Sim. Cada produto tem os campos CST IBS/CBS e classificação tributária (cClassTrib) na aba Fiscal, e o Brinderoz calcula e envia os grupos de IBS e CBS nas notas, acompanhando a transição da reforma tributária."],
    ["Consigo emitir NFC-e no PDV sem internet?", "Sim. A NFC-e pode ser emitida em contingência offline e é transmitida quando a conexão volta. O cupom sai em 58 ou 80 mm."],
    ["Emite nota de serviço para criação de arte?", "Sim. A NFS-e usa o código de serviço da LC 116, o CNAE e a alíquota de ISS que você configurar, como 13.05 (composição gráfica) para arte e impressos."],
    ["Dá para cancelar ou corrigir uma nota?", "Sim. Pelo próprio sistema você emite carta de correção, cancela a NF-e dentro do prazo legal, faz devolução total ou parcial e baixa o DANFE e o XML."],
    ["O Brinderoz tem DF-e para ver as notas dos fornecedores?", "Sim. Com o seu certificado digital A1, o Brinderoz busca na SEFAZ as notas emitidas para o seu CNPJ e mostra todas na área de notas recebidas. Você pode baixar o XML e o PDF de cada nota."],
    ["Como envio as notas para o contador?", "Na área de Contabilidade você informa o e-mail do contador e ativa o envio automático dos documentos fiscais."],
  ],
};

// Integração Shopee (home + /integracao-shopee/). Números do painel são ilustrativos.
export const shopee = {
  kpis: [
    ["Pedidos importados", 1284, "int", "últimos 30 dias"],
    ["Produtos vendidos", 3912, "int", "unidades"],
    ["Vendas na Shopee", 48920.5, "brl", "faturamento bruto"],
    ["Lucro final", 14380.2, "brl", "depois de taxas e descontos"],
  ],
  fee: 7338.08,
  discounts: 2446.03,
  orders: [
    ["2512087K3QX", "Copo personalizado", 12, 143.4],
    ["2512087M9TB", "Camiseta sublimada", 2, 99.8],
    ["2512088A2LC", "Miniatura 3D", 1, 89.9],
    ["2512088C7RD", "Kit papelaria festa", 1, 74.9],
    ["2512088F1WN", "Chaveiro impresso em 3D", 20, 98],
    ["2512088H5PZ", "Caneca personalizada", 3, 104.7],
    ["2512088J8KM", "Topo de bolo", 1, 34.9],
    ["2512088L2QS", "Squeeze para brinde", 10, 189],
  ],
  // Para quem é: o público do Brinderoz que vende na Shopee
  audience: [
    ["cup", "Copos e canecas", "Copos long drink, twister, canecas e squeezes personalizados."],
    ["shirt", "Camisetas e estamparia", "Camisetas sublimadas, DTF e uniformes, com grade de tamanhos."],
    ["paper", "Papelaria personalizada", "Kits festa, topos de bolo, convites, agendas e cadernos."],
    ["cube", "Impressão 3D", "Miniaturas, chaveiros, luminárias e peças sob medida.", "Em alta"],
    ["gift", "Brindes", "Brindes corporativos e promocionais para empresas e eventos."],
    ["spark", "Outros personalizados", "Sublimação, laser, acrílico, MDF, festas e muito mais."],
  ],
  features: [
    ["download", "Importe os pedidos", "O pedido de 12 copos ou de 20 chaveiros 3D feito na Shopee entra no Brinderoz com cliente, itens, valores e status, sem digitar nada."],
    ["box", "Veja quanto vendeu de cada produto", "Saiba quantos copos, camisetas, kits de papelaria e peças 3D saíram pela Shopee e quais são os campeões de venda."],
    ["chart", "Vendas no mesmo painel", "Shopee, loja virtual, balcão e WhatsApp lado a lado. Compare canais e acompanhe o faturamento do mês."],
    ["wallet", "Financeiro centralizado", "As vendas da Shopee caem no fluxo de caixa e no DRE junto com o resto da empresa."],
    ["percent", "Quanto você pagou de taxa", "Comissão e taxas vindas do extrato da Shopee, em cada pedido e no total do período."],
    ["trend", "Lucro final de verdade", "Do valor da venda saem taxas, cupons, descontos e o custo do copo, da camiseta, do papel ou do filamento. O que sobra é o seu lucro."],
    ["paper", "Etiqueta de envio", "Baixe a etiqueta de envio do pedido da Shopee sem sair do Brinderoz."],
    ["users", "Acesso para a equipe", "Você escolhe quem da equipe pode ver a Shopee e quem pode ver os valores."],
    ["calendar", "Período do seu jeito", "Filtre as vendas por data e importe os pedidos do período que você escolher."],
  ],
  // [rótulo, valor sobre uma venda de R$ 100,00, tipo]
  waterfall: [
    ["Venda na Shopee", 100, "total"],
    ["Cupons e descontos", -8, ""],
    ["Comissão Shopee", -14, "fee"],
    ["Taxa por item", -4, "fee"],
    ["Custo da peça (copo, camiseta, filamento…)", -32, ""],
    ["Embalagem e insumos", -3.5, ""],
    ["Lucro final", 38.5, "result"],
  ],
  steps: [
    ["Conecte a sua loja", "No menu Integrações, autorize a sua conta Shopee. Sem programador."],
    ["Os pedidos chegam", "Os pedidos da Shopee são importados para o Brinderoz e seguem para a produção no Kanban: estampar, sublimar, imprimir em 3D, montar o kit."],
    ["Veja o lucro real", "Acompanhe vendas, taxas, descontos e o lucro final de cada venda e do mês."],
  ],
  faqs: [
    ["O Brinderoz tem integração com a Shopee?", "Sim. O Brinderoz se conecta à sua loja Shopee para importar os pedidos e centralizar vendas, produtos vendidos, taxas e lucro final no mesmo painel do ERP. A integração está inclusa a partir do plano Crescimento."],
    ["Serve para quem vende personalizados na Shopee?", "Sim, o Brinderoz foi feito para isso. Quem vende copos e canecas personalizados, camisetas, papelaria personalizada, peças em impressão 3D e brindes na Shopee usa o mesmo sistema para produzir, controlar o estoque de insumos e ver o lucro de cada venda."],
    ["Preciso digitar os pedidos da Shopee no sistema?", "Não. Depois de conectar a sua conta, os pedidos da Shopee são importados para o Brinderoz com cliente, itens e valores, prontos para seguir para a produção."],
    ["O valor da taxa da Shopee é exato?", "Sim. O Brinderoz usa os valores do extrato da própria Shopee. Enquanto a Shopee ainda não liberou o extrato de um pedido, o sistema mostra uma estimativa e atualiza depois."],
    ["Consigo ver o lucro de cada venda da Shopee?", "Sim. O Brinderoz desconta do valor da venda as taxas da Shopee, cupons, descontos e o custo do produto, e mostra o lucro final de cada venda e do período."],
    ["As vendas da Shopee entram no financeiro?", "Sim. As vendas aparecem no financeiro centralizado, junto com as vendas da loja virtual, do balcão e do WhatsApp, no fluxo de caixa e no DRE."],
  ],
};
