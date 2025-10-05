import React from 'react';
import { Select, Typography } from 'antd';

const { Option } = Select;
const { Text } = Typography;

const ClientSelector = ({
  clients,
  selectedClient,
  setSelectedClient,
}) => (
  <>
    <div style={{ marginBottom: '16px' }}>
      <Text strong>Cliente:</Text>
      <Select
        placeholder="Selecione um cliente"
        style={{ width: '100%', marginTop: '8px' }}
        value={selectedClient?._id}
        onChange={(value) => {
          const client = clients.find(c => c._id === value);
          setSelectedClient(client || null);
        }}
        allowClear
      >
        {clients.map(client => (
          <Option key={client._id} value={client._id}>
            {client.name}
          </Option>
        ))}
      </Select>
    </div>
    {selectedClient && (
      <div style={{
        backgroundColor: '#f5f5f5',
        padding: '12px',
        borderRadius: '4px',
        fontSize: '12px'
      }}>
        <div><strong>Nome:</strong> {selectedClient.name}</div>
        <div><strong>Email:</strong> {selectedClient.email}</div>
        <div><strong>Telefone:</strong> {selectedClient.phone}</div>
        <div><strong>{selectedClient.documentType}:</strong> {selectedClient.document}</div>
      </div>
    )}
  </>
);

export default ClientSelector;
