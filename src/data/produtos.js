import Dell from '../assets/imagens/Dell.jpeg';
import Positivo from '../assets/imagens/Positivo.jpeg';
import Asus from '../assets/imagens/Asus.png';
import Hp from '../assets/imagens/Hp.jpg';
import XingLing from '../assets/imagens/XingLing.jpg';

export const produtos = [
  // COMPUTADORES
  {
    id: 1,
    nome: "Notebook Dell Inspiron 15",
    categoria: "Computadores",
    marca: "Dell",
    preco: 3500.00,
    imagem: Dell,
    descricao: "Intel i5, 8GB RAM, 256GB SSD"
  },
  {
    id: 2,
    nome: "Notebook Positivo Motion",
    categoria: "Computadores",
    marca: "Positivo",
    preco: 2200.00,
    imagem: Positivo,
    descricao: "Celeron, 4GB RAM, 64GB eMMC"
  },
  {
    id: 3,
    nome: "Notebook ASUS VivoBook",
    categoria: "Computadores",
    marca: "Asus",
    preco: 4200.00,
    imagem: Asus,
    descricao: "AMD Ryzen 5, 8GB RAM, 512GB SSD"
  },
  {
    id: 4,
    nome: "PC Desktop HP Pavilion",
    categoria: "Computadores",
    marca: "HP",
    preco: 2800.00,
    imagem: Hp,
    descricao: "Intel i5, 16GB RAM, 480GB SSD"
  },
  {
    id: 5,
    nome: "PC Desktop Genérico XingLing",
    categoria: "Computadores",
    marca: "Xing Ling",
    preco: 1500.00,
    imagem: XingLing,
    descricao: "Intel Core 2 Duo, 4GB RAM, HDD"
  },

  // ACESSÓRIOS
  {
    id: 6,
    nome: "Mouse Dell Óptico",
    categoria: "Acessórios",
    marca: "Dell",
    preco: 45.00,
    imagem: Dell,
    descricao: "Mouse com fio, 800dpi"
  },
  {
    id: 7,
    nome: "Teclado ASUS RGB",
    categoria: "Acessórios",
    marca: "Asus",
    preco: 350.00,
    imagem: Asus,
    descricao: "Teclado mecânico com LED RGB"
  },
  {
    id: 8,
    nome: "Mochila para Notebook HP",
    categoria: "Acessórios",
    marca: "HP",
    preco: 120.00,
    imagem: Hp,
    descricao: "Mochila 15.6 polegadas com proteção"
  },
  {
    id: 9,
    nome: "Hub USB Positivo",
    categoria: "Acessórios",
    marca: "Positivo",
    preco: 65.00,
    imagem: Positivo,
    descricao: "Hub 4 portas USB 3.0"
  },
  {
    id: 10,
    nome: "Webcam Genérica XingLing",
    categoria: "Acessórios",
    marca: "Xing Ling",
    preco: 85.00,
    imagem: XingLing,
    descricao: "Resolução 720p, microfone integrado"
  },

  // IMPRESSORAS
  {
    id: 11,
    nome: "Impressora HP LaserJet",
    categoria: "Impressoras",
    marca: "HP",
    preco: 1200.00,
    imagem: Hp,
    descricao: "Impressora laser monocromática"
  },
  {
    id: 12,
    nome: "Multifuncional Dell E414",
    categoria: "Impressoras",
    marca: "Dell",
    preco: 800.00,
    imagem: Dell,
    descricao: "Impressora, scanner e copiadora"
  },
  {
    id: 13,
    nome: "Impressora Positivo Color",
    categoria: "Impressoras",
    marca: "Positivo",
    preco: 950.00,
    imagem: Positivo,
    descricao: "Impressora jato de tinta colorida"
  },
  {
    id: 14,
    nome: "Impressora ASUS Foto",
    categoria: "Impressoras",
    marca: "Asus",
    preco: 600.00,
    imagem: Asus,
    descricao: "Impressora fotográfica compacta"
  },
  {
    id: 15,
    nome: "Impressora Genérica XingLing",
    categoria: "Impressoras",
    marca: "Xing Ling",
    preco: 350.00,
    imagem: XingLing,
    descricao: "Impressora matricial básica"
  },

  // GAMES
  {
    id: 16,
    nome: "Monitor Dell Gamer 144Hz",
    categoria: "Games",
    marca: "Dell",
    preco: 1500.00,
    imagem: Dell,
    descricao: "27 polegadas, 144Hz, 1ms"
  },
  {
    id: 17,
    nome: "Headset ASUS Gaming",
    categoria: "Games",
    marca: "Asus",
    preco: 450.00,
    imagem: Asus,
    descricao: "Som 7.1 surround com microfone"
  },
  {
    id: 18,
    nome: "Mousepad HP Controle",
    categoria: "Games",
    marca: "HP",
    preco: 89.00,
    imagem: Hp,
    descricao: "Mousepad grande antiderrapante"
  },
  {
    id: 19,
    nome: "Cadeira Gamer Positivo",
    categoria: "Games",
    marca: "Positivo",
    preco: 1800.00,
    imagem: Positivo,
    descricao: "Cadeira com almofadas ajustáveis"
  },
  {
    id: 20,
    nome: "Controle Genérico XingLing",
    categoria: "Games",
    marca: "Xing Ling",
    preco: 150.00,
    imagem: XingLing,
    descricao: "Controle wireless compatível"
  },

  // GADGETS
  {
    id: 21,
    nome: "Carregador Rápido Dell",
    categoria: "Gadgets",
    marca: "Dell",
    preco: 180.00,
    imagem: Dell,
    descricao: "Carregador 65W USB-C"
  },
  {
    id: 22,
    nome: "PowerBank ASUS 20000mAh",
    categoria: "Gadgets",
    marca: "Asus",
    preco: 320.00,
    imagem: Asus,
    descricao: "Bateria externa com 2 portas USB"
  },
  {
    id: 23,
    nome: "SSD Externo HP 500GB",
    categoria: "Gadgets",
    marca: "HP",
    preco: 450.00,
    imagem: Hp,
    descricao: "SSD portátil com conexão USB 3.1"
  },
  {
    id: 24,
    nome: "Pen Drive Positivo 64GB",
    categoria: "Gadgets",
    marca: "Positivo",
    preco: 35.00,
    imagem: Positivo,
    descricao: "Pen drive USB 3.0"
  },
  {
    id: 25,
    nome: "Adaptador HDMI XingLing",
    categoria: "Gadgets",
    marca: "Xing Ling",
    preco: 25.00,
    imagem: XingLing,
    descricao: "Adaptador VGA para HDMI"
  }
];