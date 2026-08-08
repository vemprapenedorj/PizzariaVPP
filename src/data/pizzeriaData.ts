import { MenuItem, EdgeOption, Testimonial } from '../types';

export const EDGE_OPTIONS: EdgeOption[] = [
  {
    id: 'sem_borda',
    name: 'Massa Tradicional (Sem Borda)',
    price: 0,
    description: 'Borda crocante e assada no forno a lenha'
  },
  {
    id: 'catupiry',
    name: 'Borda Catupiry® Original',
    price: 12.90,
    description: 'Legítimo Requeijão Catupiry abundante e cremoso'
  },
  {
    id: 'cheddar',
    name: 'Borda Cheddar Cremoso Especial',
    price: 12.90,
    description: 'Cheddar denso gratinado no ponto certo'
  },
  {
    id: 'vulcao_queijo',
    name: 'Borda Vulcão 4 Queijos',
    price: 16.90,
    description: 'Gorgonzola, Mozzarella, Catupiry e Parmesão elevado'
  },
  {
    id: 'doce_leite',
    name: 'Borda Doce de Leite Viçosa',
    price: 14.90,
    description: 'Doce de leite artesanal cremosisso',
    isSweet: true
  },
  {
    id: 'chocolate_avelan',
    name: 'Borda Chocolate Belga & Avelã',
    price: 15.90,
    description: 'Chocolate nobre 50% cacau com pasta de avelãs',
    isSweet: true
  }
];

