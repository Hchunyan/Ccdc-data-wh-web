import React, { useState, useEffect } from 'react'
import { Upload, Modal, Form, Input, Radio, Cascader, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { message } from 'antd'
import { apiAddTeam, apiUpdateTeam, apiSelectIndustryComboxList, apiSelectAreaComboxList } from 'api';
import { UserSelectItem, SelectIndustry } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditTeammembersRequest } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { PlusOutlined } from '@ant-design/icons';
const url = BASE_URLS[process.env.REACT_APP_ENV];
const token = localStorage.getItem('token');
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
  textAlign: 'left',
  // minHeight: 120,
  // lineHeight: '120px',
  // color: '#fff',
  // backgroundColor: '#108ee9',
};
const labelStyle: any = {
  width: '30%',

};
const hideInput: any = {
  width: 0,
  height: 0,
  position: 'absolute',
  top: '-100000px',
  opacity: 0
}
const AddAccount: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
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
  const handleProvinceChange = (value: CityName) => {
    console.log(value);
    setCities(value)
    let areaId = '';
    provinceData.map((item: any) => {
      if (item.areaName === value) {
        areaId = item.areaId;
      }
    })
    form.setFieldsValue({
      city: '',
      district: ''
    });
    getSelectAreaComboxList2(areaId)
  };
  const handleProvinceChange2 = (value: CityName) => {
    console.log(value);
    setCity(value)
    let areaId = '';
    cityData.map((item: any) => {
      if (item.areaName === value) {
        areaId = item.areaId;
      }
    })
    form.setFieldsValue({
      district: ''
    });
    getSelectAreaComboxList3(areaId)
  };
  const handleProvinceChange3 = (value: CityName) => {
    // console.log(value);
    setDistrict(value)
  };

  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  const onChangeIndustry = (value: string) => {
    console.log(value);
    // setIndustryId(value);
    let industryId = '';
    userSelect.map((item: any) => {
      if (item.industryName === value) {
        industryId = item.industryId;
      }
    })
    form.setFieldsValue({
      industry2List: [],
    });
    getSelectindustry2List(industryId);
  };
  useEffect(() => {
    if (visible) {
      getSelectIndustry();
      getSelectAreaComboxList();
      if (detailsData.id) {
        setIsAdd(false)
        console.log(detailsData);
        form.setFieldsValue({
          mobile: detailsData.mobile,
          province: detailsData.province,
          address: detailsData.address,
          city: detailsData.city,
          custEnterName: detailsData.custEnterName,
          district: detailsData.district,
          email: detailsData.email,
          industry1: detailsData.industry1,
          industry2List: detailsData.industry2List,
          industry3: detailsData.industry3,
          memberName: detailsData.memberName,
          profiles: detailsData.profiles,
          teamName: detailsData.teamName,
          id: detailsData.id
        });
      } else {
        //form初始化
        form.resetFields()
        setIsAdd(true)
      }
    }
  }, [visible, teamId])
  const onSubmit = (values: IAddEditTeammembersRequest) => {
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
      values.id = detailsData.id
      try {
        apiUpdateTeam(values).then(res => {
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
      try {
        apiAddTeam(values).then(res => {
          console.log('apiAddTeam', res);
          onCreate()
          setIsAdd(false)
          setLoadings(false)
          message.success('新增成功！')
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    }
  }
  /** 行业下拉框 */
  const getSelectIndustry = () => {
    try {
      apiSelectIndustryComboxList({ industryId: 0 }).then(res => {
        setUserSelect(res)
      })
    } catch (error) {
    }
  }
  // 行业2级下拉框
  const getSelectindustry2List = (industryId: string) => {
    try {
      apiSelectIndustryComboxList({ industryId: industryId }).then(res => {
        setUserSelect2(res)
      })
    } catch (error) {
    }
  }
  // 省市区1级下拉框
  const getSelectAreaComboxList = () => {
    try {
      apiSelectAreaComboxList({ areaId: 1 }).then(res => {
        setProvinceData(res)
      })
    } catch (error) {
    }
  }
  // 省市区2级下拉框
  const getSelectAreaComboxList2 = (areaId) => {
    try {
      apiSelectAreaComboxList({ areaId: areaId }).then(res => {
        setCityData(res)
      })
    } catch (error) {
    }
  }
  // 省市区3级下拉框
  const getSelectAreaComboxList3 = (areaId) => {
    try {
      apiSelectAreaComboxList({ areaId: areaId }).then(res => {
        setDistrictData(res)
      })
    } catch (error) {
    }
  }
  const [fileList, setFileList] = useState<UploadFile[]>([
    // {
    //   uid: '-1',
    //   name: 'image.png',
    //   status: 'done',
    //   url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    // },
  ]);
  /** 判断文件大小 */
  const beforeUpload = (file: File) => {
    const isLt5M = file.size / 1024 / 1024 < 10;
    console.log('isLt10M', isLt5M);
    if (!isLt5M) {
      message.error('上传图片的大小不能超过 10M!');
      return false;
    }
  }
  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>点击上传</div>
    </div>
  );
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  let title = '新建批量导入'
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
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
  return (
    <Modal
      destroyOnClose
      open={visible}
      title={title}
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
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
            console.log('Validate Failed:', info)
          })
      }}
    >
      <Form
        autoComplete="off"
        form={form}
        {...formItemLayout}
        initialValues={{ industry2List: [] }}
        // initialValues={{ layout: formLayout }}
        name="addTean"
      >
        {/* <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          团队信息
        </div>
        <Row gutter={16}>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="teamName"
              label="团队名称"
              rules={[
                { required: true, message: '请输入团队名称' }
              ]}
            >
              <Input autoComplete="off" placeholder='请输入团队名称' />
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
                rules={[
                  { required: true, message: '请输入联系人' }
                ]}
              >
                <Input type="text" autoComplete="off" placeholder="请输入联系人" />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="mobile"
                label="手机号"
                rules={[
                  { required: true, message: '请输入手机号' },
                  {
                    pattern: /^1[3456789]\d{9}$/,
                    message: '手机号码格式不正确'
                  }
                ]}
              >
                <Input autoComplete="off" type="text" disabled={teamId ? true : false} placeholder='请输入手机号' />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="email"
                label="邮箱"
                rules={[
                  { required: false, message: '请输入邮箱' },
                  {
                    pattern: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,}$/,
                    message: '邮箱格式不正确'
                  }
                ]}
              >
                <Input autoComplete="off" type="text" placeholder='请输入邮箱' />
              </Form.Item>
            </div>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          所属企业
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="custEnterName"
                label="企业名称"
              >
                <Input autoComplete="off" type="text" placeholder="请输入企业名称" />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <Row gutter={24}>
              <Col className="gutter-row" span={8}>
                <Form.Item label="行业" labelCol={{ span: 9 }} name="industry1">
                  <Select placeholder="请选择行业" style={{ width: 160 }} allowClear showArrow onChange={onChangeIndustry}>
                    {userSelect.map((item: SelectIndustry) => {
                      return (
                        <Select.Option value={item.industryName} key={item.industryId}>{item.industryName}</Select.Option>
                      )
                    })}
                  </Select>
                </Form.Item>
              </Col>
              <Col className="gutter-row" span={16}>
                <Form.Item label="" name="industry2List">
                  <Select placeholder="请选择行业" mode="multiple" maxTagCount='responsive' style={{ width: 494 }} showArrow allowClear>
                    {userSelect2.map((item: SelectIndustry) => {
                      return (
                        <Select.Option value={item.industryName} key={item.industryId}>{item.industryName}</Select.Option>
                      )
                    })}
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Col>
          <Col className="gutter-row" style={{ position: "relative", left: '50px', width: 360 }} span={18}>
            <Space wrap>
              <Form.Item label="地址" labelCol={{ span: 6 }} name="province">
                <Select
                  placeholder="请选择省"
                  style={{ width: 120 }}
                  value={province}
                  onChange={handleProvinceChange}
                >
                  {provinceData.map((item: any) => {
                    return (
                      <Select.Option value={item.areaName} key={item.areaId}>{item.areaName}</Select.Option>
                    )
                  })}
                </Select> */}
        {/* <Select
                placeholder="请选择市"
                style={{ width: 120 }}
                // value={secondCity}
                onChange={handleProvinceChange2}
              >
                {cityData.map((item: any) => {
                  return (
                    <Select.Option value={item.areaName} key={item.areaId}>{item.areaName}</Select.Option>
                  )
                })}
              </Select>
              <Select
                placeholder="请选择区"
                style={{ width: 120 }}
                // value={district}
                onChange={handleProvinceChange3}
              >
                {districtData.map((item: any) => {
                  return (
                    <Select.Option value={item.areaName} key={item.areaId}>{item.areaName}</Select.Option>
                  )
                })}
              </Select> */}

        {/* </Form.Item>
              <Form.Item label="" name="city">
                <Select
                  placeholder="请选择市"
                  style={{ width: 120 }}
                  value={city}
                  onChange={handleProvinceChange2}
                >
                  {cityData.map((item: any) => {
                    return (
                      <Select.Option value={item.areaName} key={item.areaId}>{item.areaName}</Select.Option>
                    )
                  })}
                </Select>
              </Form.Item>
              <Form.Item label="" name="district">
                <Select
                  placeholder="请选择区"
                  style={{ width: 120 }}
                  // value={district}
                  onChange={handleProvinceChange3}
                >
                  {districtData.map((item: any) => {
                    return (
                      <Select.Option value={item.areaName} key={item.areaId}>{item.areaName}</Select.Option>
                    )
                  })}
                </Select>
              </Form.Item>
            </Space>
          </Col>
          <Col className="gutter-row" span={6}>
            <Form.Item
              style={{ position: "relative", left: '-100px', width: 360 }}
              className='gutterAdder'
              name="address"
              label=""
            >
              <Input autoComplete="off" placeholder="请输入地址详情" />
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <div style={stylecontacts}>
              <Form.Item
                name="profiles"
                label="简介"
              >
                <TextArea
                  autoComplete="off"
                  showCount
                  maxLength={100}
                  style={{ height: 100, marginBottom: 24 }}
                  onChange={onChange}
                  placeholder="请输入简介"
                />
              </Form.Item>
            </div>
          </Col>
        </Row> */}
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          上传支付凭证
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="profiles"
                label="导入识别方式"
              >
                <span>一级节点名称+二级节点名称 + 三级节点名称 + 四级节点名称【唯一识别】</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item label="导入识别方式" name="coverPic">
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
                <span className="txt">1.下载模板【唯一识别：一级节点名称 + 二级节点名称 + 三级节点名称 + 四级节点名称】</span>
                <div>
                  2.上传需要导入的文件
                  当前仅支持.xls格式或.xlsx格式文件（文件大小在20M以内且行数在10万以内，若超出限制，请分批导入），请使用Office 2010及以上版本，否则可能出现乱码 必须严格按照模板内容填入客户数据，否则可能会出现导入异常
                </div>
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form >
    </Modal >
  )
}

export default AddAccount