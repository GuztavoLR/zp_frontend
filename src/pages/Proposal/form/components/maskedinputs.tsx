import { useEffect } from "react";
import { Form, Input } from "antd";

const DocumentField = () => {
  const formInstance = Form.useFormInstance();
  const documentType = formInstance.getFieldValue('documentType');
  const documentValue = formInstance.getFieldValue('document') || '';

  useEffect(() => {
    if (documentType) {
      formInstance.setFieldsValue({ document: '' });
    }
  }, [documentType, formInstance]);

  const handleDocumentChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove não-dígitos
    if (documentType === 'CPF') {
      if (value.length > 0) value = value.replace(/(\d{3})(\d)/, '$1.$2');
      if (value.length > 6) value = value.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
      if (value.length > 9) value = value.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
    } else if (documentType === 'CNPJ') {
      if (value.length > 0) value = value.replace(/(\d{2})(\d)/, '$1.$2');
      if (value.length > 5) value = value.replace(/(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
      if (value.length > 9) value = value.replace(/(\d{2})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3/$4');
      if (value.length > 13) value = value.replace(/(\d{2})\.(\d{3})\.(\d{3})\/(\d{4})(\d)/, '$1.$2.$3/$4-$5');
    }
    formInstance.setFieldsValue({ document: value });
  };

  return (
    <Form.Item
      name="document"
      noStyle
      rules={[{ required: true, message: 'Campo obrigatório' }]}
      getValueFromEvent={(value) => value.replace(/\D/g, '')} // Limpa para dígitos no submit
    >
      <Input
        placeholder={documentType === 'CPF' ? '000.000.000-00' : '00.000.000/0000-00'}
        maxLength={documentType === 'CPF' ? 14 : 18}
        onChange={handleDocumentChange}
      />
    </Form.Item>
  );
};

export default DocumentField;
