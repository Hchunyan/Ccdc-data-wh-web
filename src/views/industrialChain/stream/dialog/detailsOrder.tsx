import React, { useState, useEffect } from 'react'
import { message, Image, Modal, Button, Form, Drawer, Input, Radio, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { apiCheckOrder, apiSelectAdminOrderDetail, apiAddAccount, apiSelectTeamDetail, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditAccountRequest, ITeammembersReportItem } from 'model';
import type { DrawerProps } from 'antd/es/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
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
interface FormProps {
  visibleDetails?: boolean
  visible?: boolean
  detailsData?: ITeammembersItem
  onCreate: () => void
  onCancel: () => void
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
const DetailsOrder: React.FC<FormProps> = (props: FormProps) => {
  const { confirm } = Modal;
  const { visibleDetails, onCancel, onCreate, onCancelEdit, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const [userSelect, setUserSelect] = useState([]);
  const [cities, setCities] = useState(cityData[provinceData[0] as CityName]);
  const [secondCity, setSecondCity] = useState(cityData[provinceData[0] as CityName][0]);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [teamDetail, setTeamDetail] = useState({} as ITeammembersReportItem);
  const [openCheck, setOpenCheck] = useState<boolean>(false);
  const [record, setRecord] = useState<any>();
  const handleProvinceChange = (value: CityName) => {
    setCities(cityData[value]);
    setSecondCity(cityData[value][0]);
  };
  const onSecondCityChange = (value: CityName) => {
    setSecondCity(value);
  };
  const hideModal = () => {
    setOpenCheck(false);
  }
  const hideModalOk = () => {
    setOpenCheck(false);
  }
  const handleCancel = () => {
    apiCheckOrder({
      id: detailsData.id,
      orderState: '复核不通过',
      totalAmount: detailsData.totalAmount,
      userId: "",
      userName: ""
    }).then(res => {
      message.warning('复核不通过！');
      setOpenCheck(false);
      getSelectTeamDetail(detailsData);
    });
  }
  const handleOk = () => {
    apiCheckOrder({
      id: detailsData.id,
      orderState: '已完成',
      totalAmount: detailsData.totalAmount,
      userId: "",
      userName: ""
    }).then(res => {
      message.success('审核成功！')
      setOpenCheck(false);
      getSelectTeamDetail(detailsData);
    })
  }
  const checkReportFun = () => {
    setOpenCheck(true);
  }
  // const deleteReport = () => {
  //   confirm({
  //     title: '审核订单',
  //     icon: <ExclamationCircleOutlined />,
  //     content: '是否通过订单审核',
  //     okText: '通过',
  //     cancelText: '不通过',
  //     onOk() {
  //       apiCheckOrder({
  //         id: detailsData.id,
  //         orderState: '已完成',
  //         totalAmount: detailsData.totalAmount,
  //         userId: "",
  //         userName: ""
  //       }).then(res => {
  //         message.success('审核成功！')
  //         getSelectTeamDetail(detailsData);
  //       })
  //     },
  //     onCancel() {
  //       apiCheckOrder({
  //         id: detailsData.id,
  //         orderState: '复核不通过',
  //         totalAmount: detailsData.totalAmount,
  //         userId: "",
  //         userName: ""
  //       }).then(res => {
  //         message.warning('复核不通过！')
  //         getSelectTeamDetail(detailsData);
  //       })
  //     },
  //   })
  // }
  const getSelectTeamDetail = (detailsData) => {
    try {
      apiSelectAdminOrderDetail({ id: detailsData.id }).then(res => {
        setTeamDetail(res)
      }).catch(err => {
        setLoadings(false)
        console.log(`错误代码:${err.code}, ${err.message}`)
      })
    } catch (error) {
      setLoadings(false)
    }

  };
  const getteamDetail = () => {
    onCancelEdit(teamDetail);
  }
  useEffect(() => {
    if (visibleDetails) {
      getSelectTeamDetail(detailsData);
      // if (detailsData.id) {
      //   setIsAdd(false)
      //   console.log(detailsData);
      //   getSelectTeamDetail();
      //   // form.setFieldsValue({
      //   //   mobile: detailsData.mobile,
      //   //   cities: detailsData.cities,
      //   //   address: detailsData.address,
      //   //   city: detailsData.city,
      //   //   custEnterName: detailsData.custEnterName,
      //   //   district: detailsData.district,
      //   //   email: detailsData.email,
      //   //   industry1: detailsData.industry1,
      //   //   industry2List: detailsData.industry2List,
      //   //   industry3: detailsData.industry3,
      //   //   memberName: detailsData.memberName,
      //   //   profiles: detailsData.profiles,
      //   //   province: detailsData.province,
      //   //   teamName: detailsData.teamName,
      //   //   id: detailsData.id
      //   // })
      // } else {
      //   //form初始化
      //   form.resetFields()
      //   setIsAdd(true)
      // }
    }
  }, [visibleDetails, teamId])
  const onSubmit = (values: ITeammembersReportItem) => {
    console.log(777, values);
    // values.companyId = companyId
    // // values.teamId = teamId
    // if (detailsData.id) {
    //   values.id = detailsData.id
    //   try {
    //     apiEditAccount(values).then(res => {
    //       onCreate()
    //       setIsAdd(false)
    //       setLoadings(false)
    //       message.success('编辑成功！')
    //     }).catch(err => {
    //   setLoadings(false)
    //   console.log(`错误代码:${err.code}, ${err.message}`)
    // })
    //   } catch (error) {
    //     setLoadings(false)
    //   }
    // } else {
    //   try {
    //     apiAddAccount(values).then(res => {
    //       onCreate()
    //       setIsAdd(false)
    //       setLoadings(false)
    //       message.success('新增成功！')
    //     }).catch(err => {
    //   setLoadings(false)
    //   console.log(`错误代码:${err.code}, ${err.message}`)
    // })
    //   } catch (error) {
    //     setLoadings(false)
    //   }
    // }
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
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Drawer
      title="订单详情"
      placement='right'
      width={800}
      onClose={onCancel}
      open={visibleDetails}
      extra={
        <Space>
          {/* {buttonList.includes('/updateTeam') ? */}
          {teamDetail.orderState === '复核不通过' ? <Button type="primary" onClick={getteamDetail}>
            编辑
          </Button> : ''}
          {teamDetail.orderState === '待复核' ? <Button type="primary" onClick={() => checkReportFun()}>
            复核
          </Button> : ''}
          {/* // : ''} */}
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
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          订单信息
        </div>
        <Row gutter={16}>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="orderNo"
              label="订单编号"
            >
              <span className="ant-form-text">{teamDetail.orderNo}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="orderState"
              label="订单状态"
            >
              {teamDetail.orderState === '待复核' ?
                <span className="ant-form-text" style={{ color: '#F2A104', fontWeight: '600' }} >{teamDetail.orderState}</span> :
                <span className="ant-form-text">{teamDetail.orderState}</span>
              }
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="orderSource"
              label="订单来源"
            >
              <span className="ant-form-text">{teamDetail.orderSource}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="totalAmount"
              label="订单总额"
            >
              <span className="ant-form-text">{teamDetail.totalAmount}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="orderTime"
              label="下单时间"
            >
              <span className="ant-form-text">{teamDetail.orderTime}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="createdPerson"
              label="创建人"
            >
              <span className="ant-form-text">{teamDetail.createdPerson}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="chargeTime"
              label="支付时间"
            >
              <span className="ant-form-text">{teamDetail.chargeTime}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="payMethod"
              label="支付方式"
            >
              <span className="ant-form-text">{teamDetail.payMethod}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="attachUrl"
              label="支付凭证"
            >
              <Image
                width={50}
                src={teamDetail.attachUrl}
              />
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="lastUpdateTime"
              label="更新时间"
            >
              <span className="ant-form-text">{teamDetail.lastUpdateTime}</span>
            </Form.Item>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          买家信息
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="deliveryPerson"
                label="联系人"
              >
                <span className="ant-form-text">{nameHide(teamDetail.deliveryPerson)}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="deliveryMobile"
                label="联系电话"
              >
                <span className="ant-form-text">{phoneHide(teamDetail.deliveryMobile)}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="teamName"
                label="团队名称"
              >
                <span className="ant-form-text">{teamNameHide(teamDetail.teamName)}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="memberId"
                label="用户ID"
              >
                <span className="ant-form-text">{teamDetail.memberId}</span>
              </Form.Item>
            </div>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          服务信息
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="serverState"
              label="服务生效状态"
            >
              <span className="ant-form-text">{teamDetail.serverState}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item label="套餐名称" name="packageName" >
              <span className="ant-form-text">{teamDetail.packageName}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item label="单价" name="standardPrice">
              <span className="ant-form-text">{teamDetail.standardPrice}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item label="数量" name="quantity" >
              <span className="ant-form-text">{teamDetail.quantity}</span>
            </Form.Item>
          </Col>
          {/* <Col className="gutter-row" span={12}>
            <Form.Item label="产品" name="address">
              <span className="ant-form-text">{teamDetail.equityProduct}</span>
            </Form.Item>
          </Col> */}
          <Col className="gutter-row" span={12}>
            <Form.Item label="购买时长" name="address" >
              <span className="ant-form-text">{teamDetail.duration}年</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item label="服务开始时间" name="serverBeginTime" >
              <span className="ant-form-text">{teamDetail.serverBeginTime}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item label="服务结束时间" name="serverEndTime" >
              <span className="ant-form-text">{teamDetail.serverEndTime}</span>
            </Form.Item>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          卖家信息
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <Form.Item label="企业名称" name="supplierName">
              <span className="ant-form-text">{teamDetail.supplierName}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item label="联系方式" name="industry">
              <span className="ant-form-text">{teamDetail.supplierContactMobile}</span>
            </Form.Item>
          </Col>
        </Row>
        <Modal
          title="审核订单"
          open={openCheck}
          onOk={hideModalOk}
          onCancel={hideModal}
          okText="确认"
          cancelText="取消"
          width={300}
          footer={[
            <Button key="back" onClick={handleCancel}>
              不通过
            </Button>,
            <Button key="submit" type="primary" onClick={handleOk}>
              通过
            </Button>,
          ]}
        >
          <p>确认是否通过订单审核</p>
        </Modal>
      </Form >
    </Drawer >

  )
}

export default DetailsOrder