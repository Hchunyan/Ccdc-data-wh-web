import React, { useState, useEffect } from 'react'
import { Modal, Form, Input, InputNumber, DatePicker, Select, Layout, Space, Col, Upload, Row } from 'antd'
import { message } from 'antd'
import { PlusOutlined } from '@ant-design/icons';
import { apiAddTeam, apiUpdateOrder, apiSelectIndustryComboxList, apiSelectAreaComboxList } from 'api';
import { apiCheckOrder, apiSelectAdminOrderDetail, apiGetOrderCondition, apiCancelOrder, apiSelectAdminOrderList, apiSelectTeamList, apiSelectIncomeAnalysisOrderList, apiExportIncomeAnalysisOrderList, apiSelectStatCycleComboBox } from 'api'
import { UserSelectItem, SelectIndustry } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditTeammembersRequest, ITeammembersReportItem } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { useSelector } from 'react-redux';
import { RootState } from 'store';
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
type CityName = keyof typeof cityData;
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
interface FormProps {
  visible?: boolean
  detailsData?: ITeammembersItem
  onCreate: () => void
  onCancel: () => void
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
  textAlign: "left"
};
const labelStyle: any = {
  width: '30%',

};
const UpdateOrder: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const location: any = useLocation();
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [userSelect, setUserSelect] = useState([
    { name: '芯化智数-标准版', price: 1999, code: '1' },
    { name: '芯化智数-专业版', price: 2999, code: '2' },
    { name: '芯化智数-旗舰版', price: 3999, code: '3' }
  ]);
  const [provinceData, setProvinceData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [districtData, setDistrictData] = useState([]);
  const [province, setCities] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [inputnumber, setInputnumber] = useState<number>(1);
  const [inputnumberYear, setInputnumberYear] = useState<number>(1);
  const [totalPrice, setTotalPrice] = useState<number>();
  const [endInputnumberYear, setEndInputnumberYear] = useState('');
  const [datepicker, setDatepicker] = useState();
  const [teamDetail, setTeamDetail] = useState({} as ITeammembersReportItem);

  const [value, setValue] = useState('');
  // const [fileList, setFileList] = useState([])
  const [fileList, setFileList] = useState<UploadFile[]>([
    // {
    //   uid: '-1',
    //   name: 'image.png',
    //   status: 'done',
    //   url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    // },
  ]);
  const [id, setId] = useState<string>('');
  const [detailInfo, setDetailInfo] = useState({});
  // const [detailInfo, setDetailInfo] = useState<IArticleDetail>({} as IArticleDetail)
  const [editorState, setEditorState] = useState<any>(null)
  const handleProvinceChange = (value: CityName) => {
    console.log(value);
    setCities(value)
    let areaId = '';
    provinceData.map((item: any) => {
      if (item.areaName === value) {
        areaId = item.areaId;
      }
    })
    // getSelectAreaComboxList2(areaId)
  };
  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>点击上传</div>
    </div>
  );
  /** 判断文件大小 */
  const beforeUpload = (file: File) => {
    const isLt5M = file.size / 1024 / 1024 < 10;
    console.log('isLt10M', isLt5M);
    if (!isLt5M) {
      message.error('上传图片的大小不能超过 10M!');
      return false;
    }
  }
  /** 文件上传事件 */
  const handFileUpload = (info) => {
    setFileList(info.fileList);
    if (info.file.status === 'done') {
      form.setFieldsValue({
        coverPic: info.file.response.data.fileUrl
      })
      let image = new Image();
      image.src = info.file.response.data.fileUrl;
      image.onload = () => {
        let width = image.width;
        let height = image.height;
      };
    } else if (info.file.status === 'removed') {
      setFileList([]);
      form.setFieldsValue({
        coverPic: ''
      })
    }
  };
  interface NumericInputProps {
    style: React.CSSProperties;
    value: string;
    onChange: (value: string) => void;
  }
  const onChangeNum = (value: number) => {
    form.setFieldsValue({
      inputnumber: value
    })
    setInputnumber(value);
    console.log('changed', value);
  };
  const onChangeNumYear = (value: number) => {
    form.setFieldsValue({
      inputnumberYear: value
    })
    setInputnumberYear(value);
    console.log('changed', value);
  };
  const handleChange = (e: number) => {
    console.log(e);
    // const { value: inputValue } = e.target;
    // const reg = /^-?\d*(\.\d*)?$/;
    // if (reg.test(inputValue) || inputValue === '' || inputValue === '-') {
    //   onChange(inputValue);
    // }
  };

  // '.' at the end or only '-' in the input box.
  const handleBlur = () => {
    let valueTemp = value;
    // if (value.charAt(value.length - 1) === '.' || value === '-') {
    //   valueTemp = value.slice(0, -1);
    // }
    // onChange(valueTemp.replace(/0*(\d+)/, '$1'));
  };
  const onSelectBefore = () => {
    if (inputnumber > 1) {
      let setNumber = inputnumber - 1;
      setInputnumber(setNumber);
      form.setFieldsValue({
        inputnumber: setNumber
      })
    }
  }
  const onSelectAfter = () => {
    let setNumber = inputnumber + 1;
    setInputnumber(setNumber);
    form.setFieldsValue({
      inputnumber: setNumber
    })
  }
  const onSelectBeforeYear = () => {
    if (inputnumberYear > 1) {
      let setNumberYear = inputnumberYear - 1;
      setInputnumberYear(setNumberYear);
      form.setFieldsValue({
        inputnumberYear: setNumberYear
      })
    }
  }
  const onSelectAfterYear = () => {
    let setNumberYear = inputnumberYear + 1;
    setInputnumberYear(setNumberYear);
    form.setFieldsValue({
      inputnumberYear: setNumberYear
    })
  }
  const selectBefore = (
    <span style={{ width: 60, cursor: 'pointer' }} onClick={onSelectBefore}>-</span>
  );
  const selectAfter = (
    <span style={{ width: 60, cursor: 'pointer' }} onClick={onSelectAfter}>+</span>
  );
  const selectBeforeYear = (
    <span style={{ width: 60, cursor: 'pointer' }} onClick={() => onSelectBeforeYear()}>-</span>
  );
  const selectAfterYear = (
    <span style={{ width: 60, cursor: 'pointer' }} onClick={() => onSelectAfterYear()}>+</span>
  );

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  // 点击年份加一
  const YearAdd = (yearMonthValue) => {
    let endnumberYear = yearMonthValue.add(inputnumberYear, "years").format("YYYY-MM-DD")
    let strnumberYear = yearMonthValue.subtract(inputnumberYear, "years").format("YYYY-MM-DD")
    setEndInputnumberYear(endnumberYear);
    setDatepicker(strnumberYear);
    let params = form.getFieldsValue();
    let getTotalPrice = Number(params.price ? params.price : 0) * inputnumber * inputnumberYear;
    console.log(getTotalPrice, params.price, inputnumber, inputnumberYear, 'getTotalPrice')
    setTotalPrice(getTotalPrice);
    form.setFieldsValue({
      totalPrice: getTotalPrice,
      endInputnumberYear: endnumberYear,
    })
  }
  const formatNumber = (value: number) => new Intl.NumberFormat().format(value);
  const onChangeTime = (e: any) => {
    // let params = form.getFieldsValue();
    // params.datepicker = params.datepicker.format('YYYY-MM-DD');
    // let date = params.datepicker;
    // setDatepicker(date);
    YearAdd(e);
    // form.setFieldsValue({
    //   datepicker: params.datepicker.format('YYYY-MM-DD')
    // })
    console.log('Change:', e);
  };
  /** 获取订单详情 */
  const getDetail = () => {
    try {
      apiArticleInfo({ id: location.state.id }).then(res => {
        setDetailInfo(res);
        if (res.coverPic) {
          setFileList([{ url: res.coverPic }]);
        }
        // setEditorState(BraftEditor.createEditorState(res.content));
        form.setFieldsValue({
          /** 内容 */
          // content: BraftEditor.createEditorState(res.content),
          /** 封面图 */
          coverPic: res.coverPic,
          /** 记录ID */
          id: res.id,
          /** 摘要 */
          summary: res.summary,
          /** 标题 */
          title: res.title,
          /** 记录版本 */
          version: res.version
        })
      })
    } catch (error) {
    }
  }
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
  useEffect(() => {
    if (visible) {
      getSelectTeamDetail(detailsData);
    }
    if (location.state) {
      setId(location.state.id)
      getDetail();
      setIsAdd(true);
    } else {
      setIsAdd(false);
    }
    console.log('id', id);
  }, [visible, id, inputnumber])
  const onSubmit = (values: any) => {
    if (province) {
      values.province = province;
    }
    if (city) {
      values.city = city;
    }
    if (district) {
      values.district = district;
    }
    // values.teamId = teamId
    console.log(777, values);
    if (detailsData.id) {
      if (values.coverPic) {
        try {
          apiUpdateOrder({
            id: detailsData.id,
            attachList: [
              {
                "fileName": "",
                "fileSuffix": "",
                "fileType": "",
                "fileUrl": values.coverPic
              }
            ],
          }).then(res => {
            onCreate()
            setIsAdd(false)
            setLoadings(false)
            message.success('编辑成功！')
          }).catch(err => {
            setLoadings(false)
            console.log(`错误代码:${err.code}, ${err.message}`)
          })
        } catch (error) {
          setLoadings(false)
        }
      } else {
        message.warning('请上传支付凭证');
        setLoadings(false)
      }

    }
  }
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  let title = teamId ? '编辑订单' : '创建订单'
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Modal
      destroyOnClose
      open={visible}
      title={'编辑订单'}
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCreate}
      width={800}
      onOk={() => {
        form
          .validateFields()
          .then(values => {
            // antd bug
            setLoadings(true)
            onSubmit(values)
          })
          .catch(info => {
            setLoadings(false)
            console.log('Validate Failed:', info)
          })
      }}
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
          客户资料
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="mobile"
                label="手机号"
              >
                <span>{teamDetail.deliveryMobile}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberId"
              label="会员ID"
            >
              <span>{teamDetail.memberId}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="teamName"
              label="团队名称"
            >
              <span>{teamDetail.teamName}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="supplierContactMobile"
              label="联系人"
            >
              <span>{teamDetail.supplierContactMobile}</span>
            </Form.Item>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          服务信息
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <Form.Item label="会员套餐" name="price">
              <span>{teamDetail.packageName}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                initialValue={1}
                name="inputnumber"
                label="数量"
                labelCol={{ span: 6 }}
              >
                <span>{teamDetail.quantity}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                initialValue={1}
                name="equityProduct"
                label="添加产品"
                labelCol={{ span: 6 }}
              >
                <span>{teamDetail.equityProduct}</span>
              </Form.Item>
            </div>
          </Col>

          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                initialValue={1}
                name="inputnumber"
                label="单价"
                labelCol={{ span: 6 }}
              >
                <span>{teamDetail.standardPrice}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                initialValue={1}
                name="inputnumberYear"
                label="购买时长"
                labelCol={{ span: 6 }}
              >
                <span>{teamDetail.duration}年</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="datepicker"
                label="创建时间"
                labelCol={{ span: 6 }}
              >
                <span>{teamDetail.orderTime}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="endInputnumberYear"
                label="服务结束时间"
              >
                <span>{teamDetail.serverEndTime}</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="totalPrice"
                label="价格"
                labelCol={{ span: 6 }}
              >
                <span>{teamDetail.totalAmount}</span>
              </Form.Item>
            </div>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          上传支付凭证
        </div>
        <Row gutter={24}>
          <Col className="gutter-row">
            <div style={stylecontacts}>
              <Form.Item name="coverPic" style={{ margin: '15px 0' }}>
                <Upload
                  action={url + '/fileUpload'}
                  accept='.jpg, .png, .gif, .jpeg'
                  headers={{ token: token }}
                  listType="picture-card"
                  fileList={fileList as UploadFile<any>[]}
                  onChange={handFileUpload}
                  beforeUpload={beforeUpload}
                  showUploadList={{ showPreviewIcon: false }}
                >
                  {fileList.length >= 1 ? null : uploadButton}
                </Upload>
                <span className="txt">上传支付凭证，格式jpg、pdf等，文件大小在10M以内</span>
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form>
    </Modal >
  )
}

export default UpdateOrder