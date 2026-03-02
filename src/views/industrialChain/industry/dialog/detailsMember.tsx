import React, { useState, useEffect } from 'react'
import { Modal, Button, Form, Drawer, Input, Radio, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { message } from 'antd'
import { apiEnableMember, apiDisableMember, apiSelectMemberDetail, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditAccountRequest, ITeammembersReportItem } from 'model';
import type { DrawerProps } from 'antd/es/drawer'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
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
  const [teamDetail, setTeamDetail] = useState({} as ITeammembersItem);
  const handleProvinceChange = (value: CityName) => {
    setCities(cityData[value]);
    setSecondCity(cityData[value][0]);
  };
  const { confirm } = Modal;
  const onSecondCityChange = (value: CityName) => {
    setSecondCity(value);
  };
  const getSelectTeamDetail = (detailsData) => {
    try {
      apiSelectMemberDetail({ id: detailsData.id }).then(res => {
        setTeamDetail(res)
      }).catch(err => {
        setLoadings(false)
        console.log(`错误代码:${err.code}, ${err.message}`)
      })
    } catch (error) {
      setLoadings(false)
    }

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
  const onSubmit = (values: ITeammembersItem) => {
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
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Drawer
      title="成员详情"
      placement='right'
      width={700}
      onClose={onCreate}
      open={visibleDetails}
      extra={
        <Space>
          {buttonList.includes('/updateMember') ? <Button type="primary" onClick={getteamDetail}>
            编辑
          </Button> : ''}
          {buttonList.includes('/enableMember') && teamDetail.enableState === '停用' ? <Button type="primary" onClick={() => upenableMember(teamDetail)}>
            启用
          </Button> : ''}
          {buttonList.includes('/disableMember') && teamDetail.enableState === '启用' ? <Button type="primary" onClick={() => updisableMember(teamDetail)}>
            停用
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
          成员信息
        </div>
        <Row gutter={16}>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="memberName"
                label="姓名"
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
            <Form.Item
              name="memberId"
              label="成员ID"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.memberId}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="teamName"
              label="所属团队"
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
          其他信息
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="enableState"
              label="状态"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.enableState}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="activeState"
              label="激活状态"
              labelCol={{
                style: { width: 100 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 100px)' }
              }}
            >
              <span className="ant-form-text">{teamDetail.activeState}</span>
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
      </Form>
    </Drawer>

  )
}

export default DetailsMember