export type StatusEstoque = "normal" | "baixo" | "critico" | "sem_estoque";
export type StatusVenda = "concluida" | "cancelada" | "pendente";
export type StatusCaixa = "aberto" | "fechado";
export type StatusCompra = "rascunho" | "enviado" | "confirmado" | "recebido" | "cancelado";
export type NivelAlerta = "informativo" | "atencao" | "urgente";
export type FormaPagamento = "pix" | "debito" | "credito" | "dinheiro";

export interface Produto {
  id: string;
  nome: string;
  categoria: string;
  fabricante: string;
  codigoEan: string;
  preco: number;
  estoqueAtual: number;
  estoqueMinimo: number;
  quantidadeReservada: number;
  lote: string;
  validade: string;
  status: StatusEstoque;
  fornecedor: string;
  ultimaEntrada: string;
  imagem?: string;
}

export interface Lote {
  id: string;
  produtoId: string;
  produto: string;
  lote: string;
  quantidade: number;
  entrada: string;
  validade: string;
  diasRestantes: number;
  status: NivelAlerta;
}

export interface Cliente {
  id: string;
  nome: string;
  telefone: string;
  email: string;
  cpf: string;
  dataNascimento: string;
  ultimaCompra: string;
  numeroCompras: number;
  totalGasto: number;
  ticketMedio: number;
  status: "ativo" | "inativo";
  compras: CompraCliente[];
  produtosFrequentes: string[];
}

export interface CompraCliente {
  data: string;
  valor: number;
  itens: number;
}

export interface Fornecedor {
  id: string;
  empresa: string;
  representante: string;
  telefone: string;
  email: string;
  cnpj: string;
  ultimoPedido: string;
  valorComprado: number;
  status: "ativo" | "inativo";
}

export interface Venda {
  id: string;
  numero: string;
  data: string;
  hora: string;
  cliente: string;
  operador: string;
  itens: number;
  pagamento: FormaPagamento;
  valor: number;
  desconto: number;
  status: StatusVenda;
  produtos: ItemVenda[];
}

export interface ItemVenda {
  produto: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

export interface CartItem {
  produto: Produto;
  quantidade: number;
}

export interface Caixa {
  id: string;
  numero: string;
  operador: string;
  abertura: string;
  saldoInicial: number;
  vendas: number;
  sangrias: number;
  suprimentos: number;
  saldoEsperado: number;
  status: StatusCaixa;
  movimentacoes: MovimentacaoCaixa[];
}

export interface MovimentacaoCaixa {
  tipo: "venda" | "sangria" | "suprimento";
  descricao: string;
  valor: number;
  hora: string;
}

export interface Compra {
  id: string;
  numero: string;
  fornecedor: string;
  data: string;
  itens: number;
  valor: number;
  previsao: string;
  status: StatusCompra;
}

export interface Funcionario {
  id: string;
  nome: string;
  cargo: string;
  turno: string;
  status: "ativo" | "afastado" | "ferias";
  vendasHoje: number;
  ultimoAcesso: string;
  telefone: string;
  email: string;
}

export interface Alerta {
  id: string;
  tipo: string;
  mensagem: string;
  nivel: NivelAlerta;
  data: string;
  lido: boolean;
}

export interface DashboardKPI {
  titulo: string;
  valor: string;
  variacao: number;
  icone: string;
}

export interface VendaDia {
  dia: string;
  valor: number;
}

export interface VendaHorario {
  horario: string;
  vendas: number;
}

export interface PagamentoStat {
  nome: string;
  valor: number;
  cor: string;
}

export interface CategoriaStat {
  nome: string;
  vendas: number;
}
