import React, { useState, useEffect } from 'react'
import { Switch, Table, AutoComplete, Button, Modal, Form, Input, InputNumber, DatePicker, Select, Layout, Space, Col, Upload, Row, SelectProps } from 'antd'
import { message } from 'antd'
import type { ColumnsType } from 'antd/es/table';
import type { TableRowSelection } from 'antd/es/table/interface';
import {
  PlusOutlined,
  PlusCircleOutlined,
  CloseOutlined,
  CaretUpOutlined,
  CaretDownOutlined,
  ExclamationCircleOutlined,
  MinusCircleOutlined
} from '@ant-design/icons';
import { apiDeleteProduct, apiSelectUpProductList, apiProductStreamDisplay, apiAddUpDownProduct, apiSelectProductStreamDetailList, apiSelectProductStreamDetailBasic, apiUpdateUpDownProduct, apiDeleteUpDownProduct } from 'api';
import { UserSelectItem, SelectIndustry } from 'Xhhy-common/common';
import { Pagination, PageParams, ITeammembersItem, ITeammembersReportQuery, IAddEditTeammembersRequest } from 'model'
import { UploadFile } from 'antd/lib/upload/interface';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { useSelector } from 'react-redux';
import type { RangePickerProps } from 'antd/es/date-picker';
import { RootState } from 'store';
import { AddProductStyle } from './style';
import { setBreadcrumbState } from 'store/slice/title';
import { Console } from 'console';
import moment from 'moment';
import { display } from 'html2canvas/dist/types/css/property-descriptors/display';
import BatchImport from './dialog/batchImport';
import { teamNameHide, phoneHide, nameHide, emailHide, addChildNode, getChildNode, updateNode } from 'utils/index';
const { RangePicker } = DatePicker;
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
const { Search } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
type CityName = keyof typeof cityData;
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
// interface FormProps {
//   visible?: boolean
//   detailsData?: ITeammembersItem
//   onCreate: () => void
//   onCancel: () => void
//   companyId: string,
//   teamId: string,
// }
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
  marginRight: '200px',
  width: '240px'
};
const labelStyle: any = {
  width: '30%',

};
const AddProduct: React.FC = () => {
  const { confirm } = Modal;
  // const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const navigator = useNavigate()
  const dispatch = useDispatch();
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const [userSelect2, setUserSelect2] = useState([]);
  let timeout2: ReturnType<typeof setTimeout> | null;
  const [userSelect, setUserSelect] = useState([
    {
      code: '大',
      name: '大'
    },
    {
      code: '中',
      name: '中'
    },
    {
      code: '小',
      name: '小'
    }
  ]);
  const [addState, setAddState] = useState('1');
  const [productDetailBasic, setProductDetailBasic] = useState({} as any);
  const [productCode, setProductCode] = useState<String>('');
  const [visible, setVisible] = useState(false);
  const [visibleImport, setVisibleImport] = useState(false);
  const [formModel] = Form.useForm();
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  let id = searchParams && searchParams.get('id') ? searchParams.get('id').toString() : '';
  const [upProductDetail, setUpProductDetail] = useState<any>({});
  const [upList, setUpList] = useState([{
    customLevelDesc: "",
    upId: "",
    upNameCn: ""
  }] as any);
  const onSearch = (value: string) => {
    console.log(value);
    handleSubmit(value);
  };
  const onCancel = (data: any) => {
    setVisible(false);
  }
  // 刷新
  const handleSubmit = (value) => {
    console.log('values', value);
    let pageParams = { pageNumber: 1, pageSize: 10 }
    setParamsQuery({ keyword: value, productCode: productDetailBasic.productCode })
    setPageParams(pageParams);
    console.log(productCode, 'productCodeproductCodeproductCode')
    // getSelectTeamList();
    try {
    } catch (error) {
    }
  };
  const getSelectTeamList = (code) => {
    try {
      apiSelectProductStreamDetailList({ ...paramsQuery, ...pageParams, productCode: code }).then(res => {
        setPagination({ totalSize: res.totalSize })
        setTeamManagementList(res.pageData);
      })
    } catch (error) {
    }
  }
  /** 添加上游产品 */
  const addSpecifications = (index: number) => {
    upList.push({
      customLevelDesc: "",
      upId: "",
      upNameCn: ""
    });
    setUpList([...upList]);
    // setSkuListFun();
  }
  /** 删除规格值 */
  const deleteSpecificationsVal = (index: number) => {
    upList.splice(index, 1);
    setUpList([...upList]);
  }
  const onChangeIndustry = (value: string, index) => {
    console.log(value);
    upList[index].customLevelDesc = value;
    setUpList([...upList]);
  };
  const onChangeIndustry2 = (value, index) => {
    console.log(value, index);
    upList[index].upId = value;
    userSelect2.map((item: any) => {
      if (item.code === value) {
        upList[index].upNameCn = item.name;
      }
    })
    setUpList([...upList]);
    // upList[index].upNameCn = value;
    // setClassifyName(data.classifyName)
  };
  const creatReport = (record) => {
    console.log(record);
    setVisible(true);
    setAddState('1');
    setUpProductDetail(record);
    setUpList([{
      customLevelDesc: "",
      upId: "",
      upNameCn: ""
    }])
  }
  //启用成员
  const upenableMember = (record) => {
    confirm({
      title: '删除提示',
      icon: <ExclamationCircleOutlined />,
      content: '该节点及所有下级节点节点都将被删除，确定删除？',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiDeleteUpDownProduct({ id: record.id }).then(res => {
          message.success('删除成功！')
          getDetail();
        })
      }
    })
  }
  // 编辑
  const updateTeam = (record: any) => {
    // onUpdated(e);
    console.log(record, 'record')
    setVisible(true);
    setAddState('2');
    setUpProductDetail(record);
    let upListItem = {
      customLevelDesc: record.customLevelDesc,
      upId: record.upId,
      upNameCn: record.upNameCn
    }
    upList[0] = upListItem
    setUpList(upList);
    // handleSearch2(record.upNameCn);
    // const newNode = {
    //   key: 42,
    //   name: '燕子提交',
    //   age: 18,
    //   address: 'London No. 4 Lake Park',
    //   // children: []
    // };
    // addChildNode(e.key, newNode, teamManagementList); // 在key为1的节点下添加新节点，应返回true
    // setTeamManagementList([...teamManagementList])
    // console.log(e, '11111111111', teamManagementList)
    // updateNode(e.key, '燕子11111', teamManagementList);
    // const list = [...teamManagementList];
    // setTeamManagementList(list);
    // setForceRender(!forceRender);
    // console.log(e, '222222222', teamManagementList)
  }

  interface DataType {
    displayFlag: string;
    specsFlag: boolean;
    specsDesc: any;
    upProductDetailList: any;
    key: React.ReactNode;
    name: string;
    age: number;
    address: string;
    children?: DataType[];
  }
  const onChangeSwitch = (data) => {
    console.log(data);
    let displayFlag = '';
    if (data.displayFlag == '是') {
      displayFlag = '否';
    } else {
      displayFlag = '是';
    }
    apiProductStreamDisplay({ displayFlag: displayFlag, id: data.id, upNameCn: data.upNameCn }).then(res => {
      getSelectTeamList(productDetailBasic.productCode);
      // updateNodeFlag(data.id, displayFlag, teamManagementList);
      // const list = [...teamManagementList];
      // setTeamManagementList(list);
      // setForceRender(!forceRender);
    })
  };
  const columns: ColumnsType<DataType> = [
    {
      title: '规格',
      dataIndex: 'specsDesc',
      key: 'specsDesc',
      render: (text, record) => (
        <Space size="middle">
          {record.specsFlag ? <span>{text}</span> : ''}
        </Space>
      )
    },
    {
      title: '2上游产品',
      dataIndex: 'upNameCn',
      key: 'upNameCn',
    },
    {
      title: '用量级别',
      dataIndex: 'customLevelDesc',
      key: 'customLevelDesc',
    },
    {
      title: '创建人',
      dataIndex: 'addPerson',
      key: 'addPerson',
    },
    {
      title: '创建时间',
      dataIndex: 'addDate',
      key: 'addDate',
    },
    {
      title: '更新人',
      dataIndex: 'lastUpdatePerson',
      key: 'lastUpdatePerson',
    },
    {
      title: '更新时间',
      dataIndex: 'lastUpdateDate',
      key: 'lastUpdateDate',
    },
    {
      title: '状态', align: 'center', dataIndex: 'displayFlag',
      render: (text, record) => (
        <Space size="middle">
          <Switch checked={record.displayFlag == '是' ? true : false} onChange={() => onChangeSwitch(record)} />
        </Space>
      )
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (text, record) => (
        <div>
          {buttonList.includes('/addUpDownProduct') && record.specsFlag ? <Button type="link" style={{ padding: '5px' }} onClick={() => creatReport(record)}>
            添加上游
          </Button> : ''}
          {buttonList.includes('/updateUpDownProduct') && !record.specsFlag && buttonList.includes('/updateMember') ? <Button type="link" style={{ padding: '5px' }} onClick={() => updateTeam(record)}>
            编辑
          </Button> : ''}
          {buttonList.includes('/deleteUpDownProduct') && !record.specsFlag ? <Button type="link" style={{ padding: '5px' }} onClick={() => upenableMember(record)}>
            删除
          </Button> : ''}
        </div>
      )
    }
  ];
  const getDetail = () => {
    try {
      apiSelectProductStreamDetailBasic({ id: id }).then(res => {
        setProductDetailBasic(res);
        setProductCode(res.productCode);
        getSelectTeamList(res.productCode);
      })
    } catch (error) {
    }
  };
  const options: SelectProps['options'] = [];
  for (let i = 10; i < 36; i++) {
    options.push({
      value: i.toString(36) + i,
      label: i.toString(36) + i,
    });
  }
  const [optionsSech, setOptionsSech] = useState<{ value: string; label: string }[]>([]);
  const handleSearchFun = (value: string) => {
    let res: { value: string; label: string }[] = [];
    if (!value || value.indexOf('@') >= 0) {
      res = [];
    } else {
      res = ['gmail.com', '163.com', 'qq.com'].map(domain => ({
        value,
        label: `${value}@${domain}`,
      }));
    }
    setOptionsSech(res);
  };
  const resetForm = () => {
    form.resetFields()
  }
  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  useEffect(() => {
    getDetail();
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '产业链 / 产品上下游 / 详情页' }))
  }, [pageParams, paramsQuery])
  const onSubmit = (values: any) => {
    if (addState == '1') {
      try {
        setLoadings(false)
        apiAddUpDownProduct({
          upList: upList,
          id: upProductDetail.id
        }).then(res => {
          message.success('添加成功！')
          // onCreate();
          setVisible(false);
          setLoadings(false);
          resetForm();
          getSelectTeamList(productDetailBasic.productCode);
        })
      } catch (error) {
        setLoadings(false)
      }
    } else {
      try {
        setLoadings(false)
        apiUpdateUpDownProduct({
          customLevelDesc: upList[0].customLevelDesc,
          displayFlag: upProductDetail.displayFlag,
          upId: upList[0].upId,
          upNameCn: upList[0].upNameCn,
          id: upProductDetail.id
        }).then(res => {
          message.success('修改成功！');
          getSelectTeamList(productDetailBasic.productCode);
          // onCreate();
          setVisible(false);
          setLoadings(false);
          resetForm();
        })
      } catch (error) {
        setLoadings(false)
      }
    }



  }
  const updateFun = () => {
    navigator(`/addProduct?id=${id}&path=1`);
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '产业链 / 产品上下游 / 编辑' }))
  }
  const BatchImportFun = () => {
    setVisibleImport(true);
  }
  const handleOnCreate = () => {
    setVisibleImport(false);
  }
  const fetch2 = (value: string, callback: Function) => {
    if (timeout2) {
      clearTimeout(timeout2);
      timeout2 = null;
    }
    // currentValue = value;
    // console.log(value, 'qqqqqqqq')
    const fake = () => {
      apiSelectUpProductList({ productName: value }).then(res => {
        let item = [{
          id: '1',
          classifyName: value
        }]
        let labelData = [...res];
        setUserSelect2(labelData)
      })
    };
    timeout2 = setTimeout(fake, 100);
  }
  const handleSearch2 = (newValue: string) => {
    if (newValue) {
      fetch2(newValue, setUserSelect2);
    } else {
      // setUserSelect([]);
    }
  };
  const deleteReport = (record) => {
    confirm({
      title: '删除提示',
      icon: <ExclamationCircleOutlined />,
      content: '确定删除该产品及上下游关系？',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiDeleteProduct({ id: id }).then(res => {
          message.success('删除成功！')
          navigator('/stream');
          dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '产业链 / 产品上下游' }))
        })
      }
    })
  }
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 2 }, wrapperCol: { span: 12 } } : null;
  return (
    <AddProductStyle>
      <div className="header-btn">
        <Button type="primary" onClick={updateFun}>编辑</Button>
        <Button type="primary" onClick={deleteReport}>删除</Button>
      </div>
      <BatchImport visible={visibleImport} teamId={''} onCreate={handleOnCreate} onCancel={() => setVisibleImport(false)} companyId={''}></BatchImport>
      <Form
        autoComplete="off"
        form={form}
        // {...formItemLayout}
        // initialValues={{ layout: formLayout }}
        name="addAccount"
      >
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          产品信息
        </div>
        <Row gutter={24} className='detailsProductBox'>
          <Col className="gutter-row" span={24}>
            <div className="displayFlex">
              <div style={stylecontacts}>
                <Form.Item
                  name="productName"
                  label="产品名称"
                // onBlur={() => getMemberInfoFun()}
                >
                  <span style={{
                    display: 'inline-block',
                    width: '320px',
                    marginTop: '4px'
                  }}>{productDetailBasic.productName}</span>
                </Form.Item>
              </div>
              <div style={stylecontacts}>
                <Form.Item
                  name="cas"
                  label="CAS"
                // onBlur={() => getMemberInfoFun()}
                >
                  <span>{productDetailBasic.cas}</span>
                </Form.Item>

              </div>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="nameOther"
              label="别名"
            >
              <span>{productDetailBasic.nameOther}</span>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="productProfile"
              label="简介"
            >
              <p style={{ lineHeight: '30px' }}>{productDetailBasic.productProfile}</p>
            </Form.Item>
          </Col>
          {productDetailBasic.appearance ? <Col className="gutter-row" span={24}>
            <Form.Item
              name="appearance"
              label="外观"
            >
              <p style={{ lineHeight: '30px' }}>{productDetailBasic.appearance}</p>
            </Form.Item>
          </Col> : ''}
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="useTo"
              label="用途"
            >
              <p style={{ lineHeight: '30px' }}>{productDetailBasic.useTo}</p>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <div className="displayFlex">
              <div style={stylecontacts}>
                <Form.Item
                  name="addPerson"
                  label="创建人"
                // onBlur={() => getMemberInfoFun()}
                >
                  <span>{productDetailBasic.addPerson}</span>
                </Form.Item>
              </div>
              <div style={stylecontacts}>
                <Form.Item
                  name="addDate"
                  label="创建时间"
                // onBlur={() => getMemberInfoFun()}
                >
                  <span>{productDetailBasic.addDate}</span>
                </Form.Item>

              </div>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div className="displayFlex">
              <div style={stylecontacts}>
                <Form.Item
                  name="lastUpdatePerson"
                  label="更新人"
                // onBlur={() => getMemberInfoFun()}
                >
                  <span>{productDetailBasic.lastUpdatePerson}</span>
                </Form.Item>
              </div>
              <div style={stylecontacts}>
                <Form.Item
                  name="lastUpdateDate"
                  label="更新时间"
                // onBlur={() => getMemberInfoFun()}
                >
                  <span>{productDetailBasic.lastUpdateDate}</span>
                </Form.Item>

              </div>
            </div>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          规格明细
        </div>
        <Row gutter={18}>
          <Col className="gutter-row" span={18}>
            <Form.Item
              name="memberName"
              label=""
            >
              <div className='TableBIg'>
                <div className='TableBox displayFlex'>
                  <div className='ListItem'>规格描述</div>
                  <div className='ListItem'>节点</div>
                </div>
                {productDetailBasic.specsList && productDetailBasic.specsList.length ?
                  <span>
                    {productDetailBasic.specsList.map((itemList: any, indexs) => {
                      return (
                        <div className='TableBox displayFlex' key={indexs}>
                          <div className='ListItem'>{itemList.specsDesc}</div>
                          <div className='ListItem'>
                            {itemList.codeList.map((items: any) => {
                              return (
                                <span key={items.code}>{items.name}、</span>
                              )
                            })}
                            {/* {itemList.fullName} */}
                          </div>
                        </div>
                      )
                    })}</span> : ''}
              </div>
            </Form.Item>
          </Col>
        </Row>
        <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          产品上下游
        </div>
        <div>
          <Search placeholder="输入关键词搜索规格、上游产品、用量级别" allowClear onSearch={onSearch} style={{ width: 400, marginBottom: '20px' }} />
        </div>
        <Table
          indentSize={30}
          columns={columns}
          expandIconAsCell={false}
          expandIconColumnIndex={1}
          childrenColumnName={'upProductDetailList'}
          dataSource={teamManagementList}
          // rowSelection={{ ...rowSelection, checkStrictly }}
          expandable={{
            onExpand: (expanded, record) => {
              console.log(expanded, record, 'onExpand');
              if (expanded) {
              }
            },
            expandIcon: ({ expanded, onExpand, record }) => {
              //  || children.length === 0
              if (!record.upProductDetailList || record.upProductDetailList.length == 0) {
                return '';
              }

              if (expanded) {
                return <span
                  onClick={e => onExpand(record, e)}>
                  收起上游
                  <CaretUpOutlined style={{ marginLeft: '14px', color: '#999', cursor: 'pointer' }} />
                </span>
              } else {
                //  expanded={expanded}
                return <span
                  onClick={e => onExpand(record, e)}>
                  展开上游
                  <CaretDownOutlined style={{ marginLeft: '16px', color: '#999', cursor: 'pointer' }} />
                </span>
              }
            },
          }}
          rowKey={'id'}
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
      </Form>
      <Modal
        destroyOnClose
        open={visible}
        title={addState == '1' ? '添加产品上游' : '编辑上游产品'}
        confirmLoading={loadings}
        okText="确定"
        cancelText="取消"
        onCancel={onCancel}
        width={500}
        onOk={() => {
          formModel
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
          // {...formItemLayout}
          // initialValues={{ industry2List: [] }}
          // initialValues={{ layout: formLayout }}
          name="addTean"
        >
          <Row gutter={24}>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="memberName"
                label="产品名称"
              >
                <span>{productDetailBasic.productName}</span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <div style={stylecontacts}>
                <Form.Item
                  name="mobile"
                  label="规格"
                >
                  <span>{upProductDetail.specsDesc}</span>
                </Form.Item>
              </div>
            </Col>
          </Row>
          <Row gutter={24}>
            <Col className="gutter-row" span={24}>
              {addState == '1' ? <Form.Item label="1上游产品" name="teamId">
                <div className='specificationsList'>
                  {upList.map((items: any, indexs) => {
                    return (
                      <div key={indexs} className='specificationsBox' style={{ marginBottom: '10px' }}>
                        <Select
                          placeholder="请选择产品名称"
                          onSearch={handleSearch2}
                          showSearch
                          defaultValue={items.upNameCn ? items.upNameCn : undefined}
                          key={items.upNameCn}
                          defaultActiveFirstOption={false}
                          showArrow={false}
                          filterOption={false}
                          notFoundContent={null}
                          fieldNames={{ label: 'name', value: 'code' }}
                          style={{ width: '150px', marginRight: '10px' }}
                          options={userSelect2}
                          onChange={(e) => onChangeIndustry2(e, indexs)}>
                        </Select>
                        {/* <AutoComplete onSearch={handleSearchFun} options={options} placeholder='请输入规格名称' style={{ width: '120px', marginRight: '10px' }} /> */}
                        <Select
                          placeholder="选择用量级别"
                          // showSearch
                          defaultValue={items.customLevelDesc ? items.customLevelDesc : undefined}
                          optionFilterProp="children"
                          style={{ width: '150px' }}
                          onChange={(e) => onChangeIndustry(e, indexs)}>
                          {userSelect.map((item: any) => {
                            return (
                              <Select.Option value={item.code} key={item.code}>{item.name}</Select.Option>
                            )
                          })}
                        </Select>
                        {indexs > 0 ? <MinusCircleOutlined style={{ fontSize: '16px', margin: '0 4px 0', cursor: 'pointer' }} onClick={() => deleteSpecificationsVal(indexs)} /> : ''}
                        {indexs == upList.length - 1 ? <PlusCircleOutlined style={{ fontSize: '16px', margin: '0 4px 0', cursor: 'pointer' }} onClick={() => addSpecifications(indexs)} /> : ''}
                      </div>
                    )
                  })}
                </div>
              </Form.Item> : <Form.Item label="上游产品" name="teamId">
                <div className='specificationsList'>
                  {upList.map((items: any, indexs) => {
                    return (
                      <div key={indexs} className='specificationsBox' style={{ marginBottom: '10px' }}>
                        <Select
                          placeholder="请选择节点名称"
                          onSearch={handleSearch2}
                          showSearch
                          defaultValue={items.upNameCn ? items.upNameCn : undefined}
                          defaultActiveFirstOption={false}
                          showArrow={false}
                          filterOption={false}
                          notFoundContent={null}
                          fieldNames={{ label: 'name', value: 'code' }}
                          style={{ width: '150px', marginRight: '10px' }}
                          options={userSelect2}
                          onChange={(e) => onChangeIndustry2(e, indexs)}>
                        </Select>

                        {/* <AutoComplete onSearch={handleSearchFun} options={options} placeholder='请输入规格名称' style={{ width: '120px', marginRight: '10px' }} /> */}
                        <Select
                          placeholder="选择用量级别"
                          // showSearch
                          defaultValue={items.customLevelDesc ? items.customLevelDesc : undefined}
                          optionFilterProp="children"
                          style={{ width: '150px' }}
                          onChange={(e) => onChangeIndustry(e, indexs)}>
                          {userSelect.map((item: any) => {
                            return (
                              <Select.Option value={item.code} key={item.code}>{item.name}</Select.Option>
                            )
                          })}
                        </Select>
                      </div>
                    )
                  })}
                </div>
              </Form.Item>}


            </Col>
          </Row>
        </Form >
      </Modal >
    </AddProductStyle >
  )
}

export default AddProduct