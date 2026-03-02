import React, { useState, useEffect } from 'react'
import { Modal, Form, Input, Radio, Cascader, Select, InputNumber, Layout, Image, Space, Col, Upload, Row } from 'antd'
import { message } from 'antd'
import { PlusOutlined } from '@ant-design/icons';
import { apiAddMember, apiCancelQuota, apiSelectMemberComboBox, apiSelectAreaComboxList } from 'api';
import { SelectMember, SelectIndustry } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditTeammembersRequest } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import { BASE_URLS } from 'config/const';
import type { RadioChangeEvent } from 'antd';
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
  checkvisible?: boolean
  detailsData?: IQuotationReportItem
  onCreate?: () => void
  onCancel?: () => void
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
const CheckMember: React.FC<FormProps> = (props: FormProps) => {
  const { checkvisible, onCancel, onCreate, detailsData, companyId, teamId } = props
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
  const [value, setValue] = useState('通过');
  const [fileList, setFileList] = useState<UploadFile[]>([
    // {
    //   uid: '-1',
    //   name: 'image.png',
    //   status: 'done',
    //   url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    // },
  ]);

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  useEffect(() => {
    if (checkvisible) {
      if (detailsData.id) {
        console.log(detailsData);
        form.setFieldsValue({
          id: detailsData.id,
          cancelRemarks: '',
        });
      }
    }
  }, [checkvisible, teamId])
  const onSubmit = (values: IAddEditTeammembersRequest) => {
    // values.teamId = teamId
    console.log(777, values);
    if (detailsData.id) {
      values.id = detailsData.id
      try {
        apiCancelQuota(values).then(res => {
          onCreate()
          setLoadings(false)
          form.setFieldsValue({
            cancelRemarks: '',
          });
          message.success('取消成功！')
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    }
  }
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  let title = teamId ? '编辑成员' : '新增成员'
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Modal
      destroyOnClose
      open={checkvisible}
      title='取消报价单'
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
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="cancelRemarks"
                label="取消说明"
                rules={[
                  { required: true, message: '请输入取消说明' },
                ]}
                labelCol={{
                  style: { width: 80 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 80px)' }
                }}
              >
                <TextArea
                  showCount
                  maxLength={300}
                  style={{ height: 100, width: '300px', marginBottom: 24 }}
                  onChange={onChange}
                  placeholder="请输入取消说明"
                />
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form>
    </Modal >
  )
}

export default CheckMember