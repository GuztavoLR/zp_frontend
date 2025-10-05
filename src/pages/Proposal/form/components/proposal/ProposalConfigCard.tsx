import React from 'react';
import { Card, Row, Col, Typography, Select, Space, Button } from 'antd';
import { UserAddOutlined, FilePdfOutlined, ReloadOutlined } from '@ant-design/icons';

const { Title } = Typography;

const ProposalConfigCard = ({
  language,
  setLanguage,
  onNewClient,
  onGeneratePDF,
  onReloadFees,
  loading,
  selectedClient
}) => (
  <Card>
    <Row gutter={[16, 16]} align="middle">
      <Col span={16}>
        <Title level={2}>Gerador de Proposta de Frete</Title>
      </Col>
      <Col span={8} style={{ textAlign: 'right' }}>
        <Space>
          <Select
            value={language}
            style={{ width: 140 }}
            onChange={setLanguage}
            options={[
              { label: <span>🇧🇷 Português</span>, value: 'pt' },
              { label: <span>🇺🇸 English</span>, value: 'en' }
            ]}
          />
          <Button type="primary" icon={<UserAddOutlined />} onClick={onNewClient}>Novo Cliente</Button>
          <Button type="primary" icon={<FilePdfOutlined />} onClick={onGeneratePDF} disabled={!selectedClient} loading={loading}>Gerar PDF</Button>
          <Button icon={<ReloadOutlined />} onClick={onReloadFees} loading={loading}>Recarregar Taxas</Button>
        </Space>
      </Col>
    </Row>
  </Card>
);

export default ProposalConfigCard;
