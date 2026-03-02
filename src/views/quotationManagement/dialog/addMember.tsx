import React, { useState, useEffect } from 'react'
import { Modal, Form, Input, Radio, Cascader, Select, InputNumber, Layout, Space, Col, Upload, Row, RadioChangeEvent } from 'antd'
import { message } from 'antd'
import { PlusOutlined } from '@ant-design/icons';
import { apiAuditQuota, apiAuditInquiry, apiSelectMemberComboBox, apiSelectAreaComboxList } from 'api';
import { SelectMember, SelectIndustry } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditTeammembersRequest } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import { BASE_URLS } from 'config/const';
import QueryMember from './queryMember';
import { SearchOutlined } from '@ant-design/icons';
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
const { Search } = Input;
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
  detailsData?: IQuotationReportItem
  onCreate?: () => void
  onCancel?: () => void
  companyId: string,
  teamId: string,
  handleOnCreate?: () => void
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
const AddMember: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, handleOnCreate, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const [userSelect, setUserSelect] = useState([]);
  const [userSelect2, setUserSelect2] = useState([]);
  const [provinceData, setProvinceData] = useState([]);
  const [cityData, setCityData] = useState([]);
  const [districtData, setDistrictData] = useState([]);
  const [province, setCities] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [postTeamId, setTeamId] = useState('');
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [visibleQuery, setVisibleQuery] = useState(false);
  const [value, setValue] = useState('通过');
  const [teamdata, setTeamdata] = useState<any>({});
  const [accountItem, setAccountItem] = useState<IQuotationReportItem>({} as IQuotationReportItem)
  const [fileList, setFileList] = useState<UploadFile[]>([
    // {
    //   uid: '-1',
    //   name: 'image.png',
    //   status: 'done',
    //   url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    // },
  ]);
  const onChangeRadio = (e: RadioChangeEvent) => {
    console.log('radio checked', e.target.value);
    setValue(e.target.value);
  };
  const onTeamSelect = (data: any) => {
    console.log(data, '2342346')
    setTeamdata(data)
    detailsData.teamName = data.companyName;
    detailsData.createdBy = data.realName;
    detailsData.followPersonId = data.teamUserId;
    detailsData.followPersonName = data.realName;
    form.setFieldsValue({
      teamId: data.companyId,
      teamUserId: data.teamUserId,
      teamName: data.companyName,
      followPersonName: data.realName
    })
  }
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  const onChangeIndustry = (value: string) => {
    console.log(value);
  };
  useEffect(() => {
    if (visible) {
      if (detailsData.id) {
        setIsAdd(false)
        console.log(detailsData);
        form.setFieldsValue({
          teamName: '',
          productName: detailsData.productNameDetail,
          rejectMsg: detailsData.rejectMsg,
          auditFlag: '通过',
          followPersonId: detailsData.followPersonId,
          followPersonName: '',
          id: detailsData.id,
          quotaIntegral: 88,
          teamId: detailsData.teamId,
          teamUserId: detailsData.teamUserId
        });
      } else {
        //form初始化
        form.resetFields()
        setIsAdd(true)
      }
    }
  }, [detailsData, visible, teamId])
  const onSubmit = (values: any) => {
    // values.teamId = teamId
    console.log(777, values);
    let Params = values;
    // if (detailsData.id) {
    Params.id = detailsData.id
    // Params.teamId = teamdata.companyId
    // Params.teamUserId = teamdata.teamUserId
    console.log(values);
    if (Params.auditFlag === false) {
      if (!values.rejectMsg) {
        message.error('审核不通过时，原因必填');
        setLoadings(false);
      } else {
        try {
          apiAuditQuota(Params).then(res => {
            onCreate()
            setIsAdd(false)
            setLoadings(false)
            message.success('报价单审核成功！')
          }).catch(err => {
            setLoadings(false)
            console.log(`错误代码:${err.code}, ${err.message}`)
          })
        } catch (error) {
          setLoadings(false)
        }
      }
    } else {
      try {
        apiAuditQuota(Params).then(res => {
          onCreate()
          setIsAdd(false)
          setLoadings(false)
          message.success('报价单审核成功！')
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    }
  }
  const onSearch = (value: any, info: any) => {
    console.log(info, value);
    setVisibleQuery(true);
  };
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Modal
      destroyOnClose
      open={visible}
      title='报价单审核'
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
      width={700}
      onOk={() => {
        form
          .validateFields()
          .then(values => {
            // antd bug
            setLoadings(true)
            onSubmit(values)
          })
          .catch(info => {
            console.log('Validate Failed:', info)
          })
      }}
    >
      <Form
        autoComplete="off"
        form={form}
        {...formItemLayout}
        // initialValues={{ layout: formLayout }}
        name="addTean"
      >
        {/* <div id="information1" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          积分兑现信息
        </div> */}
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="auditFlag"
              label="审核结果"
              labelCol={{
                style: { width: 120 }
              }}
              wrapperCol={{
                style: { width: 'calc(100% - 120px)' }
              }}
              rules={[
                { required: true, message: '请选择审核结果' },
              ]}
            >
              <Radio.Group onChange={onChangeRadio} value={value}>
                <Radio value={true}>通过</Radio>
                <Radio value={false}>拒绝</Radio>
              </Radio.Group>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="rejectMsg"
                label="原因"
                labelCol={{
                  style: { width: 120 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 120px)' }
                }}
              >
                <TextArea
                  showCount
                  maxLength={100}
                  style={{ height: 100, width: '300px', marginBottom: 24 }}
                  onChange={onChange}
                  placeholder="审核说明"
                />
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form>
      {/* <QueryMember visibleQuery={visibleQuery} onTeamSelect={onTeamSelect} detailsData={accountItem} onCancel={() => setVisibleQuery(false)} companyId={''} teamId={teamId}></QueryMember> */}
    </Modal >
  )
}

export default AddMember