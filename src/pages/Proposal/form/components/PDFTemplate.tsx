import React from 'react';

interface PDFTemplateProps {
  logo: string;
  client: any;
  proposalData: any;
  userData: any;
  fees: any;
  total: number;
  language: 'pt' | 'en';
}

const PDFTemplate: React.FC<PDFTemplateProps> = ({ logo, client, proposalData, userData, fees, total, language }) => {
  const t = {
    en: {
      quotation: 'FREIGHT QUOTATION',
      from: 'From',
      to: 'To',
      mode: 'Mode',
      containerType: 'Container Type',
      grossWeight: 'Gross Weight',
      carrier: 'Carrier',
      serviceType: 'Service Type',
      transitTime: 'Transit Time',
      sailingDate: 'Sailing Date',
      charges: 'Charges',
      basis: 'Basis',
      unitPrice: 'Unit Price',
      quantity: 'Qty',
      amount: 'Amount',
      total: 'Total',
      freeDays: 'Free Days',
      container: 'Container',
      destination: 'Destination',
      detention: 'Detention',
      demurrage: 'Demurrage',
      storage: 'Storage',
      remarks: 'Remarks',
      terms: 'Terms and Conditions',
      client: 'Client',
      date: 'Date',
      expiryDate: 'Expiry Date'
    },
    pt: {
      quotation: 'COTAÇÃO DE FRETE',
      from: 'Origem',
      to: 'Destino',
      mode: 'Modal',
      containerType: 'Tipo de Container',
      grossWeight: 'Peso Bruto',
      carrier: 'Transportadora',
      serviceType: 'Tipo de Serviço',
      transitTime: 'Tempo de Trânsito',
      sailingDate: 'Data de Embarque',
      charges: 'Taxas',
      basis: 'Base',
      unitPrice: 'Valor Unitário',
      quantity: 'Qtd',
      amount: 'Valor',
      total: 'Total',
      freeDays: 'Free Days',
      container: 'Container',
      destination: 'Destino',
      detention: 'Detenção',
      demurrage: 'Demurrage',
      storage: 'Armazenagem',
      remarks: 'Observações',
      terms: 'Termos e Condições',
      client: 'Cliente',
      date: 'Data',
      expiryDate: 'Data de Validade'
    }
  };

  const text = t[language];

  return (
    <div style={{ fontFamily: 'Arial', fontSize: 12 }}>
      <h2>{text.quotation}</h2>
      <p>
        <strong>{text.from}:</strong> {proposalData.from} | <strong>{text.to}:</strong> {proposalData.to}
      </p>
      <p>
        <strong>{text.date}:</strong> {new Intl.DateTimeFormat(language).format(new Date(proposalData.date))} | <strong>{text.expiryDate}:</strong> {new Intl.DateTimeFormat(language).format(new Date(proposalData.expiryDate))}
      </p>

      <h3>{text.charges}</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>{text.unitPrice}</th>
            <th>{text.amount}</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(fees).map(([group, groupFees]: any) => (
            groupFees.map((fee: any, idx: number) => (
              <tr key={`${group}-${idx}`}>
                <td>{fee.category}</td>
                <td>
                  {fee.currency} {new Intl.NumberFormat(language, { style: 'currency', currency: 'USD' }).format(fee.value)}
                </td>
              </tr>
            ))
          ))}
        </tbody>
      </table>

      <h3>{text.total}: {new Intl.NumberFormat(language, { style: 'currency', currency: 'USD' }).format(total)}</h3>

      <h4>{text.remarks}</h4>
      <div>
        {language === 'pt' ? (
          <>
            <div>** BUNKER + LOCAIS (VATOS)</div>
            <div>** CARGA GERAL NÃO PERIGOSA</div>
          </>
        ) : (
          <>
            <div>** BUNKER + LOCALS (VATOS)</div>
            <div>** NON-HAZARDOUS GENERAL CARGO</div>
          </>
        )}
      </div>
    </div>
  );
};

export default PDFTemplate;
