import { useEffect, useState } from 'react';
import { Layout, Table, Card, Statistic, Row, Col, Tag, Select, message } from 'antd';
import axios from 'axios';
import { ShoppingCartOutlined, InboxOutlined } from '@ant-design/icons';

const { Header, Content } = Layout;
const API_URL = 'http://127.0.0.1:5000/api';

export default function App() {
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalProducts: 0, totalMandiRecords: 0 });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [ordersRes, statsRes] = await Promise.all([
        axios.get(`${API_URL}/orders`),
        axios.get(`${API_URL}/admin/stats`)
      ]);
      setOrders(ordersRes.data.data);
      setStats(statsRes.data.data);
    } catch (err) {
      console.error(err);
      message.error('Failed to load data. Is backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000); // Auto refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const columns = [
    {
      title: 'Order ID',
      dataIndex: '_id',
      key: '_id',
      render: (text: string) => <span className="font-mono text-xs">{text.slice(-6).toUpperCase()}</span>,
    },
    {
      title: 'Items',
      dataIndex: 'items',
      key: 'items',
      render: (items: any[]) => <span>{items.reduce((acc, i) => acc + i.quantity, 0)} items</span>,
    },
    {
      title: 'Total Amount',
      dataIndex: 'totalAmount',
      key: 'totalAmount',
      render: (amount: number) => <b>₹{amount}</b>,
    },
    {
      title: 'Payment',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
      render: (method: string) => <Tag color={method === 'upi' ? 'blue' : 'green'}>{method.toUpperCase()}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: any) => (
        <Select 
          value={status} 
          style={{ width: 140 }}
          onChange={async (newStatus) => {
            try {
              await axios.patch(`${API_URL}/orders/${record._id}/status`, { status: newStatus });
              message.success('Status updated!');
              fetchData(); // Refresh
            } catch (err) {
              message.error('Failed to update status');
            }
          }}
          options={[
            { value: 'pending', label: <Tag color="warning">PENDING</Tag> },
            { value: 'packed', label: <Tag color="processing">PACKED</Tag> },
            { value: 'out-for-delivery', label: <Tag color="blue">OUT FOR DELIVERY</Tag> },
            { value: 'delivered', label: <Tag color="success">DELIVERED</Tag> },
          ]}
        />
      ),
    },
    {
      title: 'Time',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleTimeString(),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center', borderBottom: '1px solid #f0f0f0' }}>
        <h1 style={{ color: '#1677ff', margin: 0, fontSize: '20px', fontWeight: 'bold' }}>MandiGrocer Admin</h1>
      </Header>
      <Content style={{ padding: '24px' }}>
        <Row gutter={16} style={{ marginBottom: 24 }}>
          <Col span={12}>
            <Card>
              <Statistic title="Live Mandi Records" value={stats.totalMandiRecords} prefix={<InboxOutlined />} />
            </Card>
          </Col>
          <Col span={12}>
            <Card>
              <Statistic title="Total Orders Received" value={orders.length} prefix={<ShoppingCartOutlined />} />
            </Card>
          </Col>
        </Row>
        
        <Card title="Recent Orders" bordered={false}>
          <Table 
            dataSource={orders} 
            columns={columns} 
            rowKey="_id" 
            loading={loading}
            pagination={{ pageSize: 10 }}
          />
        </Card>
      </Content>
    </Layout>
  );
}