import React from 'react';
import { Table, Tag, Card, Empty, Skeleton , Image} from 'antd';
import type { ColumnsType } from 'antd/es/table';


interface Schedule {
  from: string;
  to: string;
  type: string;
  schedules: string[];
}

interface ShippingTableProps {
  data: Schedule[];
}

const CustomEmpty: React.FC = () => (
  <Empty
    image={Empty.PRESENTED_IMAGE_SIMPLE}
    description="Sem registros"
  />
);

const isNullOrUndefined = (value: any): boolean => {
  return value === null || value === undefined || value === "";
};


const renderType = (value: string | null | undefined) => {
  if (isNullOrUndefined(value)) {
    return <Skeleton.Button active size="small" style={{ width: "60px" }} />;
  }

  const typeValue = value.toLowerCase();
  if (typeValue === "msc") {
    return (
      <div className="flex items-center gap-2">
        <Image
          src={`/imagens/armadores/Msc.png`}
          alt="MSC Logo"
          preview={false}
          width={50}
          style={{ objectFit: "contain" }}
        />
        <span>{value.toUpperCase()}</span>
      </div>
    );
  }

  if (typeValue === "hapag") {
    return (
      <div className="flex items-center gap-2">
        <Image
          src={`/imagens/armadores/hapag.png`}
          alt="Happag Logo"
          preview={false}
          style={{
            objectFit: "contain",
            width: "100%",
            maxWidth: "50px",
            height: "auto",
          }}
        />
        <span>{value.toUpperCase()}</span>
      </div>
    );
  }

  return value.toUpperCase();
};

const ShippingTable: React.FC<ShippingTableProps> = ({ data }) => {
  const columns: ColumnsType<Schedule> = [
    {
      title: 'Armador',
      dataIndex: 'type',
      key: 'type',
      render: renderType
    },
    {
      title: 'Origem',
      dataIndex: 'from',
      key: 'from',
    },
    {
      title: 'Destino',
      dataIndex: 'to',
      key: 'to',
    },

    {
      title: 'Datas de agendas proximas ',
      dataIndex: 'schedules',
      key: 'schedules',
      render: (schedules: string[]) => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {schedules.map((date, index) => (
            <Tag 
              key={index}
              color="blue"
              style={{ 
                margin: 0,
                padding: '4px 8px',
                borderRadius: '4px'
              }}
            >
              {date}
            </Tag>
          ))}
        </div>
      )
    }
  ];

  return (
    <Card 
      title="Agenda de fretes próximos" 
      style={{ 
        marginTop: "40px" ,
        width: '100%',
        borderRadius: '8px',
        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)'
      }}
      headStyle={{
        backgroundColor: '#f5f5f5',
        borderTopLeftRadius: '8px',
        borderTopRightRadius: '8px',
        fontWeight: 'bold'
      }}
    >
      <Table<Schedule>
        columns={columns} 
        dataSource={data.map((item, index) => ({
          ...item,
          key: index.toString()
        }))}
        pagination={false}
        bordered
        locale={{ 
          emptyText: <CustomEmpty />
        }}
        style={{
          background: '#fff'
        }}
      />
    </Card>
  );
};

export default ShippingTable;