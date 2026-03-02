import React, { useState, useEffect } from 'react'
import { Modal, Form, Input, Radio, Cascader, Button, InputNumber, Layout, Image, Space, Col, Table, Row } from 'antd'
import { message } from 'antd'
import { PlusOutlined } from '@ant-design/icons';
import { apiAddMember, apiUpdateMember, apiSelectMemberComboBox, apiSelectAreaComboxList } from 'api';
import { SelectMember, SelectIndustry } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditTeammembersRequest, Pagination, PageParams } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import { BASE_URLS } from 'config/const';
import type { RadioChangeEvent } from 'antd';
import type { ColumnsType } from 'antd/es/table';

interface DataType {
  key: React.Key;
  name: string;
  age: number;
  address: string;
}

const columns: ColumnsType<DataType> = [
  { title: '专家团队名称', align: 'center', dataIndex: 'name', },
  { title: '专家姓名', align: 'center', dataIndex: 'age', },
  { title: '专家手机号', align: 'center', dataIndex: 'address' },
  { title: '邮箱', align: 'center', dataIndex: 'address' },
  { title: '职位', align: 'center', dataIndex: 'address' },
];

const data: DataType[] = [];
for (let i = 0; i < 46; i++) {
  data.push({
    key: i,
    name: `Edward King ${i}`,
    age: 32,
    address: `London, Park Lane no. ${i}`,
  });
}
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
  const [value, setValue] = useState('通过');
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [loading, setLoading] = useState(false);

  const start = () => {
    setLoading(true);
    // ajax request after empty completing
    setTimeout(() => {
      setSelectedRowKeys([]);
      setLoading(false);
    }, 1000);
  };

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };
  const onSelectType = (electedRowKeys, selectedRows) => {
    console.log('selected ', electedRowKeys, selectedRows);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    onSelect: onSelectType
  };
  const hasSelected = selectedRowKeys.length > 0;
  const onChangeRadio = (e: RadioChangeEvent) => {
    console.log('radio checked', e.target.value);
    setValue(e.target.value);
  };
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
  const onSelect = (selectedRowKeys, selectedRows) => {
    console.log(selectedRowKeys, selectedRows)
  }
  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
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
    if (checkvisible) {
      getSelectIndustry();
      getSelectAreaComboxList();
      if (detailsData.id) {
        setIsAdd(false)
        console.log(detailsData);
        form.setFieldsValue({
          mobile: detailsData.mobile,
          email: detailsData.email,
          id: detailsData.id,
          memberName: detailsData.memberName,
          teamId: detailsData.teamName,
        });
      } else {
        //form初始化
        form.resetFields()
        setIsAdd(true)
      }
    }
  }, [checkvisible, teamId])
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
      open={checkvisible}
      title='询单自动推荐'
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
        // initialValues={{ layout: formLayout }}
        name="addTean"
      >
        <div id="information1"
          style={{
            lineHeight: '40px',
            fontSize: '16px',
            marginBottom: '10px'
          }}>
          <span style={contactsName}></span>
          询单信息
        </div>
        <Row gutter={24}>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberName"
              label="询单编号"
            >
              <span>6336772847</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberName"
              label="采购商"
            >
              <span>6336772847</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberName"
              label="询盘商品明细"
            >
              <span>6336772847</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberName"
              label="数量"
            >
              <span>6336772847</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberName"
              label="规格"
            >
              <span>6336772847</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={12}>
            <Form.Item
              name="memberName"
              label="省份"
            >
              <span>6336772847</span>
            </Form.Item>
          </Col>
        </Row>
        <div id="information1" style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          自动匹配供应商信息
        </div>
        <div>
          <div style={{ marginBottom: 16 }}>
            <Button type="primary" onClick={start} style={{ marginRight: '10px' }} disabled={!hasSelected} loading={loading}>
              匹配供应商
            </Button>
            <Button type="primary" onClick={start} disabled={!hasSelected} loading={loading}>
              删除供应商
            </Button>
            <span style={{ marginLeft: 8 }}>
              {hasSelected ? `Selected ${selectedRowKeys.length} items` : ''}
            </span>
          </div>
          <Table
            bordered
            onChange={onSelect}
            rowSelection={rowSelection}
            columns={columns}
            dataSource={data}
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
            }} />
        </div>
      </Form>
    </Modal >
  )
}

export default CheckMember