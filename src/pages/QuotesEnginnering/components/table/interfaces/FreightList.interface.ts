export interface IFreight {
  from?: string | null;
  to?: string | null;
  type?: string | null;
  value?: string | null;
  user_email_boot?: string | null;
  eta?: string | null;
  etd?: string | null;
  transit_time?: string | null;
  user_id: string;
  container_size?: string | null;
  waiting_bot?: boolean;
  created_at?: string;
  port_from_name?: string;
  port_to_name?: string;
  base_freight?: string | number | null;
  bunker?: string | number | null;
  isps?: string | number | null;
  vessel?: string | null;
  shipment_id?: string | null;
}
export interface FreightListProps {
  data?: IFreight[];
}
