import React, { forwardRef, useEffect, useRef, useState } from "react";
import {
  Card,
  Skeleton,
  Image,
  Empty,
  Button,
  Select,
  Space,
  Badge,
  Form,
  Table,
  Slider,
  Popover,
} from "antd";
import type { TableProps } from "antd";
import {
  DownloadOutlined,
  FilterOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import { exportToExcel, exportToPDF } from "./FreightList.utils";
import { FreightListProps, IFreight } from "./interfaces/FreightList.interface";
import type { ColumnsType } from "antd/es/table";
import { useNavigate } from "react-router-dom";
import { Ship } from "lucide-react";

const CustomEmpty: React.FC = () => (
  <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Sem registros" />
);

type ColumnType = TableProps<IFreight>["columns"];

const FreightList = forwardRef<HTMLDivElement, FreightListProps>(
  (props, ref) => {
    const { data, loading, error } = props;
    const navigate = useNavigate();
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [containerSizeFilter, setContainerSizeFilter] = useState<string[]>(
      []
    );
    const [carrierFilter, setCarrierFilter] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
    const [form] = Form.useForm();
    const [minMaxPrices, setMinMaxPrices] = useState<[number, number]>([
      0, 100000,
    ]);
    const [processedData, setProcessedData] = useState<IFreight[]>([]);

    const sortingFunctions = {
      compareStrings: (
        a: string | null | undefined,
        b: string | null | undefined
      ): number => {
        // Handle null/undefined values
        if (!a && !b) return 0;
        if (!a) return 1;
        if (!b) return -1;
        return a.localeCompare(b);
      },

      compareNumbers: (
        a: number | null | undefined,
        b: number | null | undefined
      ): number => {
        // Handle null/undefined values
        if (!a && !b) return 0;
        if (!a) return 1;
        if (!b) return -1;
        return a - b;
      },

      compareDates: (
        a: string | null | undefined,
        b: string | null | undefined
      ): number => {
        // Handle null/undefined values
        if (!a && !b) return 0;
        if (!a) return 1;
        if (!b) return -1;

        const dateA = dayjs(a);
        const dateB = dayjs(b);

        if (!dateA.isValid() && !dateB.isValid()) return 0;
        if (!dateA.isValid()) return 1;
        if (!dateB.isValid()) return -1;

        return dateA.unix() - dateB.unix();
      },

      // Main sorting function that considers waiting_bot status
      sortWithWaitingBot: (
        a: IFreight,
        b: IFreight,
        sortFn: (a: any, b: any) => number
      ): number => {
        // Always put waiting_bot items at the end
        if (a.waiting_bot && !b.waiting_bot) return 1;
        if (!a.waiting_bot && b.waiting_bot) return -1;
        if (a.waiting_bot && b.waiting_bot) return 0;

        // If neither is waiting_bot, use the provided sort function
        return sortFn(a, b);
      },
    };

    const sortByWaitingBot = (a: IFreight, b: IFreight): number => {
      if (a.waiting_bot === b.waiting_bot) return 0;
      return a.waiting_bot ? -1 : 1;
    };

    const convertStringToNumber = (value: string | number): number => {
      if (typeof value === "number") return value;
      if (!value) return 0;
      const cleanValue = value
        .toString()
        .replace(/[^\d.,]/g, "")
        .replace(",", ".")
        .trim();
      return parseFloat(cleanValue) || 0;
    };

    const calculateTotalValue = (item: IFreight): number => {
      const baseFreight = convertStringToNumber(item.base_freight || 0);
      const bunker = convertStringToNumber(item.bunker || 0);
      const isps = convertStringToNumber(item.isps || 0);
      return baseFreight + bunker + isps;
    };

    const renderValueBreakdown = (record: IFreight) => {
      if (record.waiting_bot) {
        return null;
      }

      const content = (
        <div className="space-y-2">
          <div>Base Freight: {record.base_freight || 0} USD</div>
          <div>Bunker: {record.bunker || 0} USD</div>
          <div>ISPS: {record.isps || 0} USD</div>
        </div>
      );

      const totalValue = calculateTotalValue(record);

      const getColorScheme = (value: number) => {
        if (value > 5000) {
          return {
            background: "#DC2626",
            text: "#FFFFFF",
          };
        } else if (value > 3000) {
          return {
            background: "#D97706",
            text: "#FFFFFF",
          };
        } else {
          return {
            background: "#059669",
            text: "#FFFFFF",
          };
        }
      };

      const colorScheme = getColorScheme(totalValue);

      return (
        <Popover
          content={content}
          title="Cost Breakdown"
          trigger="hover"
          placement="right"
        >
          <Badge
            count={`${totalValue.toLocaleString()} USD`}
            style={{
              backgroundColor: colorScheme.background,
              color: colorScheme.text,
              cursor: "pointer",
              padding: "0 8px",
              fontWeight: "500",
            }}
          />
        </Popover>
      );
    };

    const renderSkeletonWithText = (width: number = 100) => (
      <div style={{ position: "relative", width: `${width}px` }}>
        <Skeleton.Button active size="small" style={{ width: `${width}px` }} />
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            color: "#bfbfbf",
            pointerEvents: "none",
          }}
        >
          Buscando...
        </span>
      </div>
    );

    const CARRIER_IDS: { [key: string]: number } = {
      MAERSK: 1,
      "CMA-CGM": 2,
      MSC: 3,
      HMM: 4,
      COSCO: 5,
      HAPAG: 6,
      ONE: 7,
      ZIM: 8,
      EVERGREEN: 9,
      PIL: 10,
      GRIMALDI: 11,
      "YANG MING": 12,
    };

    const formatCarrierName = (name: string): string => {
      if (name.toUpperCase() === "CMACGM") {
        return "CMA-CGM";
      }
      return name.toUpperCase();
    };

    const handleBooking = (record: IFreight) => {
      const totalValue = calculateTotalValue(record);
      const carrierName = formatCarrierName(record.type || "");
      const carrierId = CARRIER_IDS[carrierName] || "";
      const imagePath = `/imagens/armador_${carrierId}.png`;

      const path = encodeURI(
        `/booking?armador=${carrierName}&tipo_container=${
          record.container_size || ""
        }&id_armador=${carrierId}&porto_embarque=${
          record.from || ""
        }&porto_descarga=${record.to || ""}&navio=${
          record.vessel || ""
        }&data_embarque=${record.etd || ""}&tempo_de_transito=${
          record.transit_time || ""
        }&data_chegada=${record.eta || ""}&frete=${totalValue}&base=${
          record.base_freight || ""
        }&bunker=${record.bunker || ""}&isps=${
          record.isps || ""
        }&imagem_link=${imagePath}&shipment_id=${record.shipment_id || ""}`
      );

      navigate(path);
    };

    const isNullOrUndefined = (value: any): boolean => {
      return (
        value === null ||
        value === undefined ||
        value === "" ||
        value === "undefined" ||
        Number.isNaN(value)
      );
    };

    // Filter waiting_bot records considering both the flag and creation time
    const filterWaitingBotRecords = (items: IFreight[]): IFreight[] => {
      if (!items) return [];

      return items.filter((item) => {
        if (!item.waiting_bot) return true;
        if (!item.created_at) return false;

        const createdTime = dayjs(item.created_at);
        const threeMinutesAgo = dayjs().subtract(3, "minutes");

        return createdTime.isAfter(threeMinutesAgo);
      });
    };

    // Função para processar os dados
    const processFreightData = (rawData: IFreight[]) => {
      if (!rawData) return [];

      // Filtra registros waiting_bot
      const filteredData = filterWaitingBotRecords(rawData).sort((a, b) =>
        sortByWaitingBot(a, b)
      );

      // Atualiza os dados processados
      setProcessedData(filteredData);

      // Recalcula o range de preços
      const [min, max] = calculatePriceRange(filteredData);
      setMinMaxPrices([0, max]);
      setPriceRange([0, max]);

      return filteredData;
    };

    // Calculate min and max prices from data for slider range
    const calculatePriceRange = (items: IFreight[]): [number, number] => {
      if (!items || items.length === 0) return [0, 100000];

      const prices = items
        .filter((item) => !item.waiting_bot)
        .map((item) => calculateTotalValue(item))
        .filter((price) => price > 0);

      if (prices.length === 0) return [0, 100000];

      return [Math.floor(Math.min(...prices)), Math.ceil(Math.max(...prices))];
    };

    // Efeito para processar novos dados quando props.data mudar
    useEffect(() => {
      // Reseta os filtros quando novos dados chegarem
      setContainerSizeFilter([]);
      setCarrierFilter([]);

      // Processa os novos dados
      processFreightData(data);
    }, [data]);

    const renderWithSkeleton = (value: any, width: number = 100) => {
      if (isNullOrUndefined(value)) {
        return renderSkeletonWithText(width);
      }
      return value;
    };

    const renderContainerSizes = (size: string | null | undefined) => {
      if (isNullOrUndefined(size)) {
        return renderSkeletonWithText(120);
      }
      return `${size}'`;
    };

    const renderType = (value: string | null | undefined) => {
      if (isNullOrUndefined(value)) {
        return (
          <Skeleton.Button active size="small" style={{ width: "60px" }} />
        );
      }

      const typeValue = value.toLowerCase();
      const carrierImages: { [key: string]: string } = {
        msc: "/imagens/armadores/Msc.png",
        hapag: "/imagens/armadores/Hapag.png",
        one: "/imagens/armadores/One.png",
        cmacgm: "/imagens/armadores/CmaCgm.png",
        maersk: "/imagens/armadores/Maersk.png",
        zim: "/imagens/armadores/Zim.png",
      };

      if (carrierImages[typeValue]) {
        return (
          <div className="flex items-center gap-2">
            <Image
              src={carrierImages[typeValue]}
              alt={`${value} Logo`}
              preview={false}
              width={50}
              style={{ objectFit: "contain" }}
            />
            <span>{value.toUpperCase()}</span>
          </div>
        );
      }

      return value.toUpperCase();
    };

    const formatDate = (date: string | null | undefined, record: IFreight) => {
      if (isNullOrUndefined(date)) {
        return renderSkeletonWithText(120);
      }

      // Check if carrier is MSC and ETD equals ETA
      if (record.type?.toLowerCase() === "msc" && record.etd === record.eta) {
        return "TBA";
      }

      try {
        return dayjs(date).format("DD/MM/YYYY");
      } catch {
        return renderSkeletonWithText(120);
      }
    };

    const safeCompare = (a: any, b: any, defaultValue: number = 0): number => {
      const waitingBotOrder = sortByWaitingBot(a, b);
      if (waitingBotOrder !== 0) return waitingBotOrder;
      if (isNullOrUndefined(a) || isNullOrUndefined(b)) return defaultValue;
      return String(a).localeCompare(String(b));
    };

    const safeDateCompare = (
      a: any,
      b: any,
      defaultValue: number = 0
    ): number => {
      if (isNullOrUndefined(a) || isNullOrUndefined(b)) return defaultValue;
      try {
        return dayjs(a).unix() - dayjs(b).unix();
      } catch {
        return defaultValue;
      }
    };

    // Função para obter dados filtrados
    const getFilteredData = () => {
      return processedData.filter((item) => {
        const matchesContainerSize =
          containerSizeFilter.length === 0 ||
          (item.container_size &&
            containerSizeFilter.includes(item.container_size));

        const matchesCarrier =
          carrierFilter.length === 0 ||
          (item.type && carrierFilter.includes(item.type.toLowerCase()));

        const totalValue = calculateTotalValue(item);
        const matchesPrice =
          item.waiting_bot ||
          (totalValue >= priceRange[0] && totalValue <= priceRange[1]);

        return matchesContainerSize && matchesCarrier && matchesPrice;
      });
    };

    const uniqueCarriers = Array.from(
      new Set(processedData.map((item) => item.type?.toLowerCase()))
    ).filter(Boolean);

    const columns: ColumnType = [
      {
        title: "Armador",
        dataIndex: "type",
        key: "type",
        render: renderType,
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareStrings(a.type, b.type)
          ),
        sortDirections: ["ascend", "descend"],
        width: 250,
      },
      {
        title: "Origem",
        dataIndex: "port_from_name",
        key: "port_from_name",
        render: (port_from_name: string) => (
          <div className="flex items-center">
            <Ship className="mr-2 h-4 w-4" />
            <span>{port_from_name}</span>
          </div>
        ),
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareStrings(a.from, b.from)
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "Tamanho do Container",
        dataIndex: "container_size",
        key: "container_size",
        render: renderContainerSizes,
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareStrings(a.container_size, b.container_size)
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "Destino",
        dataIndex: "port_to_name",
        key: "port_to_name",
        render: (port_to_name: string) => (
          <div className="flex items-center">
            <Ship className="mr-2 h-4 w-4" />
            <span>{port_to_name}</span>
          </div>
        ),
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareStrings(a.to, b.to)
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "Valor",
        dataIndex: "value",
        key: "value",
        render: (_, record) => {
          if (record.waiting_bot) {
            return renderSkeletonWithText(120);
          }
          return renderValueBreakdown(record);
        },
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareNumbers(
              calculateTotalValue(a),
              calculateTotalValue(b)
            )
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "ETD",
        dataIndex: "etd",
        key: "etd",
        render: (value, record) => formatDate(value, record),
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareDates(a.etd, b.etd)
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "ETA",
        dataIndex: "eta",
        key: "eta",
        render: (value, record) => formatDate(value, record),
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareDates(a.eta, b.eta)
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "Tempo de Trânsito",
        dataIndex: "transit_time",
        key: "transit_time",
        render: (value) => renderWithSkeleton(parseInt(value), 100),
        sorter: (a, b) =>
          sortingFunctions.sortWithWaitingBot(a, b, () =>
            sortingFunctions.compareNumbers(
              parseInt(a.transit_time || "0"),
              parseInt(b.transit_time || "0")
            )
          ),
        sortDirections: ["ascend", "descend"],
      },
      {
        title: "Booking",
        key: "action",
        width: 120,
        render: (_, record) => {
          if (record.waiting_bot) {
            return renderSkeletonWithText(120);
          }

          if (
            record.from === "TBI" ||
            record.transit_time === "TBA" ||
            record.base_freight === "No space available"
          ) {
            return <div className="info">-</div>;
          }

          return (
            <Button
              type="primary"
              icon={<ShoppingCartOutlined />}
              onClick={() => handleBooking(record)}
              size="middle"
            >
              Book now
            </Button>
          );
        },
      },
    ];

    const FilterCard = () => {
      const filteredData = getFilteredData();

      return (
        <Card
          title={
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Button
                icon={<FilterOutlined />}
                onClick={() => setIsFilterVisible(!isFilterVisible)}
                type="text"
              >
                {isFilterVisible ? "Ocultar filtros" : "Mostrar filtros"}
              </Button>
              <Badge
                count={filteredData.length}
                overflowCount={9999}
                style={{ backgroundColor: "#52c41a" }}
              />
              {processedData.length > 0 && (
                <span style={{ marginLeft: 8, color: "#8c8c8c" }}>
                  (Total sem filtros: {processedData.length})
                </span>
              )}
            </div>
          }
          style={{ marginBottom: 16, marginTop: 20 }}
        >
          {isFilterVisible && (
            <Form form={form} layout="vertical" style={{ width: "100%" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                <Form.Item
                  label="Tamanho do Container"
                  style={{ marginBottom: "24px" }}
                >
                  <Select
                    placeholder="Selecione o tamanho"
                    style={{ width: "100%" }}
                    mode="multiple"
                    allowClear
                    value={containerSizeFilter}
                    onChange={(value) => setContainerSizeFilter(value)}
                    options={[
                      { value: "20", label: "20'" },
                      { value: "40", label: "40'" },
                    ]}
                  />
                </Form.Item>
                <Form.Item label="Armador" style={{ marginBottom: "24px" }}>
                  <Select
                    placeholder="Selecione o armador"
                    style={{ width: "100%" }}
                    mode="multiple"
                    allowClear
                    value={carrierFilter}
                    onChange={(value) => setCarrierFilter(value)}
                    options={uniqueCarriers.map((carrier) => ({
                      value: carrier,
                      label: carrier?.toUpperCase(),
                    }))}
                    maxTagCount="responsive"
                  />
                </Form.Item>
              </div>
              <Form.Item
                label="Faixa de Valor (USD)"
                style={{ marginBottom: "8px" }}
              >
                <div style={{ padding: "0 8px" }}>
                  <Slider
                    range
                    min={minMaxPrices[0]}
                    max={minMaxPrices[1]}
                    value={priceRange}
                    onChange={(value: [number, number]) => setPriceRange(value)}
                    tipFormatter={(value) => `$${value?.toLocaleString()}`}
                    style={{ width: "100%" }}
                  />
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginTop: 8,
                      color: "#666",
                    }}
                  >
                    <span>${priceRange[0].toLocaleString()}</span>
                    <span>${priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </Form.Item>
            </Form>
          )}
        </Card>
      );
    };

    return (
      <>
        <FilterCard />
        <div ref={ref}>
          <Card
            title="Lista de Fretes"
            style={{ width: "100%" }}
            extra={
              <Space>
                <Button
                  icon={<DownloadOutlined />}
                  onClick={() => exportToExcel(getFilteredData())}
                  type="primary"
                  ghost
                >
                  Exportar Excel
                </Button>
                <Button
                  icon={<DownloadOutlined />}
                  onClick={() => exportToPDF(getFilteredData())}
                  type="primary"
                  ghost
                >
                  Exportar PDF
                </Button>
              </Space>
            }
          >
            <Table<IFreight>
              dataSource={getFilteredData()}
              columns={columns}
              locale={{
                emptyText: <CustomEmpty />,
              }}
              rowKey={(record) =>
                `${record.user_id}_${record.etd}_${record.type}`
              }
              pagination={{
                pageSize: 100,
                showSizeChanger: true,
                showTotal: (total: number) => `Total de ${total} registros`,
              }}
              scroll={{ x: true }}
              loading={loading}
            />
          </Card>
        </div>
      </>
    );
  }
);

export default FreightList;
