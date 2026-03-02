import React, { useState, useEffect, useRef } from 'react'
import { Tag, Form, Input, Table, Tooltip, Typography, DatePicker, Card, Space, Layout, Pagination, Image, Col, Tabs, Collapse, Row } from 'antd'
import { message } from 'antd'
import CanvasLine from './canvasLine.tsx'
import { PlusCircleOutlined, MinusCircleOutlined } from '@ant-design/icons';
import { PlusOutlined, MinusOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { selectEncyclopediaDetail, selectSynthesisRouteList } from 'api'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { useSelector } from 'react-redux';
import { RootState } from 'store';
import { AddProductStyle } from './style';
import { log } from 'console';
import { display } from 'html2canvas/dist/types/css/property-descriptors/display';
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

const AddProduct: React.FC = () => {
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const { Title, Text } = Typography;
  const { TabPane } = Tabs;
  const [isAdd, setIsAdd] = useState(true);
  const [seeMore, setSeeMore] = useState(false);
  const [loadings, setLoadings] = useState<boolean>(false);
  const { Panel } = Collapse;
  const location = useLocation();
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const { Paragraph } = Typography;
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [activeKey, setActiveKey] = useState([]);
  const [msdsData, setmsdsData] = useState([]);
  const [rawMaterialList, setrawMaterialList] = useState([]);
  const [compositioList, setcompositioList] = useState([]);
  const [reactionDescriptionList, setreactionDescriptionList] = useState([]);
  const [molName, setmolName] = useState([]);
  const [viewMore, setViewMore] = useState(true);  // 默认展开
  const toggleView = () => {
    setViewMore((prev) => !prev);  // 切换当前项的展开/收起状态
  };
  const toggleSeeMore = () => {
    setSeeMore(!seeMore);
  };
  const styles = {
    box: {
      border: '1px solid #e4e7ed',
      borderBottom: 'none'
    },
    container: {
      display: 'flex',
      borderBottom: '1px solid #e4e7ed',

    },
    label: {
      minWidth: '250px',
      height: '40px',
      background: '#f5f7fa',
      borderright: '1px solid #e4e7ed',
      borderLeft: '1px solid #e4e7ed',
      lineHeight: '40px',
      textAlign: 'center',
      display: 'inlineblock',
      paddingRight: '12px',
      fontWeight: 700,
    },
    value: {
      height: '40px',
      background: '#fff',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      lineHeight: '40px',
      paddingLeft: '14px',
      textOverflow: 'ellipsis',
      display: 'inlineblock',
    },
  };

  const [id, setId] = useState<string>('');
  const [tagsList, setSkuList] = useState([]);
  let navigator = useNavigate()
  const [data, setData] = useState<any>(null);
  let idCode = searchParams && searchParams.get('id') ? searchParams.get('id').toString() : '';
  let path = searchParams && searchParams.get('path') ? searchParams.get('path').toString() : '';
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  let timeout: ReturnType<typeof setTimeout> | null;
  const columns = [
    {
      title: 'Reaction Description',
      dataIndex: 'reactionDescription',
      key: 'reactionDescription',
      align: 'center',
    },
    {
      title: 'Reference',
      dataIndex: 'referenceVO',
      key: 'referenceVO',
      render: (referenceVO) => (
        referenceVO ? (
          <div>
            <div className="journal df">
              <span className="reference">Literature:</span> {referenceVO.literature || ''}
            </div>
            <div className="journal df">
              <span className="reference">Fromx:</span> {referenceVO.fromx}
            </div>
            <div className="journal df">
              <span className="reference">Authors:</span> {referenceVO.authors}
            </div>
          </div>
        ) : (
          <div>-</div>
        )
      ),
      align: 'left',
      width: 300,
    },
  ];
  const sectionRefs = {
    '简介': useRef(null),
    '基础信息': useRef(null),
    '物化性质': useRef(null),
    '安全信息': useRef(null),
    'MSDS': useRef(null),
    '合成路线': useRef(null),
    '上下游产品': useRef(null)
  };
  const [pageData, setpageDataList] = useState([]);
  const [activeTab, setActiveTab] = useState('0');  // 当前选中的 Tab
  const [currentIndex, setCurrentIndex] = useState(0); // 当前 Carousel 索引
  const [pageNumber, setPageNumber] = useState(1);  // 当前页码
  const [pageSize, setPageSize] = useState(10);     // 每页条数
  const [totalSize, setTotalSize] = useState(0);      // 总条数                         // 总数据条数，假设为100

  const handleSizeChange = (current, size) => {
    console.log(`每页 ${size} 条`);
    setPageSize(size);  // 更新每页显示条数
  };

  const handleCurrentChange = (page) => {
    console.log(`当前页: ${page}`);
    setPageNumber(page);  // 更新当前页码
  };

  const fetchData = (pageNumber, pageSize) => {
    // 调用接口获取数据
    const { casNo } = location.state || {};

    selectSynthesisRouteList({ casNo, pageNumber, pageSize }).then(res => {
      setpageDataList(res.pageData);  // 更新数据
    }).catch(error => {
      console.error(error);  // 错误处理
    });
  };
  // 处理左右箭头点击的逻辑
  const handleLeft = () => {
    setCurrentIndex(currentIndex - 1);
  };
  const handleTabChange = (key) => {
    setActiveTab(key);
    const tabName = tagsList[Number(key)];  // 获取选中的标签名
    if (sectionRefs[tabName]) {
      sectionRefs[tabName].current.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };


  const handleChange = (key) => {
    setActiveKey(key);
  };
  const handleRight = () => {
    setCurrentIndex(currentIndex + 1);
  };
  const options: any = [];
  const onChangeTabs = (key, e) => {
    e.preventDefault();
    // 其他逻辑...
  };
  useEffect(() => {
    selectEncyclopeDetail()
    selectSyntheRouteList()
    const { molName } = location.state || {};
    console.log(location, 'molName');

    setmolName(molName)
  }, []);  // 
  const selectEncyclopeDetail = (productName: string) => {

    // 获取传递的状态
    const { id } = location.state || {};

    try {
      selectEncyclopediaDetail({ id, productName }).then(res => {
        if (res) {
          setData(res);
          setmsdsData(res.msds)
          setSkuList(res.labelList)
        } else {
          setData({});  // 返回空对象，防止解构时报错
        }
      })
    } catch (error) {
    }
  }
  const selectSyntheRouteList = () => {
    // 获取传递的状态
    const { casNo, pageNumber, pageSize } = location.state || {};

    try {
      selectSynthesisRouteList({ casNo, pageNumber: 1, pageSize: 10 }).then(res => {
        setpageDataList(res.pageData)
        setTotalSize(res.totalSize);    // 设置总条数
      })
    } catch (error) {
    }
  }
  const goDetailList = (molName: string) => {
    const { id } = location.state || {};
    navigate('/compound', { state: { molName, id } });
  }
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const { basicInfo, formulaUrl, safelyInfo, properties, downstreamProduct, precursorProduct, precursorTotalProductNum, suppliersChinaNum, productsNum, description } = data || {};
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
        <Col span={6}>
          <Card bordered={false}>
            <div
              style={{
                width: '200px',
                height: '200px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden', // 防止图片溢出
                border: '1px solid #ebeef5',
                borderRadius: '16px'
              }}
            >
              <Image
                src={formulaUrl || 'https://chemcloud-1304660855.cos.ap-shanghai.myqcloud.com/cust/202407151110030088.png'}
                alt={chemicalName}
                title={chemicalName}
                preview={false}
                style={{
                  objectFit: 'contain', // 保持图片比例，确保图片不会被拉伸
                  maxWidth: '100%', // 防止图片超出容器
                  maxHeight: '100%' // 防止图片超出容器
                }}
              />
            </div>
          </Card>
        </Col>

        <Col span={16}>
          <Card bordered={false} >
            <h1 className='productName'>{chemicalName}</h1>

            <Row gutter={[16, 16]} >
              <Col span={8}>
                <Text style={{ color: '#909399' }}>CAS No:</Text>
                <Text>{casNo || '-'}</Text>
              </Col>
              <Col span={14} >
                <Text style={{ color: '#909399' }}>Formula:</Text>
                <Text>{molecularFormula}</Text>
              </Col>
              <Col span={8}>
                <Text style={{ color: '#909399' }}>Molecular Weight:</Text>
                <Text>{molecularWeight}</Text>
              </Col>
              <Col span={14}>
                <Text style={{ color: '#909399' }}>Suppliers:</Text>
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
              {tagsList?.map((item, index) => (
                <TabPane tab={item} key={String(index)}>
                </TabPane>
              ))}
            </Tabs>
          </div>

          {/* 如果需要使用 Carousel，可以在这里插入 */}
        </div>
      </div>
      <div>
        {/* 条件渲染：如果 tagsList 包含 '简介' 则渲染该 div */}
        {tagsList?.includes('简介') && (
          <Card id="Description" bordered={false} ref={sectionRefs['简介']} title={<Title level={5} ref={sectionRefs['简介']}>简介</Title>}>
            <Paragraph className="DescriptionSize">
              <span dangerouslySetInnerHTML={{ __html: description || '-' }} />
            </Paragraph>
          </Card>
        )}
      </div>
      {/*  基础信息 */}
      <div>
        {tagsList?.includes('基础信息') && (
          <Card id="BasicInfo" title={<Title level={5} ref={sectionRefs['基础信息']}>基础信息</Title>} bordered={false}>
            <div style={styles.box}>
              <div style={styles.container}>
                <Text strong style={styles.label}>化合物中文名称：</Text>
                <Text style={styles.value}>{basicInfo?.nameCn || '-'}</Text>
              </div>
              <div style={styles.container}>
                <Text strong style={styles.label}>中文别名：</Text>
                <Tooltip title={basicInfo?.synonymsCn || '-'}>
                  <Text style={styles.value}>
                    {basicInfo?.synonymsCn || '-'}
                  </Text>
                </Tooltip>
              </div>
              <div style={styles.container}>
                <Text strong style={styles.label}>英文别名：</Text>
                <Tooltip title={basicInfo?.synonyms || '-'}>
                  <Text style={styles.value}>{basicInfo?.synonyms || '-'}</Text>
                </Tooltip>
              </div>

              <div style={styles.container}>
                <Text strong style={styles.label}>CAS No.：</Text>
                <Text style={styles.value}>{basicInfo?.casNo || '-'}</Text>
              </div>

              <div style={styles.container}>
                <Text strong style={styles.label}>分子式：</Text>
                <Text style={styles.value}>{basicInfo?.molecularFormula || '-'}</Text>
              </div>

              <div style={styles.container}>
                <Text strong style={styles.label}>分子量：</Text>
                <Text style={styles.value}>{basicInfo?.molecularWeight || '-'}</Text>
              </div>

              <div style={styles.container}>
                <Text strong style={styles.label}>PSA：</Text>
                <Text style={styles.value}>{basicInfo?.psa || '-'}</Text>
              </div>

              <div style={styles.container}>
                <Text strong style={styles.label}>LogP：</Text>
                <Text style={styles.value}>{basicInfo?.logP || '-'}</Text>
              </div>
            </div>

          </Card>
        )}
      </div>
      {/*  物化信息 */}
      <div>
        {tagsList?.includes('物化性质') && (
          <Card id="BasicInfo" title={<Title level={5} ref={sectionRefs['物化性质']}>物化性质</Title>} bordered={false}>
            <div style={styles.box}>
              <div style={styles.container}>
                {/* 化合物中文名称 */}
                <Text strong style={styles.label}>外观与性状</Text>
                <Text style={styles.value}>{properties?.appearancePhysicalState || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* Synonyms */}
                <Text strong style={styles.label}>折射率</Text>
                <Text style={styles.value}>{properties?.refractiveIndex || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* CAS No. */}
                <Text strong style={styles.label}>凝固点</Text>
                <Text style={styles.value}>{properties?.freezingPoint || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* 分子式 */}
                <Text strong style={styles.label}>闪点</Text>
                <Text style={styles.value}>{properties?.flashPoint || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* 熔点 */}
                <Text strong style={styles.label}>熔点</Text>
                <Text style={styles.value}>{properties?.meltingPoint || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* PSA */}
                <Text strong style={styles.label}>稳定性</Text>
                <Tooltip title={properties?.stability || '-'}>
                  <Text style={styles.value}>{properties?.stability || '-'}</Text>
                </Tooltip>
              </div>

              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>蒸气压</Text>
                <Text style={styles.value}>{properties?.vaporPressure || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>密度</Text>
                <Text style={styles.value}>{properties?.density || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>水溶解性</Text>
                <Text style={styles.value}>{properties?.waterSolubility || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>沸点</Text>
                <Text style={styles.value}>{properties?.boilingPoint || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>储存条件</Text>
                <Text style={styles.value}>{properties?.storageCondition || '-'}</Text>
              </div>
            </div>
          </Card>
        )}
      </div>
      <div>
        {tagsList?.includes('安全信息') && (
          <Card id="BasicInfo" title={<Title level={5} ref={sectionRefs['安全信息']}>安全信息</Title>} bordered={false}>
            <div style={styles.box}>
              <div style={styles.container}>
                {/* 化合物中文名称 */}
                <Text strong style={styles.label}>RTECS</Text>
                <Text style={styles.value}>{safelyInfo?.rtecs || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* Synonyms */}
                <Text strong style={styles.label}>危险等级</Text>
                <Text style={styles.value}>{safelyInfo?.hazardClass || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* CAS No. */}
                <Text strong style={styles.label}>安全声明</Text>
                <Text style={styles.value}>{safelyInfo?.safetyStatements || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* 分子式 */}
                <Text strong style={styles.label}>海关编码</Text>
                <Text style={styles.value}>{safelyInfo?.hsCode || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* 分子量 */}
                <Text strong style={styles.label}>WGK Germany</Text>
                <Text style={styles.value}>{safelyInfo?.wgkGermany || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* PSA */}
                <Text strong style={styles.label}>危险物分类</Text>
                <Text style={styles.value}>{properties?.packingGroup || '-'}</Text>
              </div>

              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>危险品运输编码</Text>
                <Text style={styles.value}>{properties?.ridadr || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>危险类别码</Text>
                <Text style={styles.value}>{properties?.riskStatements || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>危险品标志</Text>
                <Text style={styles.value}>{properties?.hazardCodes || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>危险性防范说明</Text>
                <Text style={styles.value}>{properties?.cautionStatement || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>危险性描述</Text>
                <Text style={styles.value}>{properties?.hazardDeclaration || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>危险标志</Text>
                <Text style={styles.value}>{properties?.symbol || '-'}</Text>
              </div>
              <div style={styles.container}>
                {/* LogP */}
                <Text strong style={styles.label}>信号词</Text>
                <Text style={styles.value}>{properties?.signalWord || '-'}</Text>
              </div>
            </div>
          </Card>
        )}
        {tagsList?.includes('MSDS') && (
          <Card id="BasicInfo" title={<Title level={5} ref={sectionRefs['MSDS']}>MSDS</Title>} bordered={false}>
            <div className="collapseCenter">
              <Collapse
                activeKey={activeKey}
                accordion
                onChange={handleChange}
              >
                {msdsData?.map((item, index) => (
                  <Panel header={item.title} key={index + 1}>
                    <div
                      className="encyclopediaDescInfo"
                      dangerouslySetInnerHTML={{ __html: item.enContent }}
                    />
                  </Panel>
                ))}
              </Collapse>
            </div>
          </Card>
        )}
        {tagsList?.includes('合成路线') && (
          <Card id="BasicInfo" title={<Title level={5} ref={sectionRefs['合成路线']}>合成路线</Title>} bordered={false}>
            <>  <h5 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              Synthesis Route
              <div>
                Total <span style={{ margin: '0 6px' }}>{totalSize}</span> synthetic routes
              </div>
            </h5>
            </>
            {pageData?.map((itemData, index) => (
              <div key={index} style={{ marginTop: '20px' }}>
                <Row >
                  <Col style={{ display: 'flex' }}>
                    {itemData.rawMaterialList.map((items, indexs) => (
                      <div key={`${indexs}-s`} style={{ textAlign: 'left', padding: '0 15px', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                        {/* 图片区域 */}
                        <div style={{ width: '97px', height: '97px', border: '1px solid #ddd', backgroundColor: '#fff', marginBottom: '10px', position: 'relative' }}>
                          <Image
                            width={95}
                            height={95}
                            src={items.structuralFormulaPicture || 'img_placeholder.png'}
                            alt=""
                            preview={false}
                          />

                          {/* 右侧的加号，仅在非最后一个元素时显示 */}
                          {indexs !== itemData.rawMaterialList.length - 1 && (
                            <span style={{
                              fontSize: '24px',
                              fontWeight: 'bold',
                              position: 'absolute',
                              right: '-20px',  // 控制加号的位置
                              top: '50%',      // 垂直居中
                              transform: 'translateY(-50%)'
                            }}>+</span>
                          )}
                        </div>

                        {/* 图片下方的文本信息 */}
                        <p style={{ marginBottom: '5px' }}>{items.cas}</p>
                        <Tooltip title={items.nameEn}>
                          <p style={{ color: '#555', fontWeight: '700', fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '97px' }}>
                            {items.nameEn}
                          </p>
                        </Tooltip>
                      </div>
                    ))}
                  </Col>


                  {/* Arrow */}
                  <Col
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      flex: '0 0 10px',  // Fixed width for arrow column
                      margin: '0 20px 80px 20px' // Arrow spacing to the left
                    }}
                  >
                    <ArrowRightOutlined style={{ fontSize: '60px', color: '#000' }} />
                  </Col>

                  {/* Composition List */}
                  <Col style={{ display: 'flex', flex: '1', alignItems: 'flex-start' }}>
                    {itemData.compositioList.map((itemi, indexi) => (
                      <div key={`${indexi}-b`} style={{ textAlign: 'left', padding: '0 15px' }}>
                        <div style={{ width: '97px', height: '97px', border: '1px solid #ddd', backgroundColor: '#fff', marginBottom: '10px' }}>
                          <Image
                            width={95}
                            height={95}
                            src={itemi.structuralFormulaPicture || 'img_placeholder.png'}
                            alt=""
                            preview={false}
                          />
                        </div>
                        <p style={{ marginBottom: '5px' }}>{itemi.cas}</p>
                        <Tooltip title={itemi.nameEn}>
                          <p style={{ color: '#555', fontWeight: '700', fontSize: '14px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '97px' }}>{itemi.nameEn}</p>
                        </Tooltip>
                        {indexi !== itemData.compositioList.length - 1 && (
                          <i
                            style={{
                              margin: '0 5px',
                              display: 'inline-block',
                              width: '55px',
                              height: '30px',
                              backgroundImage: 'url(add_icon.png)',
                              backgroundPosition: '-73px -346px',
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </Col>
                </Row>

                < div >
                  <div>
                    {/* 如果有reactionDescriptionList数据 */}
                    {itemData.reactionDescriptionList && itemData.reactionDescriptionList.length > 0 && (
                      <div>
                        {/* 根据viewMore的值来控制表格显示 */}
                        {viewMore && (
                          <Table
                            dataSource={itemData.reactionDescriptionList}
                            columns={columns}
                            bordered
                            pagination={false}
                            rowClassName="tableHead"
                            style={{ width: '100%', marginTop: 10 }}
                            showHeader
                            scroll={{ y: 500 }}
                            headerClassName="tableHead"
                            rowKey="reactionDescription"
                            components={{
                              header: {
                                cell: (props) => <th {...props} style={{ background: '#F8F8F8', color: '#181818', fontSize: '14px', fontWeight: '700' }} />,
                              },
                            }}
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            ))}
            {pageData
              .length > 0 && < div style={{ marginTop: '20px' }}>
                <Pagination
                  pageSize={pageSize}
                  total={totalSize}
                  onChange={(page) => {
                    handleCurrentChange(page);
                    fetchData(page, pageSize);  // 更新数据
                  }}
                  showTotal={(total) => `共 ${total} 条`}
                />
              </div>}
          </Card >
        )
        }
        {
          tagsList?.includes('上下游产品') && (
            <Card id="BasicInfo" title={<Title level={5} ref={sectionRefs['上下游产品']}>上下游产品</Title>} bordered={false} style={{ padding: 0 }}>
              <div className="bigboxheight">
                <div className={`box ${precursorProduct && precursorProduct.length === 0 ? 'leftSide' : ''}`}>
                  {/* 左列：precursorProduct */}
                  <div className="col left">
                    {precursorProduct?.map((UpIitem, indexUp) => (
                      <div className="item" key={indexUp} onClick={() => goDetailList(UpIitem.molName)}>
                        <span className="productVOName">{UpIitem.molName}</span>
                      </div>
                    ))}
                  </div>

                  {/* 中列：当前项 */}
                  <div className="col mid">
                    <div className="item">
                      <span className="productVOName">{molName}</span>
                    </div>
                    <CanvasLine
                      canvasId={`canvas${id}`}
                      leftNum={precursorProduct.length}
                      rightNum={downstreamProduct.length}
                    />
                  </div>

                  {/* 右列：downstreamProduct */}
                  <div className="col right">
                    {downstreamProduct?.map((DowIitem, indexDow) => (
                      <div className="item" key={indexDow} onClick={() => goDetailList(DowIitem.molName)}>
                        <span className="productVOName">{DowIitem.molName}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          )
        }
      </div >
    </AddProductStyle >
  )
}

export default AddProduct