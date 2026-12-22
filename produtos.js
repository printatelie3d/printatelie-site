/* ============================================================
   CATÁLOGO PRINT ATELIÊ — edite só este arquivo
   ------------------------------------------------------------
   preco:     número (10 = R$ 10,00). null = "Sob consulta"
   aPartir:   true mostra "a partir de" antes do preço
   opcoes:    tamanhos ou versões com preço próprio
   campos:    o que perguntar ao cliente: "nome", "cor", "logo"
   fotos:     arquivos da pasta fotos/ (a 1ª é a capa)
   video:     arquivo da pasta videos/ (opcional)
   selo:      texto curto na capa ("Novo", "Mais pedido") ou ""
   temporada: "natal" some sozinho do site de 26/12 a 30/09
   A ordem da lista é a ordem do site.
   ============================================================ */
window.WHATSAPP = "5517981353757";
window.INSTAGRAM = "printatelie3d";

window.CATEGORIAS = [
  { id: "chaveiros",  nome: "Chaveiros",        foto: "chaveiro-nome-1" },
  { id: "fe",         nome: "Fé",               foto: "kit-ele-vive-1" },
  { id: "casa",       nome: "Casa",             foto: "adega-1" },
  { id: "gamer",      nome: "Gamer",            foto: "suporte-neon-2" },
  { id: "divertidos", nome: "Divertidos",       foto: "bichinhos-1" },
  { id: "marca",      nome: "Com a sua marca",  foto: "fazan-1" },
  { id: "natal",      nome: "Natal",            foto: "natal-kit-1" }
];

