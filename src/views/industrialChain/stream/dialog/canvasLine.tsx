import React, { useState, useEffect } from 'react'
import { message, Image, Modal, Button, Form, Drawer, Input, Radio, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { apiCheckOrder, apiSelectAdminOrderDetail, apiAddAccount, apiSelectTeamDetail, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { CanvasLineStyle } from '../style'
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
  onCreate?: () => void
  onCancel?: () => void
  onCancelEdit?: (e: any) => void
  companyId?: string,
  teamId?: string,
  leftNum?: any,
  rightNum?: any,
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
const CanvasLine: React.FC<FormProps> = (props: FormProps) => {
  const { confirm } = Modal;
  const { visibleDetails, onCancel, onCreate, onCancelEdit, detailsData, companyId, teamId, leftNum, rightNum } = props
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
  const canvasLine = () => {
    // console.log(this.canvasId);
    let canvas: any = document.getElementById(companyId) as HTMLElement;
    let context: any = canvas && canvas.getContext ? canvas.getContext('2d') as CanvasRenderingContext2D : '';
    let itemWidth = 120;
    let itemHeight = 28;
    let itemSpace = 5;
    let midWidth = 260;
    for (let i = 0; i < leftNum; i++) {
      createLine('left', i);
    };
    for (let i = 0; i < rightNum; i++) {
      createLine('right', i);
    };
    function createLine(type: any, index: any) {
      let mid = type === 'left' ? (midWidth - itemWidth) / 2 : (midWidth - itemWidth) / 2 + itemWidth;
      if (context) {
        context.beginPath();
        if (type === 'left') {
          context.moveTo(mid, itemHeight / 2);
          context.lineTo(0, (itemHeight + (index > 0 ? itemSpace : 0)) * (index + 1) - (index > 0 ? itemHeight / 2 + itemSpace : itemHeight / 2));
        } else {
          context.moveTo(mid, itemHeight / 2);
          context.lineTo(midWidth, (itemHeight + (index > 0 ? itemSpace : 0)) * (index + 1) - (index > 0 ? itemHeight / 2 + itemSpace : itemHeight / 2));
        };
        context.strokeStyle = '#a2defa';
        context.stroke();
      };
    };
  }
  let canvasHeight: any = 0;
  useEffect(() => {
    let canvasHeight = document.getElementById(companyId) as HTMLElement;
    if (leftNum > rightNum) {
      canvasHeight.height = leftNum * 33;
    } else {
      canvasHeight.height = rightNum * 33;
    }
    canvasLine();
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
    <CanvasLineStyle>
      <div className="canvasLine">
        <canvas className="line-box" id={companyId} width="260" height="272"></canvas>
      </div >
    </CanvasLineStyle>

  )
}

export default CanvasLine