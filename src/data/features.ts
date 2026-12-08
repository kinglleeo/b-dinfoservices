import {
  BarChart3,
  Fingerprint,
  MessageCircleCode,
  Smartphone,
  TabletSmartphone,
  Ticket,
  type LucideIcon,
} from "lucide-react";

export type Segment = "restaurante" | "boate";

export type Feature = {
  title: string;
  accent: string;
  icon: LucideIcon;
  categories: Segment[];
  bullets: string[];
  note?: string;
  footerLeft: string;
  footerRight: string;
};

export const features: Feature[] = [
  {
    title: "Portaria",
    accent: "Diferenciada",
    icon: Fingerprint,
    categories: ["boate"],
    bullets: [
      "Acesso por biometria.",
      "Controle de público.",
      "Integração com catracas.",
      "Controle de bebidas alcoólicas para menores de 18 anos.",
    ],
    footerLeft: "Segurança & Controle",
    footerRight: "Módulo Portaria",
  },
  {
    title: "Controle de",
    accent: "Eventos",
    icon: Ticket,
    categories: ["boate"],
    bullets: ["Vendas por cartão de consumação (pós-pago) ou por ticket (pré-pago)."],
    note: "Flexibilidade total para operar festas, shows, camarotes ou atendimento diário sem filas no caixa.",
    footerLeft: "Pré-pago & Pós-pago",
    footerRight: "Módulo Eventos",
  },
  {
    title: "Terminal",
    accent: "TouchScreen",
    icon: TabletSmartphone,
    categories: ["restaurante", "boate"],
    bullets: [
      "Terminal fixo, facilitando o lançamento.",
      "Fácil manuseio, desenvolvido com interface gráfica amigável e intuitiva.",
      "Não exige conhecimentos profundos de informática.",
    ],
    footerLeft: "PDV Intuitivo",
    footerRight: "Frente de Caixa",
  },
  {
    title: "Smartphone tirando",
    accent: "pedido",
    icon: Smartphone,
    categories: ["restaurante"],
    bullets: ["Terminal móvel.", "Agilidade e precisão nos pedidos."],
    note: "O garçom lança direto na mesa e o pedido é impresso automaticamente na cozinha ou bar.",
    footerLeft: "Atendimento na Mesa",
    footerRight: "Comanda Móvel",
  },
];
