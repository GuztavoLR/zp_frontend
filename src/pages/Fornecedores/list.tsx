import { GlobalOutlined, InfoCircleOutlined, MailOutlined, PhoneOutlined, QuestionCircleOutlined, TeamOutlined, UserAddOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, message, Select, Space, Tooltip, Typography } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../../services/api";
import HeaderPage from "../HeaderPage";
import Sidebar from "../Sidebar";

const { Option } = Select;
const { Title, Text, Paragraph } = Typography;

interface ItemArmador {
  idArmador: string;
  name: string;
}

const AddFornecedores: React.FC = () => {
  const [armadores, setArmadores] = useState<ItemArmador[]>([]);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const routeChange = () => {
    navigate("/fornecedores");
  };

  useEffect(() => {
    api.get("filters/armadores").then((response) => {
      setArmadores(response.data);
    });
  }, []);

  const onFinish = async (values: any) => {
    const dataToSend = {
      ...values,
      tradelane: values.tradelane || [],
      email: localStorage.getItem("user_email"),
    };

    try {
      const response = await api.post("/fornecedor/add", dataToSend);
      if (response.data.success === true) {
        message.success("Fornecedor cadastrado com sucesso!");
        routeChange();
      } else {
        message.error(response.data.message);
      }
    } catch (err: any) {
      message.error(err.message);
    }
  };

  return (
    <div className="flex-dashboard">
      <Sidebar elementoAtivo="cotacoes_nac" />
      <main>
        <HeaderPage nomeOpcao="Fornecedores" />
        <div className="main-content">
          <Card
            title={
              <Space>
                <UserAddOutlined />
                <span>Cadastro de Fornecedor</span>
              </Space>
            }
            extra={
              <Tooltip title="Preencha os dados abaixo para adicionar um novo fornecedor ao sistema.">
                <QuestionCircleOutlined style={{ fontSize: 18 }} />
              </Tooltip>
            }
            style={{ maxWidth: 700, margin: "0 auto", marginTop: 24 }}
          >
            <Paragraph>
              <Text strong>
                Utilize este formulário para registrar um fornecedor associado a um armador e um agente de carga.
              </Text>{" "}
              Os campos marcados como obrigatórios devem ser preenchidos para concluir o cadastro.
            </Paragraph>

            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              className="formulario"
            >
              <Form.Item
                label={
                  <span>
                    <GlobalOutlined /> Armador
                  </span>
                }
                name="armador"
                rules={[{ required: true, message: "Selecione um armador" }]}
              >
                <Select placeholder="Selecione o armador">
                  {armadores.map((armador) => (
                    <Option key={armador.idArmador} value={armador.idArmador}>
                      {armador.name}
                    </Option>
                
                  ))}
                   <Option key={555} value={555}>
                      Freight Forwarder/NVOCC
                    </Option>
                </Select>
              </Form.Item>

             

              <Form.Item
                label={
                  <span>
                    <UserAddOutlined /> Nome
                  </span>
                }
                name="nome"
                rules={[{ required: true, message: "Digite o nome" }]}
              >
                <Input placeholder="Digite o nome completo" />
              </Form.Item>

              <Form.Item
                label={
                  <span>
                    <MailOutlined /> E-mail
                  </span>
                }
                name="email"
              >
                <Input type="email" placeholder="email@exemplo.com" />
              </Form.Item>

              <Form.Item
                label={
                  <span>
                    <PhoneOutlined /> Celular ou Telefone
                  </span>
                }
                name="phone"
              >
                <Input placeholder="(xx) xxxxx-xxxx" />
              </Form.Item>

              <Form.Item
                label={
                  <span>
                    <GlobalOutlined /> Departamento(s)
                    <Tooltip title="Use Ctrl (ou Cmd) para selecionar mais de um.">
                      <InfoCircleOutlined style={{ marginLeft: 8 }} />
                    </Tooltip>
                  </span>
                }
                name="tradelane"
                rules={[{ required: true, message: "Selecione ao menos um departamento" }]}
              >
                <Select mode="multiple" placeholder="Selecione os departamentos">
                  <Option value="exportacao">Exportação</Option>
                  <Option value="importacao">Importação</Option>
                  <Option value="commodities">Commodities</Option>
                  <Option value="reefer">Reefer</Option>
                </Select>
              </Form.Item>

              <Form.Item style={{ textAlign: "right" }}>
                <Space>
                  <Button htmlType="reset">Limpar</Button>
                  <Button type="primary" htmlType="submit">
                    Cadastrar
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default AddFornecedores;
