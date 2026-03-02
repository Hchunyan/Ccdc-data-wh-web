import React, { useState, useEffect } from 'react'
import { Modal, Button, Form, Drawer, Input, Tabs, Select, Layout, Space, Col, Table, Row } from 'antd'
import { message } from 'antd'
import { apiEnableMember, apiDisableMember, apiSelectInquiryDetail, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditAccountRequest, ITeammembersReportItem } from 'model';
import type { DrawerProps } from 'antd/es/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
import { RootState } from 'store'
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
const DetailsMember: React.FC<FormProps> = (props: FormProps) => {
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
      apiSelectInquiryDetail({ id: detailsData.id }).then(res => {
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
      productName: teamDetail.productName,
      cas: teamDetail.cas,
      sensitiveWords: teamDetail.sensitiveWords,
      hazardousChemicals: teamDetail.hazardousChemicals,
      purchaseQty: teamDetail.purchaseQty,
      units: teamDetail.units,
      purchaseIntention: teamDetail.purchaseIntention,
      historySupplier: teamDetail.historySupplier,
      procurementCycle: teamDetail.procurementCycle,
      targetPrice: teamDetail.targetPrice,
      specRequirements: teamDetail.specRequirements,
      packing: teamDetail.packing,
      deliveryMethod: teamDetail.deliveryMethod,
    },
  ];
  const columns: any = [
    {

      title: "询盘商品名称",
      align: 'center',
      dataIndex: "productName",
      width: 120,
    },
    {

      title: "CAS号",
      align: 'center',
      width: 120,
      dataIndex: "cas"

    },
    {

      title: "数量",
      align: 'center',
      width: 120,
      render: (text, record) => (
        <span>{`${record.purchaseQty} ${record.units}`}</span>
      ),
    },
    {

      title: "规格要求",
      align: 'center',
      width: 120,
      dataIndex: "specRequirements"
    },
    {

      title: "包装要求",
      align: 'center',
      width: 120,
      dataIndex: "packing"
    },

    {

      title: "送货方式",
      align: 'center',
      width: 120,
      dataIndex: "deliveryMethod"
    },
    {

      title: "采购意向",
      align: 'center',
      width: 120,
      dataIndex: "purchaseIntention"
    },
    {

      title: "历史供应商",
      align: 'center',
      width: 150,
      dataIndex: "historySupplier"
    },
    {

      title: "采购周期",
      align: 'center',
      width: 120,
      dataIndex: "procurementCycle"
    },
    {

      title: "目标价格",
      align: 'center',
      width: 120,
      dataIndex: "targetPrice"
    },
    {

      title: "是否包含敏感词",
      align: 'center',
      width: 120,
      dataIndex: "sensitiveWords"
    },
    {

      title: "危化品级别",
      align: 'center',
      width: 120,
      dataIndex: "hazardousChemicals",
    },

  ];
  const columns2: any = [
    {

      title: "ID",
      align: 'center',
      dataIndex: "id",
      width: 140,
    },
    {

      title: "供应商",
      align: 'center',
      dataIndex: "supplierCompany",
      width: 160,
    },
    {

      title: "产品名称",
      align: 'center',
      dataIndex: "productName",
      width: 120,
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
      dataIndex: "specifications",
    },
    {

      title: "包装",
      align: 'center',
      width: 120,
      dataIndex: "packing"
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
      width: 140,
      dataIndex: "payStatusDesc"
    },
    {

      title: "状态",
      align: 'center',
      width: 120,
      dataIndex: "quotaStatusDesc"
    }
  ];
  const data2: any = teamDetail.quotaDetailList;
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
          <a href="#information1">询单信息</a>
        </span>
      ),
      key: '1',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information2">采购商信息</a>
        </span>
      ),
      key: '2',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information3">询单明细</a>
        </span>
      ),
      key: '3',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information4">隐私明细</a>
        </span>
      ),
      key: '4',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information5">报价明细</a>
        </span>
      ),
      key: '5',
      children: '',
    }
  ];
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (

    <Drawer
      title="询单详情"
      placement='right'
      width={1100}
      onClose={onCreate}
      open={visibleDetails}
      extra={
        <Space>
          {buttonList.includes('/auditInquiry') && teamDetail.inquiryStatusDesc === '待平台审核' ? <Button type="primary" onClick={getteamDetail}>
            审核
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
        style={{ width: '100%' }}
      >
        <Tabs
          defaultActiveKey="1"
          onChange={onChangeTabs}
          items={setItems}
        />

        <div style={{ maxHeight: '80%', height: 'auto', position: 'absolute', display: 'inline-block', overflowY: 'auto', overflowX: 'hidden' }}>
          <div id="information1" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            询单基本信息
          </div>
          <Row gutter={24}>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="inquiryNo"
                  label="询单编号"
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
                  name="inquiryTitle"
                  label="询单标题"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.inquiryTitle}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="teamName"
                label="所属专家团队"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.teamName}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="quotaIntegral"
                label="报价所需积分"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.quotaIntegral}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="chinnel"
                label="渠道"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.chinnel}</span>
              </Form.Item>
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
                name="auditDate"
                label="创建日期"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.auditDate}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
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
              <div style={stylecontacts}>
                <Form.Item
                  name="quotaEndDate"
                  label="报价截止日期"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.quotaEndDate}</span>
                </Form.Item>
              </div>
            </Col>
            {/* <Col className="gutter-row" span={12}>
              <Form.Item
                name="supplementaryNotes"
                label="备注"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.supplementaryNotes}</span>
              </Form.Item>
            </Col> */}
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="inquiryStatusDesc"
                  label="状态"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.inquiryStatusDesc}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="auditPerson"
                label="审核人"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.auditPerson)}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <div style={stylecontacts}>
                <Form.Item
                  name="auditDate"
                  label="审核时间"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text">{teamDetail.auditDate}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="rejectMsg"
                label="审核说明"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.rejectMsg}</span>
              </Form.Item>
            </Col>
          </Row>
          <div id="information2" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            采购商信息
          </div>
          <Row gutter={24}>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="inquiryCompany"
                label="采购商"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.inquiryCompany}</span>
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
                name="contactPosition"
                label="职位"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.contactPosition}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="email"
                label="邮箱"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.email)}</span>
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
                name="receiveProvince"
                label="收货地"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.receiveProvince}{teamDetail.receiveCity}{teamDetail.receiveDistrict}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="area"
                label="区域(国家、省、市、区)"
                labelCol={{
                  style: { width: 240 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.area}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="receiveAddress"
                label="详细地址"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.receiveAddress}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={12}>
              <Form.Item
                name="supplementaryNotes"
                label="备注"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text">{teamDetail.supplementaryNotes}</span>
              </Form.Item>
            </Col>
          </Row>
          <div id="information3" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            询单明细
          </div>
          <Table
            bordered
            scroll={{ x: '100%' }}
            style={{ margin: '0 20px 20px 0' }}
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
          <div id="information4" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            隐私明细
          </div>
          <Row gutter={24}>
            <Col className="gutter-row" span={24}>
              <div style={stylecontacts}>
                <Form.Item
                  name="shareContactFlag"
                  label="联系方式是否对供应商可见"
                >
                  <span className="ant-form-text">{teamDetail.shareContactFlag === 'Y' ? '是' : '否'}</span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={24}>
              <div style={stylecontacts}>
                <Form.Item
                  name=" recommendedSuppFlag"
                  label="是否允许平台推荐其他供应商"
                >
                  <span className="ant-form-text">{teamDetail.recommendedSuppFlag === 'Y' ? '是' : '否'}</span>
                </Form.Item>
              </div>
            </Col>
          </Row>
          <div id="information5" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
            <span style={contactsName}></span>
            关联报价单明细
          </div>
          <Table
            scroll={{ x: '100%' }}
            bordered
            style={{ marginRight: '20px' }}
            columns={columns2}
            className="mt-10"
            rowKey={'id'}
            dataSource={data2}
            onRow={(record) => ({
              onClick: () => {
                selectRow(record);
              }
            })}
          />
          <div style={{ height: '360px' }}></div>
        </div>
      </Form>
    </Drawer>



  )
}

export default DetailsMember