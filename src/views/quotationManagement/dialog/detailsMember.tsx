import React, { useState, useEffect } from 'react'
import { Modal, Button, Form, Drawer, Input, Tabs, Select, Layout, Space, Col, Table, Row } from 'antd'
import { message } from 'antd'
import { apiEnableMember, apiDisableMember, apiSelectQuotaDetail, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditAccountRequest, ITeammembersReportItem } from 'model';
import type { DrawerProps } from 'antd/es/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import type { ColumnsType } from 'antd/es/table';
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
const provinceData = ['Zhejiang', 'Jiangsu'];
const cityData = {
  Zhejiang: ['Hangzhou', 'Ningbo', 'Wenzhou'],
  Jiangsu: ['Nanjing', 'Suzhou', 'Zhenjiang'],
};
type LayoutType = Parameters<typeof Form>[0]['layout'];
const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  console.log('Change:', e.target.value);
};
type CityName = keyof typeof cityData;
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
interface DataType {
  key: React.Key;
  inquiryMasterId?: string;
  deliveryMethod?: string;
  inquiryPacking?: string;
  inquirySpecRequirements?: string;
  purchaseQty?: string;
  hazardousChemicals?: string;
  sensitiveWords?: string;
  cas?: string;
  goodsPrice?: string;
}
interface DataTypeTo {
  key: React.Key;
  supplierCompany?: string;
  inquriyProductName?: string;
  quotaQty?: string;
  quotaSpecifications?: string;
  quotaPacking?: string;
  goodsPrice?: string;
  quotaDate?: string;
  quotaEndDate?: string;
  payStatus?: string;
  quotaStatus?: string;
  cas?: string;
};
interface FormProps {
  visibleDetails?: boolean
  visible?: boolean
  detailsData?: IQuotationReportItem
  onCreate: () => void
  onCancel?: () => void
  onCancelEdit: (e: any) => void
  companyId: string,
  teamId: string,
}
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
const contactsName2: React.CSSProperties = {
  position: 'relative',
  top: '3px',
  display: 'inline-block',
  marginRight: '10px',
  width: '3px',
  height: '14px',
  background: '#408ae2',
  fontSize: '16px'
};
const stylecontacts: React.CSSProperties = {
  textAlign: 'left',
  // minHeight: 120,
  // lineHeight: '120px',
  // color: '#fff',
  // backgroundColor: '#108ee9',
};
const labelStyle: any = {
  width: '30%',
};
const QuotationDetailsMember: React.FC<FormProps> = (props: FormProps) => {
  const { visibleDetails, onCancel, onCreate, onCancelEdit, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const [userSelect, setUserSelect] = useState([]);
  const [cities, setCities] = useState(cityData[provinceData[0] as CityName]);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [secondCity, setSecondCity] = useState(cityData[provinceData[0] as CityName][0]);
  const [teamDetail, setTeamDetail] = useState({} as IQuotationReportItem);
  const handleProvinceChange = (value: CityName) => {
    setCities(cityData[value]);
    setSecondCity(cityData[value][0]);
  };
  const selectRow = (record) => {
    console.log(record)
    // const selectedRowKeys = [...this.state.selectedRowKeys];
    // if (selectedRowKeys.indexOf(record.key) >= 0) {
    //   selectedRowKeys.splice(selectedRowKeys.indexOf(record.key), 1);
    // } else {
    //   selectedRowKeys.push(record.key);
    // }
    // this.setState({ selectedRowKeys });
  };
  const onSelectedRowKeysChange = (selectedRowKeys) => {
    // setState({ selectedRowKeys });
  };
  const { confirm } = Modal;
  const onSecondCityChange = (value: CityName) => {
    setSecondCity(value);
  };
  const getSelectTeamDetail = (detailsData) => {
    try {
      apiSelectQuotaDetail({ id: detailsData.id }).then(res => {
        setTeamDetail(res)
      }).catch(err => {
        setLoadings(false)
        console.log(`错误代码:${err.code}, ${err.message}`)
      })
    } catch (error) {
      setLoadings(false)
    }

  };
  const data: any = [
    {
      key: '1',
      inquiryMasterId: teamDetail.inquiryMasterId,
      productName: teamDetail.productName,
      cas: teamDetail.cas,
      sensitiveWords: teamDetail.sensitiveWords,
      hazardousChemicals: teamDetail.hazardousChemicals,
      purchaseQty: teamDetail.purchaseQty,
      inquirySpecRequirements: teamDetail.inquirySpecRequirements,
      inquiryPacking: teamDetail.inquiryPacking,
      deliveryMethod: teamDetail.deliveryMethod,
    },
  ];
  const columns: ColumnsType<DataType> = [
    {
      title: "询单ID",
      align: 'center',
      dataIndex: "inquiryMasterId",
      // render: (text) => <a href="#">{text}</a>
    },
    {
      title: "询盘商品名称",
      align: 'center',
      dataIndex: "productName",
      // render: (text) => <a href="#">{text}</a>
    },
    {
      title: "CAS号",
      align: 'center',
      dataIndex: "cas"
    },
    {
      title: "是否包含敏感词",
      align: 'center',
      dataIndex: "sensitiveWords"
    },
    {
      title: "危化品级别",
      align: 'center',
      dataIndex: "hazardousChemicals",
    },
    {
      title: "数量",
      align: 'center',
      dataIndex: "purchaseQty"
    },
    {
      title: "规格要求",
      align: 'center',
      dataIndex: "inquirySpecRequirements"
    },
    {
      title: "包装要求",
      align: 'center',
      dataIndex: "inquiryPacking"
    },
    {
      title: "送货方式",
      align: 'center',
      dataIndex: "deliveryMethod"
    }
  ];
  const columns2: ColumnsType<DataTypeTo> = [
    {
      title: "供应商",
      align: 'center',
      width: 160,
      dataIndex: "supplierCompany",
    },
    {
      title: "产品名称",
      align: 'center',
      width: 120,
      dataIndex: "inquriyProductName"
    },
    {
      title: "报价数量",
      align: 'center',
      width: 120,
      dataIndex: "quotaQty"
    },
    {
      title: "规格",
      align: 'center',
      width: 120,
      dataIndex: "quotaSpecifications",
    },
    {
      title: "包装",
      align: 'center',
      width: 120,
      dataIndex: "quotaPacking"
    },
    {
      title: "商品单价",
      align: 'center',
      width: 120,
      dataIndex: "goodsPrice"
    },
    {
      title: "运费单价",
      align: 'center',
      width: 120,
      dataIndex: "freight"
    },
    {
      title: "报价日期",
      align: 'center',
      width: 120,
      dataIndex: "quotaDate"
    },
    {
      title: "报价有效期",
      align: 'center',
      width: 120,
      dataIndex: "quotaEndDate"
    },
    {
      title: "支付状态",
      align: 'center',
      width: 120,
      dataIndex: "payStatusDesc"
    },
    {
      title: "状态",
      align: 'center',
      width: 120,
      dataIndex: "quotaStatusDesc"
    }
  ];
  const data2: any = [
    {
      key: '1',
      supplierCompany: teamDetail.supplierCompany,
      inquriyProductName: teamDetail.inquriyProductName,
      quotaQty: teamDetail.quotaQty,
      freight: teamDetail.freight,
      quotaSpecifications: teamDetail.quotaSpecifications,
      quotaPacking: teamDetail.quotaPacking,
      goodsPrice: teamDetail.goodsPrice,
      quotaDate: teamDetail.quotaDate,
      quotaEndDate: teamDetail.quotaEndDate,
      payStatusDesc: teamDetail.payStatusDesc,
      quotaStatusDesc: teamDetail.quotaStatusDesc,
    },
  ];
  const onChangeTabs = (key: string) => {
    console.log(key);
  };
  //启用成员
  const upenableMember = (record) => {
    confirm({
      title: '确认启用成员？',
      icon: <ExclamationCircleOutlined />,
      content: '',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiEnableMember({ id: record.id }).then(res => {
          message.success('启用成功！')
          getSelectTeamDetail(detailsData);
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      }
    })
  }
  //停用成员
  const updisableMember = (record) => {
    confirm({
      title: '确认停用成员？',
      icon: <ExclamationCircleOutlined />,
      content: '',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiDisableMember({ id: record.id }).then(res => {
          message.success('停用成员！')
          getSelectTeamDetail(detailsData);
        })
      }
    })
  }
  useEffect(() => {
    if (visibleDetails) {
      getSelectTeamDetail(detailsData);
    }
  }, [visibleDetails, teamId])
  const onSubmit = (values: IQuotationReportItem) => {
    console.log(777, values);
  }
  /** 角色下拉框 */
  const getUserSelect = () => {
    try {
      apiSelectUser({}).then(res => {
        setUserSelect(res)
      })
    } catch (error) {
    }
  }
  const getteamDetail = () => {
    onCancelEdit(teamDetail);
  }
  const setItems = [
    {
      label: (
        <span>
          <a href="#information1">报价单基本信息</a>
        </span>
      ),
      key: '1',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information2">供应商商信息</a>
        </span>
      ),
      key: '2',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information3">报价单明细</a>
        </span>
      ),
      key: '3',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information4">关联询单明细</a>
        </span>
      ),
      key: '4',
      children: '',
    }
  ];
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (

    <Drawer
      title="报价单详情"
      placement='right'
      width={1000}
      onClose={onCreate}
      open={visibleDetails}
      extra={
        <Space>
          {buttonList.includes('/cancelQuota') && (teamDetail.quotaStatusDesc === '已发布' || teamDetail.quotaStatusDesc === '待发布' || teamDetail.quotaStatusDesc === '待发布') ? <Button type="primary" onClick={getteamDetail}>
            取消报价单
          </Button> : ''}
          {/* {buttonList.includes('/enableMember') && teamDetail.enableState === '停用' ? <Button type="primary" onClick={() => upenableMember(teamDetail)}>
            启用
          </Button> : ''}
          {buttonList.includes('/disableMember') && teamDetail.enableState === '启用' ? <Button type="primary" onClick={() => updisableMember(teamDetail)}>
            停用
          </Button> : ''} */}
        </Space>
      }
    >
      <Form
        autoComplete="off"
        form={form}
        {...formItemLayout}
        // initialValues={{ layout: formLayout }}
        name="addAccount"
      >
        <Tabs
          defaultActiveKey="1"
          onChange={onChangeTabs}
          items={setItems}
        />

        <div style={{ maxHeight: '80%', height: 'auto', position: 'absolute', display: 'inline-block', overflowY: 'auto', overflowX: 'hidden' }}>
          <div id="information1" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            报价单基本信息
          </div>
          <Row gutter={24}>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="inquiryNo"
                  label="报价单编号"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.inquiryNo}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="dataSource"
                  label="来源"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.dataSource}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="followPersonName"
                label="跟进人"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.followPersonName)}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="createdBy"
                label="创建人"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.createdBy)}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="quotaDate"
                  label="创建日期"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.quotaDate}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="payStatus"
                label="支付状态"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.payStatusDesc}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="quotaStatusDesc"
                  label="状态"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.quotaStatusDesc}</span>
                </Form.Item>
              </div>
            </Col>
            {teamDetail.quotaStatusDesc === '平台取消' ? <><Col className="gutter-row" span={12}>
              <Form.Item
                name="cancelPersonName"
                label="取消人"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.cancelPersonName)}</span>
              </Form.Item>
            </Col>

              <Col className="gutter-row" span={12}>
                <div style={stylecontacts}>
                  <Form.Item
                    name="cancelDate"
                    label="取消时间"
                    labelCol={{
                      style: { width: 140 }
                    }}
                    wrapperCol={{
                      style: { width: 'calc(100% - 140px)' }
                    }}
                  >
                    <span className="ant-form-text">{teamDetail.cancelDate}</span>
                  </Form.Item>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <Form.Item
                  name="cancelRemarks"
                  label="取消说明"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.cancelRemarks}</span>
                </Form.Item>
              </Col></> : ''
            }
          </Row>
          <div id="information2" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            供应商商信息
          </div>
          <Row gutter={24}>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="supplierCompany"
                label="供应商"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.supplierCompany}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="contactName"
                label="联系人"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.contactName)}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="contactMobile"
                label="手机号"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{phoneHide(teamDetail.contactMobile)}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="deliveryMethod"
                label="收货地"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.pickupProvince}{teamDetail.pickupCity}{teamDetail.pickupDistrict}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="pickupAddress"
                label="详细地址"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.pickupAddress}</span>
              </Form.Item>
            </Col>
          </Row>
          <div id="information3" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            报价单明细
          </div>
          <Table
            bordered
            scroll={{ x: '100%' }}
            style={{ margin: '0 20px 20px 0' }}
            columns={columns2}
            className="mt-10"
            dataSource={data2}
            pagination={false}
            onRow={(record) => ({
              onClick: () => {
                selectRow(record);
              }
            })}
          />
          <div id="information4" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            关联询单明细
          </div>
          <Table
            bordered
            scroll={{ x: '100%' }}
            style={{ marginRight: '20px' }}
            columns={columns}
            dataSource={data}
            className="mt-10"
            pagination={false}
            onRow={(record) => ({
              onClick: () => {
                selectRow(record);
              }
            })}
          />
          <div style={{ height: '400px' }}></div>
        </div>
      </Form>
    </Drawer>



  )
}

export default QuotationDetailsMember