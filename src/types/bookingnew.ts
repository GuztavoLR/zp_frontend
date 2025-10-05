// src/types/bookingnew.ts

export type BookingStatus = "Saved" | "Pending" | "Confirmed" | "Canceled";

/** Item de taxa armazenado no booking */
export interface ITaxItem {
  /** Nome da taxa (ex.: "Terminal handling charge [THC]") */
  description: string;
  /** Categoria geral da taxa (ex.: "Taxas locais da origem", "Frete e taxas que acompanham frete", "Taxas de destino") */
  category: string;
  /** Valor numérico da taxa (unitário) */
  value: number;
  /** Moeda da taxa (ex.: "USD" | "BRL" | "EUR") */
  currency: string;
  /** Aplicação da taxa: "C" (por container) ou "B" (por BL) */
  applicability?: "C" | "B";
}

/** Modelo principal retornado pelo backend */
export interface IBookingnew {
  _id?: string;

  user?: string; // ObjectId string (ref User)

  armador?: string;
  id_armador?: string;

  mercadoria?: string;
  tipo_mercadoria?: string;

  porto_embarque?: string;
  porto_descarga?: string;

  data_embarque?: string;
  data_chegada?: string;

  tipo_container?: string;

  /** Campo persistido no backend */
  quantidade_containers?: number;

  /** Campo usado no front (não precisa existir no backend) */
  qtdContainers?: number;

  embarcador_nome?: string;
  embarcador_email?: string;
  embarcador_empresa?: string;
  embarcador_endereco?: string;
  embarcador_cnpj?: string;
  embarcador_telefone?: string;

  /** Valor total (se armazenado) */
  valor?: number;

  /** Lista de taxas com description + category */
  taxas?: ITaxItem[];

  status?: BookingStatus;

  // Payments
  paymentChargeType?: string;
  paymentTerm?: string;
  payer?: string;
  paymentLocation?: string;

  // Parties
  shipper?: string;
  forwarder?: string;
  consignee?: string;

  // References
  contractNumber?: string;
  bookingOffice?: string;
  shipperRefNumber?: string;
  forwardRefNumber?: string;
  /** Compat: alguns lugares usam snake_case no front */
  forward_ref_number?: string;
  purchaseOrderNumber?: string;

  // Transport
  moveType?: string;
  placeCarrierReceipt?: string;
  placeCarrierDelivery?: string;
  earlyDepartureDate?: string;
  latestDeliveryDate?: string;

  // Comments / notifications
  customerComment?: string;
  emailnotifications?: string;

  // Arquivos (se existirem no seu backend)
  bookingFile?: string;
  blFile?: string;

  createdAt?: string | Date;
}
