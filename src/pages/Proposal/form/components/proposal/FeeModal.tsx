import React from 'react';
import { Modal, Form, Input, InputNumber, Select } from 'antd';

const FeeModal = ({
  visible,
  onCancel,
  onOk,
  initialValues,
  feeForm
}) => (
  <Modal
    title={initialValues ? "Editar Taxa" : "Adicionar Taxa"}
    open={visible}
    onCancel={onCancel}
    onOk={() => feeForm.submit()}
    okText={initialValues ? "Salvar" : "Adicionar"}
    destroyOnClose
  >
    <Form
      form={feeForm}
      layout="vertical"
      initialValues={initialValues}
      onFinish={onOk}
      preserve={false}
    >
      <Form.Item
        name="category"
        label="Categoria"
        rules={[{ required: true, message: 'Informe a categoria' }]}
      >
        <Input />
      </Form.Item>
      <Form.Item
        name="currency"
        label="Moeda"
        rules={[{ required: true, message: 'Informe a moeda' }]}
      >
        <Select>
          <Select.Option value="USD">USD</Select.Option>
          <Select.Option value="EUR">EUR</Select.Option>
          <Select.Option value="BRL">BRL</Select.Option>
        </Select>
      </Form.Item>
      <Form.Item
        name="value"
        label="Valor"
        rules={[{ required: true, message: 'Informe o valor' }]}
      >
        <InputNumber style={{ width: '100%' }} min={0} />
      </Form.Item>
    </Form>
  </Modal>
);

export default FeeModal;
