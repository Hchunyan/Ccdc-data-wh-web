import React, { useState, useEffect } from 'react'
import { Tag, Form, Input, Typography, DatePicker, Card, Layout, Image, Col, Tabs, Button, Carousel, Row } from 'antd'
import { message } from 'antd'

import { selectEncyclopediaDetail } from 'api'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { useSelector } from 'react-redux';
import { RootState } from 'store';
import { AddProductStyle } from './style';
const { RangePicker } = DatePicker;
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
type CityName = keyof typeof cityData;
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};

const stylecontacts: React.CSSProperties = {
  textAlign: "left",
};
const labelStyle: any = {
  width: '30%',

};
const contactsName: React.CSSProperties = {
  position: 'relative',
  top: '5px',
  display: 'inline-block',
  marginRight: '10px',
  width: '4px',
  height: '20px',
  background: '#408ae2',
  fontSize: '16px'
};


const AddProduct: React.FC = () => {
  // const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const { Title, Text } = Typography;
  const { TabPane } = Tabs;
  const [isAdd, setIsAdd] = useState(true);
  const [loadings, setLoadings] = useState<boolean>(false);
  const location = useLocation();
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [id, setId] = useState<string>('');
  const [tagsList, setSkuList] = useState(['简介', '基础信息', '物化性质', '安全信息', 'MSDS', '合成路线', '上下游产品']);
  let navigator = useNavigate()
  const [data, setData] = useState<any>(null);
  let idCode = searchParams && searchParams.get('id') ? searchParams.get('id').toString() : '';
  let path = searchParams && searchParams.get('path') ? searchParams.get('path').toString() : '';
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  let timeout: ReturnType<typeof setTimeout> | null;
  const setItems = [
    {
      label: (
        <span>
          <a href="#information1">概况</a>
        </span>
      ),
      key: '1',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information2">简介</a>
        </span>
      ),
      key: '2',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information3">基础信息</a>
        </span>
      ),
      key: '3',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information4">物化性质</a>
        </span>
      ),
      key: '4',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information5">安全信息</a>
        </span>
      ),
      key: '5',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information6">MSDS</a>
        </span>
      ),
      key: '6',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information7">合成路线</a>
        </span>
      ),
      key: '7',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information8">上下游产品</a>
        </span>
      ),
      key: '8',
      children: '',
    }
  ];
  const [activeTab, setActiveTab] = useState('0');  // 当前选中的 Tab
  const [currentIndex, setCurrentIndex] = useState(0); // 当前 Carousel 索引

  // 处理点击标签的事件
  const handleTabChange = (key) => {
    setActiveTab(key);
  };

  // 处理左右箭头点击的逻辑
  const handleLeft = () => {
    setCurrentIndex(currentIndex - 1);
  };

  const handleRight = () => {
    setCurrentIndex(currentIndex + 1);
  };
  const options: any = [];
  const onChangeTabs = (key, e) => {
    e.preventDefault();
    // 其他逻辑...
  };
  useEffect(() => { selectEncyclopeDetail() }, []);  // 
  const selectEncyclopeDetail = () => {

    // 获取传递的状态
    const { id } = location.state || {};

    try {
      selectEncyclopediaDetail({ id }).then(res => {
        if (res) {
          setData(res);
        } else {
          setData({});  // 返回空对象，防止解构时报错
        }
      })
    } catch (error) {
    }
  }
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const { basicInfo, formulaUrl, precursorTotalProductNum, suppliersChinaNum, productsNum, description } = data || {};
  console.log(basicInfo, 'basicInfo');

  const chemicalName = basicInfo?.chemicalName || '';
  const casNo = basicInfo?.casNo || '-';
  const molecularFormula = basicInfo?.molecularFormula || '-';
  const molecularWeight = basicInfo?.molecularWeight || '-';
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 5 }, wrapperCol: { span: 8 } } : null;
  return (
    <AddProductStyle className='TeamManagementOverview'>
      <Row gutter={24} className="product-detail">
        <Col span={8}>
          <Card bordered={false} bodyStyle={{ padding: 0 }}>
            <Image
              src={formulaUrl || 'https://chemcloud-1304660855.cos.ap-shanghai.myqcloud.com/cust/202407151110030088.png'}
              alt={chemicalName}
              title={chemicalName}
              style={{ width: '100%' }}
              preview={{ visible: false }} // Optionally set preview to false if you don't need image preview
            />
          </Card>
        </Col>

        <Col span={16}>
          <Card bordered={false} bodyStyle={{ padding: '24px' }}>
            <Title level={3} title={chemicalName}>
              {chemicalName}
            </Title>

            <Row gutter={[16, 16]} className="product-info">
              <Col span={12}>
                <Text strong>CAS No:</Text>
                <Text>{casNo}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Formula:</Text>
                <Text>{molecularFormula}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Molecular Weight:</Text>
                <Text>{molecularWeight}</Text>
              </Col>
              <Col span={12}>
                <Text strong>Suppliers:</Text>
                <Text>
                  All <Tag>{precursorTotalProductNum || 0}</Tag>
                </Text>
                <Text>
                  China Suppliers <Tag>{suppliersChinaNum || 0}</Tag>
                </Text>
                <Text>
                  Products <Tag>{productsNum || 0}</Tag>
                </Text>
              </Col>
            </Row>

            {/* Optionally, you can add a 'Contact Supplier' button here */}
            {/* <a href="#RequestForQuatation">
            <Button type="primary">Contact Supplier</Button>
          </a> */}
          </Card>
        </Col>
      </Row>
      <div>
        <div className="searchresultRightDetail">
          {/* 标签部分 */}
          <div className="tabsBox">
            <Tabs activeKey={activeTab} onChange={handleTabChange} tabPosition="top">
              {tagsList.map((item, index) => (
                <TabPane tab={item} key={String(index)}>
                  {activeTab === String(index) && (
                    <>
                      {item === 'Description' && (
                        <div className="ProductDetailsInfo" id="Description">
                          <h5>Description</h5>
                          <p className="DescriptionSize">{selectHomeGoodsDetail.description}</p>
                        </div>
                      )}
                      {/* 其他标签的内容可以在这里根据需要增加 */}
                    </>
                  )}
                </TabPane>
              ))}
            </Tabs>
          </div>

          {/* 如果需要使用 Carousel，可以在这里插入 */}
        </div>
      </div>
      <div>
        {tagsList.includes('简介') ? (
          <div className="ProductDetailsInfo" id="Description">
            <h5>简介</h5>
            <p className="DescriptionSize">
              {description || 'No description available'}
            </p>
          </div>
        ) : (
          <p>No description available</p>  // 如果没有包含 'Description'，显示这个内容
        )}
      </div>
      <div>
        {/* 条件渲染：如果 tagsList 包含 'Basic Info' 则渲染该 div */}
        {tagsList.includes('基础信息') && (
          <div className="ProductDetailsInfo" id="BasicInfo">
            <h5>{ }</h5>
            <div className="ProductInfoCenter">
              {/* Chemical Name */}
              <div className="InfoName flex">
                <span className="labelLeftSp">化合物中文名称</span>
                <span className="goodsCHuang">
                  {basicInfo?.chemicalName}
                </span>
              </div>

              {/* Synonyms */}
              <div className="InfoName flex">
                <span className="labelLeftSp">Synonyms</span>
                <span className="goodsCHuang" >
                  {basicInfo?.Synonyms}
                </span>
              </div>

              {/* CAS No. */}
              <div className="InfoName flex">
                <span className="labelLeftSp">CAS No.</span>
                <span className="goodsCHuang">
                  {basicInfo?.casNo}
                </span>
              </div>

              {/* Molecular Formula */}
              <div className="InfoName flex">
                <span className="labelLeftSp">分子式</span>
                <span className="goodsCHuang">

                </span>
              </div>

              {/* Molecular Weight */}
              <div className="InfoName flex">
                <span className="labelLeftSp">分子量</span>
                <span className="goodsCHuang">

                </span>
              </div>

              {/* PSA */}
              <div className="InfoName flex">
                <span className="labelLeftSp">PSA</span>
                <span className="goodsCHuang">

                </span>
              </div>

              {/* LogP */}
              <div className="InfoName flex">
                <span className="labelLeftSp">LogP</span>
                <span className="goodsCHuang">

                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </AddProductStyle>
  )
}

export default AddProduct