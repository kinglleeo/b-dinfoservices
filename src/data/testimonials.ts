export type Testimonial = {
  quote: string;
  name: string;
  img: number;
  variant: "light" | "dark";
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Olá meu nome é Milvon Prussaki, sou proprietário da Daj Cachaçaria e Petiscos bem com da Austin Lounge Bar de Canoinhas/SC onde em ambas as empresas utilizamos o Software GarLine, e salientar que experimentamos vários outros softwares para gerenciamento e vendas e nenhum outro trouxe tantos benefícios a empresa como:"
        + "* A melhor prestação pós venda, (assistência remota, telefônica e ao vivo);"
        + "* O melhor custo/benefício;"
        + "* Tratamento humano e simplificado (falando a língua do consumidor leigo) paciência nas explicações;"
        + "Finalizando só tenho elogios a empresa e funcionários, e que o depoimento sirva para melhorar sempre. Parabéns a toda Família GarLine / B&D Info"
        + "Daj Cachaçaria e Petiscos Ltda 47-3622-3277",
    name: "Milvon Prussaki: Canoinhas",
    img: 1,
    variant: "light",
  },
  {
    quote:
      "Olá meu nome é Vanderley Antonio Zamboni proprietário do retaurante Martikaias no qual utilizamos os serviços da B&D infoservices, através do sistema Garline a mais de dez anos e nos sentimos satisfeitos, pois quando necessitamos obter adequações para nossas necessidades, as respostas do suporte são rápidas para resolver alguns raros pequenos problemas operacionais. O sistema é muito fácil de ser operado, entendido e o mais importante é seguro. Posso afirmar que a B&D Garline fazem parte do nosso negócio, recomendo para restaurantes.",
    name: "Vanderlei Antonio Zamboni: Palmas",
    img: 2,
    variant: "dark",
  },
  {
    quote:
      "Me chamo Mauricio Badia, assumi em 2014 uma empresa, onde o sistema já estava implantado, e logo que comecei a utiliza-lo não tive duvidas de que atenderia minha demanda. O garline, é um sistema completo, de fácil entendimento onde a Agilidade é um dos pontos fortes, tornando fácil as rotinas diárias. Ótimo suporte, e sempre trazendo atualizações, que melhoram tanto as rotinas como os relatórios.",
    name: "Mauricio Badia: Pato Branco",
    img: 3,
    variant: "light",
  },
];
