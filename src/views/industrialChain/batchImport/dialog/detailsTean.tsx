import React, { useState, useEffect } from 'react'
import { Modal, Button, Form, Drawer, Input, Radio, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { message } from 'antd'
import { apiAddAccount, apiSelectTeamDetail, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditAccountRequest, ITeammembersReportItem } from 'model';
import type { DrawerProps } from 'antd/es/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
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
const DetailsTean: React.FC<FormProps> = (props: FormProps) => {
  const { visibleDetails, onCancel, onCreate, onCancelEdit, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const [userSelect, setUserSelect] = useState([]);
  const [cities, setCities] = useState(cityData[provinceData[0] as CityName]);
  const [secondCity, setSecondCity] = useState(cityData[provinceData[0] as CityName][0]);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [teamDetail, setTeamDetail] = useState({} as ITeammembersReportItem);
  const handleProvinceChange = (value: CityName) => {
    setCities(cityData[value]);
    setSecondCity(cityData[value][0]);
  };
  const onSecondCityChange = (value: CityName) => {
    setSecondCity(value);
  };
  const getSelectTeamDetail = (detailsData) => {
    try {
      apiSelectTeamDetail({ id: detailsData.id }).then(res => {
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
      title="团队详情"
      placement='right'
      width={700}
      onClose={onCancel}
      open={visibleDetails}
      extra={
        <Space>
          {buttonList.includes('/updateTeam') ? <Button type="primary" onClick={getteamDetail}>
            编辑
          </Button> : ''}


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
          团队信息
        </div>
        <Row gutter={24}>

          <Col className="gutter-row" span={12}>
            <Form.Item
              name="teamName"
              label="团队名称"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamNameHide(teamDetail.teamName)}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
              name="teamId"
              label="团队ID"
            >
              <span className="ant-form-text">{teamDetail.teamId}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="createdTime"
              label="创建时间"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.createdTime}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="lastUpdateTime"
              label="更新时间"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.lastUpdateTime}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="channel"
              label="团队来源"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.channel}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="createdPerson"
              label="创建人"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.createdPerson}</span>
            </Form.Item>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          联系人
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="memberName"
                label="联系人"
                labelCol={{
                  style: { width: 100 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 100px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.memberName)}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="mobile"
                label="手机号"
                labelCol={{
                  style: { width: 100 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 100px)' }
                }}
              >
                <span className="ant-form-text">{nameHide(teamDetail.mobile)}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="email"
                label="邮箱"
                labelCol={{
                  style: { width: 100 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 100px)' }
                }}
              >
                <span className="ant-form-text">{emailHide(teamDetail.email)}</span>
              </Form.Item>
            </div>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          所属企业
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                labelCol={{
                  style: { width: 100 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 100px)' }
                }}
                name="custEnterName"
                label="企业名称"
              >
                <span className="ant-form-text">{teamDetail.custEnterName}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              label="行业"
              name="industry1"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}>
              <span className="ant-form-text">{teamDetail.industry1}：{teamDetail.industry2}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              label="地址"
              name="address"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}>
              <span className="ant-form-text">{teamDetail.province}{teamDetail.city}{teamDetail.district}{teamDetail.address}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                labelCol={{
                  style: { width: 100 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 100px)' }
                }}
                name="profiles"
                label="简介"
              >
                {/* <Input placeholder="Borderless" value={teamDetail.profiles} bordered={false} /> */}
                <p className="ant-form-text" style={{
                  wordBreak: 'break-all',
                  wordWrap: 'break-word',
                  whiteSpace: 'pre-wrap',
                  width: '500px',
                  display: 'inline-block',
                  marginTop: '5px'
                }}>{teamDetail.profiles}</p>
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form >
    </Drawer >

  )
}

export default DetailsTean