export const MENU_ITEMS: MenuItem[] = [
  // PIZZAS ESPECIAIS CRIADAS PELA CASA
  {
    id: 'p1',
    name: 'La Divina Trufada & Funghi',
    category: 'especiais',
    price: 89.90,
    description: 'Molho de tomate San Marzano, fior di latte, mix de cogumelos paris e shimeji salteados na manteiga, azeite de trufas brancas e finalizada com brotos frescos.',
    ingredients: ['Molho San Marzano', 'Fior di Latte', 'Cogumelos Paris & Shimeji', 'Azeite de Trufas', 'Parmesão Capa Preta'],
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '20-25 min',
    tags: ['especial_casa', 'mais_pedida'],
    isPizza: true
  },
  {
    id: 'p2',
    name: 'Burrata Royale ao Pesto',
    category: 'especiais',
    price: 84.90,
    description: 'Uma burrata artesanal inteira de 200g ao centro, presunto de Parma maturado 18 meses, tomates sweet grape confitados e pesto de manjericão fresco.',
    ingredients: ['Burrata de Búfala Inteira', 'Presunto de Parma', 'Tomate Confit', 'Pesto de Manjericão', 'Rúcula Selvagem'],
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop',
    rating: 5.0,
    prepTime: '20-25 min',
    tags: ['especial_casa'],
    isPizza: true
  },
  {
    id: 'p3',
    name: 'Carne de Sol Nobilis',
    category: 'especiais',
    price: 79.90,
    description: 'Carne de sol desfiada artesanalmente na manteiga de garrafa, cream cheese gratinado, pimenta biquinho crocante e cebola roxa caramelizada.',
    ingredients: ['Carne de Sol Artesanal', 'Manteiga de Garrafa', 'Cream Cheese', 'Pimenta Biquinho', 'Cebola Roxa Caramelizada'],
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: '20-25 min',
    tags: ['especial_casa'],
    isPizza: true
  },
  {
    id: 'p4',
    name: 'Parmigiana & Figos Caramelizados',
    category: 'especiais',
    price: 82.90,
    description: 'Combinação sublime de gorgonzola dolce, figos frescos flambados em vinho do porto, nozes pecãs crocantes e redução de balsâmico.',
    ingredients: ['Gorgonzola Dolce', 'Figos Frescos', 'Vinho do Porto', 'Nozes Pecãs', 'Redução de Balsâmico'],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '20-25 min',
    tags: ['especial_casa', 'vegetariana'],
    isPizza: true
  },

  // PIZZAS TRADICIONAIS
  {
    id: 'p5',
    name: 'Margherita Speziale di Napoli',
    category: 'tradicionais',
    price: 68.90,
    description: 'A clássica napolitana: molho italiano San Marzano, mozzarella fior di latte fresco, tomates italianos em rodelas e folhas inteiras de manjericão gigante.',
    ingredients: ['Molho San Marzano', 'Mozzarella Fior di Latte', 'Tomates em Rodelas', 'Manjericão Fresco', 'Azeite Extra Virgem'],
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '15-20 min',
    tags: ['mais_pedida', 'vegetariana'],
    isPizza: true
  },
  {
    id: 'p6',
    name: 'Calabresa Artesanal Defumada',
    category: 'tradicionais',
    price: 64.90,
    description: 'Linguiça calabresa de fabricação própria levemente apimentada e defumada em lenha de macieira, lâminas finas de cebola roxa e azeitonas pretas azapa.',
    ingredients: ['Calabresa Artesanal', 'Cebola Roxa Lâminas', 'Azeitonas Pretas Azapa', 'Orégano Selvagem'],
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: '15-20 min',
    tags: ['mais_pedida'],
    isPizza: true
  },
  {
    id: 'p7',
    name: 'Quatro Queijos Supremo',
    category: 'tradicionais',
    price: 72.90,
    description: 'Sinfonia perfeita de queijos nobres: Mozzarella, Catupiry Original, Provolone defumado e Gorgonzola refinado gratinados ao ponto exato.',
    ingredients: ['Mozzarella', 'Catupiry Original', 'Provolone Defumado', 'Gorgonzola'],
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '15-20 min',
    tags: ['vegetariana'],
    isPizza: true
  },
  {
    id: 'p8',
    name: 'Frango com Catupiry® Original',
    category: 'tradicionais',
    price: 69.90,
    description: 'Peito de frango selecionado, desfiado e temperado com ervas finas, coberto com generosas espirais do autêntico Catupiry e milho doce gratinado.',
    ingredients: ['Frango Desfiado Temperado', 'Catupiry Original', 'Milho Verde Selecionado', 'Salsinha Fresca'],
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '15-20 min',
    tags: ['mais_pedida'],
    isPizza: true
  },
  {
    id: 'p9',
    name: 'Portuguesa Tradicional Imperial',
    category: 'tradicionais',
    price: 71.90,
    description: 'Presunto magro cozido, ovos caipiras cozidos, palmito pupunha macio, cebola leve, ervilhas frescas, mozzarella e azeitonas chilenas.',
    ingredients: ['Presunto Magro', 'Ovos Caipiras', 'Palmito Pupunha', 'Cebola', 'Mozzarella', 'Ervilhas Frescas'],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: '18-22 min',
    tags: [],
    isPizza: true
  },

  // PIZZAS DOCES DE SOBREMESA
  {
    id: 'p10',
    name: 'Nutella® Gold com Morangos',
    category: 'doces',
    price: 66.90,
    description: 'Creme abundante da autêntica Nutella®, morangos frescos fatiados na hora e lascas de amêndoas tostadas.',
    ingredients: ['Nutella® Original', 'Morangos Frescos', 'Lascas de Amêndoas Tostadas', 'Açúcar de Confeiteiro'],
    image: 'https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?q=80&w=1000&auto=format&fit=crop',
    rating: 5.0,
    prepTime: '15-18 min',
    tags: ['doce', 'mais_pedida'],
    isPizza: true
  },
  {
    id: 'p11',
    name: 'Kinder Bueno & White Chocolate',
    category: 'doces',
    price: 69.90,
    description: 'Base de chocolate branco nobre derretido, pedaços generosos de bombom Kinder Bueno e fios de ganache de avelã.',
    ingredients: ['Chocolate Branco Nobre', 'Kinder Bueno Original', 'Ganache de Avelã', 'Crocante de Waffle'],
    image: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '15-18 min',
    tags: ['doce'],
    isPizza: true
  },
  {
    id: 'p12',
    name: 'Romeo & Julieta de Goiabada Cascão',
    category: 'doces',
    price: 58.90,
    description: 'Queijo minas padrão derretido com legítima goiabada cascão artesanal de forno e leve toque de canela em pó.',
    ingredients: ['Queijo Minas Padrão', 'Goiabada Cascão Artesanal', 'Toque de Canela'],
    image: 'https://images.unsplash.com/photo-1579751626657-72bc17010498?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: '15-18 min',
    tags: ['doce'],
    isPizza: true
  },

  // MASSAS ARTESANAIS DA TRATTORIA
  {
    id: 'm1',
    name: 'Fettuccine Carbonara Originale',
    category: 'massas',
    price: 62.90,
    description: 'Fettuccine fresco feito na casa, guanciale crocante, gemas de ovos caipiras, queijo Pecorino Romano importado e pimenta do reino moída na hora.',
    ingredients: ['Fettuccine Fresco', 'Guanciale Defumado', 'Pecorino Romano', 'Gemas Caipiras', 'Pimenta do Reino'],
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '20-25 min',
    tags: ['mais_pedida'],
    isPizza: false
  },
  {
    id: 'm2',
    name: 'Lasanha Bolognese da Vó Rosa',
    category: 'massas',
    price: 59.90,
    description: 'Camadas intercaladas de massa fresca com ragù de carneiro e bovino cozido lentamente por 8 horas, béchamel aveludado e queijo gratinado.',
    ingredients: ['Massa de Lasanha Artesanal', 'Ragù de Carnes 8h', 'Béchamel Cremoso', 'Mozzarella Gratinada'],
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: '20-25 min',
    tags: ['mais_pedida'],
    isPizza: false
  },
  {
    id: 'm3',
    name: 'Gnocchi Trufado ao Pesto & Burrata',
    category: 'massas',
    price: 65.90,
    description: 'Gnocchi de batata asterix artesanal que derrete na boca, salteado no pesto genovês fresco, azeite trufado e coroa de stracciatella.',
    ingredients: ['Gnocchi de Batata Fresco', 'Pesto Genovês', 'Azeite de Trufas', 'Stracciatella de Burrata'],
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: '18-22 min',
    tags: ['vegetariana'],
    isPizza: false
  },

  // BEBIDAS & VINHOS
  {
    id: 'b1',
    name: 'Vinho Chianti Classico DOCG (Garrafa 750ml)',
    category: 'bebidas',
    price: 139.00,
    description: 'Vinho tinto italiano encorpado, safra especial selecionada pelo nosso sommelier para harmonizar perfeitamente com pizzas e massas.',
    ingredients: ['Uvas Sangiovese 100%', 'Teor Alcoólico 13.5%'],
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1000&auto=format&fit=crop',
    rating: 4.9,
    prepTime: 'Pronta entrega',
    tags: [],
    isPizza: false
  },
  {
    id: 'b2',
    name: 'Soda Artesanal de Maçã Verde & Hortelã',
    category: 'bebidas',
    price: 18.90,
    description: 'Refrescante xarope natural de maçã verde artesanal, água com gás purificada, xarope de hortelã e pedras de gelo de limão siciliano.',
    ingredients: ['Maçã Verde Natural', 'Água com Gás', 'Hortelã Fresca', 'Limão Siciliano'],
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: '5 min',
    tags: ['mais_pedida'],
    isPizza: false
  },
  {
    id: 'b3',
    name: 'Cerveja Artesanal IPA da Casa (500ml)',
    category: 'bebidas',
    price: 24.90,
    description: 'Cerveja estilo India Pale Ale com aromas cítricos de lúpulos nobres, amargor equilibrado e corpo dourado.',
    ingredients: ['Malte Selecionado', 'Lúpulo Citra & Mosaic', 'Teor 6.2%'],
    image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=1000&auto=format&fit=crop',
    rating: 4.8,
    prepTime: 'Pronta entrega',
    tags: [],
    isPizza: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Dra. Carolina Mendonça',
    role: 'Cliente Frequente - Reserva no Salão',
    comment: 'Fiquei impressionada com a qualidade! A pizza La Divina Trufada com a borda de Catupiry Original é simplemente de outro mundo. O ambiente no deck é incrivelmente agradável e o atendimento é impecável!',
    rating: 5,
    date: 'Ontem',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    tag: 'Cliente VIP'
  },
  {
    id: 't2',
    name: 'Rodrigo & Mariana Alencar',
    role: 'Pedido via Delivery WhatsApp',
    comment: 'Pedimos para um jantar em família e chegou extremamente rápida, fumegante de quente e a embalagem térmica preservou a borda vulcão super crocante por fora e cremosa por dentro. Nota 1000!',
    rating: 5,
    date: 'Há 3 dias',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop',
    tag: 'Entrega Aprovada'
  },
  {
    id: 't3',
    name: 'Chef Marcelo Bianchi',
    role: 'Crítico Gastronômico',
    comment: 'A fermentação natural de 48 horas faz toda a diferença na leveza da massa. Você come 4 fatias e sente uma digestão leve. Destaque total para a Burrata Royale e o atendimento caloroso.',
    rating: 5,
    date: 'Há 1 semana',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop',
    tag: 'Avaliador de Restaurante'
  }
];

