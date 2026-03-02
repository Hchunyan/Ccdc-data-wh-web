import React, { useState, useEffect } from 'react'
import { Button, Modal, Form, Input, Radio, DatePicker, Select, Tooltip, Table } from 'antd'
import { message } from 'antd'
import type { SizeType } from 'antd/es/config-provider/SizeContext';
import { apiSearchEncyData, apiSelectChainStructure, addInquiry, apiUpdateProduct, apiselectInquiryComboxList } from 'api';
import { ITeammembersItem, IReportItem, } from 'model';
import { InfoCircleOutlined } from '@ant-design/icons';
import AddPurchased from './dialog/addPurchased';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { ColumnsType } from 'antd/lib/table'
import { BASE_URLS } from 'config/const';
import { useSelector } from 'react-redux';
import { RootState } from 'store';
import { AddInquiryStyle } from './style';
import { setBreadcrumbState } from 'store/slice/title';
import { XhhyBaseVO } from 'Xhhy-common/common';
import moment from 'moment';
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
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
  textAlign: "left",
};
const labelStyle: any = {
  width: '30%',

};
const AddProduct: React.FC = () => {
  // const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const location: any = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get('type');
  const [isAdd, setIsAdd] = useState(true);
  const [loadings, setLoadings] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [size, setSize] = useState<SizeType>('small');
  const [visible, setVisible] = useState(false);
  const [accountItem, setAccountItem] = useState<ITeammembersItem>({} as ITeammembersItem)
  const [reportFromList, setReportFromList] = useState([] as any) // 表格数据
  const [chinnelList, setchinnelList] = useState<Array<XhhyBaseVO>>([]) // 渠道
  const [companyTypeList, setcompanyTypeList] = useState<Array<XhhyBaseVO>>([]) // 企业类型
  const [countryList, setcountryList] = useState<Array<XhhyBaseVO>>([]) // 国家
  const [createdByList, setcreatedByList] = useState<Array<XhhyBaseVO>>([]) // 创建人
  const [dataSourceList, setdataSourceList] = useState<Array<XhhyBaseVO>>([]) // 来源
  const [value, setValue] = useState('');
  const [teamId, setTeamId] = useState('');
  const [id, setId] = useState<string>('');
  const [optionsSech, setOptionsSech] = useState([]);
  let navigator = useNavigate()
  let idCode = searchParams && searchParams.get('id') ? searchParams.get('id').toString() : '';
  let idCounter = 1;
  const generateUniqueId = () => (idCounter++).toString();
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  let timeout: ReturnType<typeof setTimeout> | null;
  // 查询下拉字典  
  const fetchData = () => {
    try {
      apiselectInquiryComboxList({}).then(res => {
        const { chinnelList, companyTypeList, countryList, createdByList, dataSourceList } = res
        setchinnelList(chinnelList) // 渠道的数据
        setcompanyTypeList(companyTypeList)
        setcountryList(countryList) // 国家
        setcreatedByList(createdByList) // 创建人
        setdataSourceList(dataSourceList) // 来源
      })
    } catch (error) {
    }
  }

  const handleOnCreate = (data) => {
    setVisible(false)
    // setVisibleDetails(false)
    setAccountItem(data as ITeammembersItem);
  }
  const resetForm = () => {
    form.resetFields()
    setReportFromList([]);

    if (type == 1) {
      navigator('/inquiry');
    }
  }
  //删除该数据
  const handleDelete = (id: string) => {
    console.log("Deleting ID:", id);
    setReportFromList(reportFromList => {
      const updatedList = reportFromList.filter(item => item.id !== id);
      console.log("Updated List:", updatedList);

      // 更新 ID 为连续的数字
      const newList = updatedList.map((item, index) => ({
        ...item,
        id: (index + 1).toString() // 从 1 开始
      }));

      return newList;
    });
  };

  const onChangeRadio = (e: RadioChangeEvent) => {
    console.log('radio checked', e.target.value);
    setValue(e.target.value);
  };
  const columns: ColumnsType<IReportItem> = [
    { title: 'ID', align: 'center', dataIndex: 'id' },
    { title: '产品名称', align: 'center', dataIndex: 'productName' },
    { title: '采购意向', align: 'center', dataIndex: 'purchaseIntention' },
    { title: '规格要求', align: 'center', dataIndex: 'specRequirements' },
    { title: '包装要求', align: 'center', dataIndex: 'packing' },
    { title: '采购量', align: 'center', dataIndex: 'purchaseQty' },
    { title: '数量单位', align: 'center', dataIndex: 'units' },
    { title: '采购周期', align: 'center', dataIndex: 'procurementCycle' },
    { title: '目标价格', align: 'center', dataIndex: 'targetPrice' },
    { title: '历史供应商', align: 'center', dataIndex: 'historySupplier' },
    {
      title: '操作',
      align: 'center',
      key: 'action',
      render: (_, record: IReportItem) => (
        <Button onClick={() => handleDelete(record.id)} type="link" >
          删除
        </Button>
      ),
    },
  ]

  useEffect(() => {
    fetchData();
  }, [])

  const onFinish = (values: any) => {
    form.validateFields().then(values => {
      setLoadings(true)

      values.detailList = reportFromList
      if (values.inquiryDate) {
        values.inquiryDate = moment(values.inquiryDate).format('YYYY-MM-DD');
      }
      if (values.quotaEndDate) {
        values.quotaEndDate = moment(values.quotaEndDate).format('YYYY-MM-DD');
      }
      console.log('values', values);
      try {
        setLoadings(false)
        addInquiry({
          ...values
        }).then(res => {
          message.success('询单信息添加成功！')
          setLoadings(false);
          resetForm();
        })
      } catch (error) {
        setLoadings(false)
      }
    }).catch(info => {
      setLoadings(false)
      console.log('Validate Failed:', info)
    })

  };
  const handleAdd = (newData: any) => {
    let newId = (reportFromList.length + 1).toString(); // 生成新的 ID

    const newItem = { ...newData, id: newId };
    console.log(newItem, '2222');

    // 将新数据添加到表格数据中
    setReportFromList(reportFromList => [...reportFromList, newItem]);
    setVisible(false);
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };
  const add = () => {
    setVisible(true)
    setTeamId('')
    setAccountItem({} as ITeammembersItem)
  };
  const defaultDate = moment().add(7, 'days');

  // 禁用日期选择
  const disabledDate = (current: moment.Moment) => {
    return current && current < moment().startOf('day');
  };
  return (
    <AddInquiryStyle>
      <Form
        autoComplete="off"
        form={form}
        labelCol={{ span: 4 }}
        wrapperCol={{ span: 8 }}
        layout="horizontal"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        initialValues={{
          inquiryDate: null,
          recommendedSuppFlag: 'Y', // 默认值为 'Y'
          shareContactFlag: 'Y', // 默认值为 'Y'
        }}
        name="horizontal_login"
      >
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          基本信息
        </div>
        <Form.Item name="chinnel" label="渠道"
        >
          {/* chinnelList */}
          <Select placeholder="请选择渠道" getPopupContainer={triggerNode => triggerNode.parentNode}>
            {chinnelList && chinnelList.length ? (chinnelList.map((item) => {
              return (
                <Select.Option value={item.code} key={item.code}>{item.name}</Select.Option>
              )
            })) : ''}
          </Select>
        </Form.Item>
        <Form.Item name="dataSource" label="来源" >
          <Select placeholder="请选择来源" getPopupContainer={triggerNode => triggerNode.parentNode}>
            {dataSourceList && dataSourceList.length ? (dataSourceList.map((item) => {
              return (
                <Select.Option value={item.code} key={item.code}>{item.name}</Select.Option>
              )
            })) : ''}
          </Select>

        </Form.Item>
        {/* <Form.Item name="createdBy" label="创建人" >
          <Select placeholder="请选择创建人" getPopupContainer={triggerNode => triggerNode.parentNode}>
            {createdByList && createdByList.length ? (createdByList.map((item, index) => {
              return (
                <Select.Option value={item.code} key={index}>{item.name}</Select.Option>
              )
            })) : ''}
          </Select>
        </Form.Item> */}
        <Form.Item name="inquiryDate" label="询价日期" >
          <DatePicker style={{ width: '100%' }} getPopupContainer={triggerNode => triggerNode.parentNode} />
        </Form.Item>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          采购商
        </div>
        <Form.Item name="country" label="国家" rules={[{ required: true }]}>
          <Select
            placeholder="请选择国家"
            showSearch
            getPopupContainer={triggerNode => triggerNode.parentNode}
            filterOption={(input, option) =>
              option.children.toLowerCase().includes(input.toLowerCase())
            }
          >
            {countryList && countryList.length ? (
              countryList.map((item) => (
                <Select.Option value={item.code} key={item.code}>
                  {item.name}
                </Select.Option>
              ))
            ) : null}
          </Select>
        </Form.Item>

        <Form.Item name="inquiryCompany" label="公司名称" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="contactName" label="联系人" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="contactPosition" label="联系人职位"  >
          <Input />
        </Form.Item>
        <Form.Item name="email" label="电子邮箱" rules={[
          { required: true, message: '请输入邮箱' },
          {
            pattern: /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,}$/,
            message: '邮箱格式不正确'
          }
        ]}>
          <Input />
        </Form.Item>
        <Form.Item name="contactMobile" label="电话号码"  >
          <Input />
        </Form.Item>
        <Form.Item name="otherContact" label="其他联系信息"  >
          <Input />
        </Form.Item>
        <Form.Item name="companyType" label="企业类型"  >
          {/* companyTypeList */}
          <Select placeholder="请选择企业类型" getPopupContainer={triggerNode => triggerNode.parentNode}>
            {companyTypeList && companyTypeList.length ? (companyTypeList.map((item) => {
              return (
                <Select.Option value={item.code} key={item.code}>{item.name}</Select.Option>
              )
            })) : ''}
          </Select>
        </Form.Item>
        <Form.Item name="industryClassify" label="所属行业"  >
          <Input />
        </Form.Item>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          采购产品
          <Button type="primary" onClick={add} size={size} style={{ marginLeft: '10px' }}>
            添加
          </Button>
          <AddPurchased visible={visible} detailsData={accountItem} onCancel={handleOnCreate} companyId={''} teamId={teamId} onCreate={handleAdd}></AddPurchased>
          <Table
            bordered
            columns={columns}
            dataSource={reportFromList}
            rowKey="id"
            className="mt-10"
            pagination={false}
          />
        </div>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          采购要求
          <Form.Item name="receiveAddress" label="收货地址"  >
            <Input />
          </Form.Item>
          <Form.Item name="quotaEndDate" label="询单有效期"  >
            <DatePicker
              style={{ width: '100%' }}
              defaultValue={defaultDate}
              disabledDate={disabledDate}
              getPopupContainer={triggerNode => triggerNode.parentNode} />
          </Form.Item>
          <Form.Item name="supplementaryNotes" label="备注"  >
            <Input />
          </Form.Item>
        </div>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          隐私设置
          <Form.Item
            name="recommendedSuppFlag"
            label="联系方式是否对其他供应商可见"
            className='labelRadio'
          >
            <Radio.Group onChange={onChangeRadio} value={'Y'}>
              <Radio value={'Y'}>是</Radio>
              <Radio value={'N'}>否</Radio>
            </Radio.Group>
          </Form.Item>
          <Form.Item
            name="shareContactFlag"
            label="是否允许平台推荐其他供应商"
            className='labelRadio'
          >
            <Radio.Group onChange={onChangeRadio} value={'Y'}>
              <Radio value={'Y'}>是</Radio>
              <Radio value={'N'}>否</Radio>
            </Radio.Group>
          </Form.Item>
        </div>
        <div className='BottomFooter'>
          <Form.Item label="">
            <Button type="primary" loading={loadings} htmlType="submit">
              确认提交
            </Button>
          </Form.Item>
        </div>
      </Form>
    </AddInquiryStyle >
  )
}

export default AddProduct