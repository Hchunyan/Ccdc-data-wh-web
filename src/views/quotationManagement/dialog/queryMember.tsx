import React, { useState, useEffect, useRef } from 'react'
import { Modal, Form, Input, Table, Button, Select, InputNumber, Layout, Space, Col, Upload, Row } from 'antd'
import { message } from 'antd'
import { PlusOutlined } from '@ant-design/icons';
import { apiAddMember, apiUpdateMember, apiSelectMemberList, apiSelectMemberComboBox, apiSelectAreaComboxList } from 'api';
import { SelectMember, SelectIndustry } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditTeammembersRequest, Pagination, PageParams } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import type { FormInstance } from 'antd/es/form';
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import type { DatePickerProps } from 'antd';
import { BASE_URLS } from 'config/const';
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
  visibleQuery?: boolean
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
const QueryMember: React.FC<FormProps> = (props: FormProps) => {
  const { visibleQuery, onCancel, onCreate, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm();
  const [formQuery] = Form.useForm();
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const formRef = React.useRef<FormInstance>(null);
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
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const columns: ColumnsType<IQuotationReportItem> = [
    { title: '会员ID', align: 'center', dataIndex: 'teamName', },
    { title: '会员手机', align: 'center', dataIndex: 'teamName', },
    { title: '姓名', align: 'center', dataIndex: 'mobile' },
    { title: '可用积分', align: 'center', dataIndex: 'createdTime' },
    { title: '指定跟进人', align: 'center', dataIndex: 'createdTime' },
    { title: '公司名称', align: 'center', dataIndex: 'lastUpdateTime' },
    { title: '申请时间', align: 'center', dataIndex: 'enableState' },
    { title: 'VIP会员标识', align: 'center', dataIndex: 'activeState' },
    { title: '审核状态', align: 'center', dataIndex: 'enableState' },
  ]
  const [fileList, setFileList] = useState<UploadFile[]>([
    // {
    //   uid: '-1',
    //   name: 'image.png',
    //   status: 'done',
    //   url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    // },
  ]);
  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  const onSelect = (selectedRowKeys, selectedRows) => {
    console.log(selectedRowKeys, selectedRows)
  }
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };
  const onSelectType = (electedRowKeys, selectedRows) => {
    console.log('selected ', electedRowKeys, selectedRows);
  };
  const rowSelection: any = {
    type: 'radio',
    selectedRowKeys,
    onChange: onSelectChange,
    onSelect: onSelectType
  };
  const getSelectMemberList = () => {
    try {
      apiSelectMemberList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize })
        setTeamManagementList(res.pageData);
      })
    } catch (error) {
    }
  }
  const handleProvinceChange = (value: CityName) => {
    console.log(value);
    setCities(value)
    let areaId = '';
    provinceData.map((item: any) => {
      if (item.areaName === value) {
        areaId = item.areaId;
      }
    })
    getSelectAreaComboxList2(areaId)
  };
  // 刷新
  const handleSubmit = () => {
    form.validateFields().then(params => {
      console.log('values', params);
      if (params.rangePicker) {
        params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
        params.startTime = params.rangePicker[0];
        params.endTime = params.rangePicker[1];
      }
      let pageParams = { pageNumber: 1, pageSize: 10 }
      setParamsQuery(params)
      setPageParams(pageParams)
      // getSelectMemberList();
      try {
      } catch (error) {
      }
    }).catch(info => {
      console.log('Validate Failed:', info)
    })

  };
  const onReset = () => {
    formRef.current?.resetFields();
    let pageParams = { pageNumber: 1, pageSize: 10 }
    setParamsQuery({})
    setPageParams(pageParams)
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
    getSelectAreaComboxList3(areaId)
  };
  const handleProvinceChange3 = (value: CityName) => {
    // console.log(value);
    setDistrict(value)
  };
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
  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>点击上传</div>
    </div>
  );
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  const onChangeIndustry = (value: string) => {
    console.log(value);
  };
  useEffect(() => {
    if (visibleQuery) {
      getSelectMemberList();
      // getSelectIndustry();
      // getSelectAreaComboxList();
      if (detailsData.id) {
        setIsAdd(false)
        console.log(detailsData);
        form.setFieldsValue({
          id: detailsData.id,
        });
      } else {
        //form初始化
        form.resetFields()
        setIsAdd(true)
      }
    }
  }, [visibleQuery, teamId, pageParams, paramsQuery])
  const onSubmit = (values: IAddEditTeammembersRequest) => {
    // values.teamId = teamId
    console.log(777, values);
    if (detailsData.id) {
      values.id = detailsData.id
      try {
        apiUpdateMember(values).then(res => {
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
        apiAddMember(values).then(res => {
          console.log('apiAddMember', res);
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
      apiSelectMemberComboBox({}).then(res => {
        setUserSelect(res)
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
  const onSearch = (value, info) => {
    console.log(info, value);
  };
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  let title = teamId ? '编辑成员' : '新增成员'
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Modal
      destroyOnClose
      open={visibleQuery}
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
      <div>
        <div className="RealTimeListqueryFrom">
          <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
            <Form.Item label="审核状态" style={{ marginBottom: '10px' }} name="enableState">
              <Select placeholder="请选择" getPopupContainer={triggerNode => triggerNode.parentNode}>
                <Select.Option value='启用'>启用</Select.Option>
                <Select.Option value='停用'>停用</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="mobile"
              label="会员手机"
            >
              <Input autoComplete="off" placeholder="请输入会员手机" />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: '10px' }}
              name="memberName"
              label="会员名称"
            >
              <Input autoComplete="off" placeholder="请输入会员名称" />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: '10px' }}
              name="teamName"
              label="公司名称"
            >
              <Input autoComplete="off" placeholder="请输入公司名称" />
            </Form.Item>
            <Form.Item label="" style={{ marginBottom: '10px' }} name="rangePicker">
              <div className="queryBtn">
                <Button type="primary" style={{ marginRight: '10px' }} onClick={handleSubmit}>查询</Button>
                <Button htmlType="button" onClick={onReset}>重置</Button>
              </div>
            </Form.Item>
          </Form>
        </div>
        <div className='RealTimeListqueryFromTable'>
          <Table
            bordered
            onChange={onSelect}
            onRow={(record, index) => {
              return {
                onClick: (event) => {
                  console.log(event, 'event', record)
                  let setSelected = [`${record.id}`]
                  setSelectedRowKeys(setSelected);

                }, // 点击行
                // onDoubleClick: (event) => {console.log(event, 'event')},
                // onContextMenu: (event) => {console.log(event, 'event')},
                // onMouseEnter: (event) => {console.log(event, 'event')}, // 鼠标移入行
                // onMouseLeave: (event) => {console.log(event, 'event')},
              };
            }}
            rowSelection={rowSelection}
            columns={columns}
            dataSource={teamManagementList}
            rowKey={'id'}
            className="mt-10"
            // pagination={false}
            pagination={{
              total: pagination.totalSize,
              showSizeChanger: true,
              showQuickJumper: true,
              defaultCurrent: 1,
              defaultPageSize: 10,
              current: pageParams.pageNumber,
              pageSize: pageParams.pageSize,
              showTotal: total => `共 ${total} 条`,
              onChange: (page, pageSize) => handlePageChange(page, pageSize)
            }}
          />
        </div>

      </div>

    </Modal >
  )
}

export default QueryMember