window.PRODUTOS = [
  { id: "kit-ele-vive", nome: "Kit Ele Vive", cat: "fe", preco: 85, selo: "Mais pedido", campos: ["cor"],
    desc: "O conjunto completo para a mesa ou o aparador: letreiro Ele Vive com a coroa de espinhos, Mini Jesus sentado e bandeja com pés.",
    fotos: ["kit-ele-vive-1", "placa-ele-vive-1", "mini-jesus-1"] },

  { id: "chaveiro-nome", nome: "Chaveiro com nome", cat: "chaveiros", preco: 10, selo: "", campos: ["nome", "cor"],
    desc: "O nome em relevo com a florzinha, na cor que você escolher. Bom para mochila, lembrancinha e presente de turma.",
    fotos: ["chaveiro-nome-1", "chaveiro-nome-2"] },

  { id: "suporte-neon", nome: "Suporte gamer neon", cat: "gamer", preco: 250, selo: "Destaque", campos: ["nome", "cor"],
    desc: "Guarda dois controles e o headset num cenário de palmeiras. A plaquinha da frente leva o seu nick.",
    fotos: ["suporte-neon-2", "suporte-neon-1", "suporte-neon-3"] },

  { id: "adega", nome: "Adega empilhável", cat: "casa", preco: null, selo: "Novo", campos: ["cor"], video: "adega",
    desc: "Módulos que se encaixam e crescem junto com a coleção de vinhos. Comece com um e aumente quando quiser.",
    fotos: ["adega-1", "adega-2"] },

  { id: "bandeja-senhor", nome: "Bandeja O Senhor te abençoe", cat: "fe", preco: 50, selo: "", campos: ["cor"],
    desc: "Bandeja canelada com pés e a frase “O Senhor te abençoe e te guarde”. Na foto, com o letreiro de nome, vendido à parte.",
    fotos: ["bandeja-senhor-1"] },

  { id: "bichinhos", nome: "Bichinho que aperta a barriga", cat: "divertidos", preco: null, selo: "Novo", campos: ["cor"], video: "bichinhos",
    desc: "Aperte a barriguinha e os olhos se mexem. Tem raposa, gatinha, porquinho, vaquinha e coruja.",
    fotos: ["bichinhos-1", "bichinhos-2", "bichinhos-3", "bichinhos-4"] },

  { id: "kit-bancada", nome: "Kit bancada para banheiro", cat: "casa", preco: null, selo: "Novo", campos: ["cor"], video: "kit-bancada",
    desc: "Porta-escova com divisória, saboneteira com grade, potes com tampa e a base que organiza tudo.",
    fotos: ["kit-bancada-1", "kit-bancada-2", "kit-bancada-3"] },

  { id: "cobra", nome: "Cobra articulada gigante", cat: "divertidos", preco: 100, selo: "", campos: ["cor"],
    desc: "Toda articulada, enrola no braço e não larga mais. Na foto, em azul com brilho holográfico.",
    fotos: ["cobra-1", "cobra-2"] },

  { id: "suporte-controles", nome: "Suporte para dois controles", cat: "gamer", preco: 20, selo: "", campos: ["cor"],
    desc: "Deixa os dois controles em pé e fora da bagunça. Escolha a cor da estrutura e a do contorno.",
    fotos: ["suporte-controles-1", "suporte-controles-2", "suporte-controles-3"] },

  { id: "porta-chaves-marca", nome: "Porta-chaves com a sua marca", cat: "marca", preco: 35, aPartir: true, selo: "", campos: ["logo", "cor"],
    desc: "Placa com a sua logo, a sua frase e ganchos para chaves. O preço muda com o tamanho e a quantidade de ganchos.",
    fotos: ["comufer-1", "comufer-2", "delta-2"] },

  { id: "logo-balcao", nome: "Logo de balcão", cat: "marca", preco: 89.9, aPartir: true, selo: "", campos: ["logo", "cor"],
    desc: "A sua logo em relevo, com base, para o balcão, a recepção ou a mesa posta. Preço da peça de 20 cm.",
    fotos: ["fazan-1", "fazan-2"] },

  { id: "letreiro-nome", nome: "Letreiro com o seu nome", cat: "casa", preco: 30, selo: "", campos: ["nome", "cor"],
    desc: "O nome em letras grossas que param em pé. Fica bem na estante, na mesa do escritório ou no quarto.",
    fotos: ["letreiro-nome-1", "bandeja-senhor-1"] },

  { id: "salsicha", nome: "Salsicha porta-papel-toalha", cat: "casa", preco: null, selo: "Novo", campos: ["cor"], video: "salsicha",
    desc: "O rolo é o corpo do cachorro. Segura o papel, enfeita a cozinha e trabalha de graça.",
    fotos: ["salsicha-1", "salsicha-2"] },

  { id: "mini-jesus", nome: "Mini Jesus sentado", cat: "fe", preco: 15, selo: "", campos: [],
    desc: "Com 7 cm, senta na beira do monitor, da estante ou do letreiro. Vai com o cartão de mensagem.",
    fotos: ["mini-jesus-1", "kit-ele-vive-1"] },

  { id: "estrela", nome: "Estrela flexível", cat: "divertidos", preco: 60, selo: "", campos: ["cor"],
    desc: "Dobra, estica e volta ao lugar, boa para as mãos inquietas. Na foto, na cor holográfica.",
    fotos: ["estrela-1", "estrela-2"] },

  { id: "placa-ele-vive", nome: "Letreiro Ele Vive", cat: "fe", preco: 30, selo: "", campos: ["cor"],
    desc: "Letreiro com a coroa de espinhos, para mesa, estante ou aparador.",
    fotos: ["placa-ele-vive-1", "placa-ele-vive-2"] },

  { id: "gato", nome: "Gato e passarinho porta-papel", cat: "casa", preco: null, selo: "Novo", campos: ["cor"], video: "gato",
    desc: "O gato nunca alcança o passarinho, e o papel-toalha fica sempre à mão.",
    fotos: ["gato-1", "gato-2"] },

  { id: "papel", nome: "Porta-papel com rolo reserva", cat: "casa", preco: null, selo: "Novo", campos: ["cor"], video: "papel",
    desc: "Um rolo em uso e outro esperando a vez. Ninguém mais fica sem papel.",
    fotos: ["papel-1", "papel-2"] },

  { id: "copinhos", nome: "Copinho de café com nome", cat: "chaveiros", preco: null, selo: "", campos: ["nome"],
    desc: "Miniatura de copo de café com o nome de cada pessoa na luva. Lembrancinha para equipe, turma ou festa.",
    fotos: ["copinhos-1"] },

  { id: "mao-joias", nome: "Mão porta-joias", cat: "casa", preco: null, selo: "", campos: ["cor"],
    desc: "Anéis nos dedos, pulseiras no pulso e o resto na base. Para a penteadeira ou a vitrine da loja.",
    fotos: ["mao-joias-1"] },

  { id: "expositor-pet", nome: "Expositor giratório de chaveiros", cat: "marca", preco: null, selo: "", campos: ["logo", "cor"],
    desc: "Expositor de balcão com oito braços, com a base no tema da loja. Ideal para petshop, academia e lanchonete.",
    fotos: ["expositor-pet-1", "expositor-pet-3", "expositor-pet-2", "delta-3"] },

  { id: "natal-kit", nome: "Kit decorativo de Natal", cat: "natal", temporada: "natal", preco: 44.9, selo: "", campos: [],
    desc: "Árvore, boneco de neve, rena, letreiro Feliz Natal e a bandeja para reunir tudo.",
    fotos: ["natal-kit-1", "natal-kit-2"] },

  { id: "natal-noel", nome: "Papai Noel na fogueira", cat: "natal", temporada: "natal", preco: 69.9, selo: "", campos: [],
    desc: "Papai Noel e a rena em volta da fogueira, com vela LED que acende de verdade.",
    fotos: ["natal-noel-1", "natal-noel-2"] },

  { id: "natal-estrela", nome: "Presépio na estrela", cat: "natal", temporada: "natal", selo: "", campos: ["cor"],
    opcoes: [{ nome: "9,5 cm", preco: 20 }, { nome: "20 cm", preco: 65 }],
    desc: "Maria, José e o Menino Jesus dentro da estrela, em uma cor só.",
    fotos: ["natal-estrela-1", "natal-estrela-2"] },

  { id: "natal-presepio", nome: "Luminária presépio", cat: "natal", temporada: "natal", preco: 100, selo: "", campos: [],
    desc: "A Sagrada Família na estrebaria, iluminada por dentro com vela LED.",
    fotos: ["natal-presepio-1", "natal-presepio-2"] },

  { id: "natal-cortadores", nome: "Cortadores de biscoito", cat: "natal", temporada: "natal", preco: 39.9, selo: "", campos: [],
    desc: "Kit com 7 modelos: boneco de neve, Mamãe Noel, Papai Noel, árvore, rena, biscoito e bola. Lavar à mão.",
    fotos: ["natal-cortadores-1"] },

  { id: "natal-letreiro", nome: "Letreiro Feliz Natal", cat: "natal", temporada: "natal", preco: 20, selo: "", campos: ["cor"],
    desc: "Letreiro com floco de neve, 15 cm, para mesa ou aparador.",
    fotos: ["natal-letreiro-1"] }
];

/* Trabalhos feitos para clientes */
window.TRABALHOS = [
  { cliente: "Fazan Mesa Posta", feito: "Logo de balcão em relevo, com base", foto: "fazan-1" },
  { cliente: "OuroCar", feito: "Chaveiro que vira suporte de celular e abre a página da oficina", foto: "ourocar-1" },
  { cliente: "COMUFER", feito: "Porta-chaves com a mensagem da empresa", foto: "comufer-1" },
  { cliente: "Delta Fitness", feito: "Chaveiro de anilha, painel e expositor", foto: "delta-1" },
  { cliente: "Sushila", feito: "Chaveiros em forma de sushi", foto: "sushila-1" },
  { cliente: "GlobalLoc", feito: "Chaveiros de volante e de camiseta", foto: "globalloc-1" },
  { cliente: "Burgers House Grill", feito: "Mini hambúrguer de chaveiro", foto: "bhg-1" },
  { cliente: "Petshop", feito: "Expositor giratório com bichinhos", foto: "expositor-pet-1" }
];