export const BENTO_DIFFERENTIALS = [
  {
    id: 'borda',
    title: 'Bordas Recheadas Assinatura',
    subtitle: 'O Verdadeiro Fechamento de Ouro',
    desc: 'Catupiry® original abundante, Cheddar cremoso gratinado, Vulcão 4 queijos e opções doces irresistíveis de Nutella® e Doce de Leite artesanal.',
    highlight: 'Grátis no combo da semana!',
    size: 'col-span-1 md:col-span-2 lg:col-span-2',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1000&auto=format&fit=crop',
    color: 'from-amber-500/20 to-orange-600/10'
  },
  {
    id: 'atendimento',
    title: 'Atendimento de Excelência',
    subtitle: 'Caloroso & Descontraído',
    desc: 'Nossa equipe ama receber bem. Seja no nosso salão charmoso ou na agilidade do delivery via WhatsApp.',
    highlight: 'Serviço 5 estrelas',
    size: 'col-span-1 md:col-span-1 lg:col-span-1',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop',
    color: 'from-yellow-500/10 to-amber-500/5'
  },
  {
    id: 'localizacao',
    title: 'Localização Privilegiada',
    subtitle: 'No Coração da Cidade',
    desc: 'Ambiente climatizado, deck aconchegante ao ar livre para noites quentes, espaço kids e facilidade com valet e estacionamento exclusivo.',
    highlight: 'Fácil Acesso & Estacionamento',
    size: 'col-span-1 md:col-span-1 lg:col-span-1',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop',
    color: 'from-orange-500/10 to-red-500/5'
  },
  {
    id: 'fermentacao',
    title: 'Massa de Fermentação Natural 48h',
    subtitle: 'Leve, Aerada e Crocante',
    desc: 'Elaborada com farinha italiana Tipo 00. Sem sensação de peso, digestão suave e alvéolos perfeitos dourados no forno a lenha a 450°C.',
    highlight: 'Farinha Italiana Tipo 00',
    size: 'col-span-1 md:col-span-2 lg:col-span-2',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=1000&auto=format&fit=crop',
    color: 'from-amber-600/20 to-amber-800/10'
  }
];
