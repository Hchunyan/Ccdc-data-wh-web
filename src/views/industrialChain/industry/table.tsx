import React, { useState, useEffect } from 'react'
import { AutoComplete, Switch, Table, Space, Tooltip, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { MemberManagementTableStyle } from './style'
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, ITeammembersItem, ITeammembersReportQuery } from 'model'
import { apiAddChainChildCode, apiUpdateChainCode, apiSelectChainCodeName, apiSelectChainStructure, apiAddChainCode, apiDeleteChainCode, apiIndustryExport, apiIndustryDisplay, apiSelectNextLevelChainByCode, apiSelectOneLevelChainList, apiDisableMember } from 'api'
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { setBreadcrumbState } from 'store/slice/title'
import { ChainCodeName, SelectStructure, XhhyBaseVO } from 'Xhhy-common/common';
import type { FormInstance } from 'antd/es/form';
import type { DatePickerProps } from 'antd';
import { teamNameHide, phoneHide, nameHide, emailHide, addChildNode, getChildNode, updateNode, updateNodeFlag } from 'utils/index';
import {
  ExclamationCircleOutlined,
  PlusCircleTwoTone,
  MinusCircleTwoTone,
  CaretDownOutlined,
  CaretUpOutlined,
  PartitionOutlined
} from '@ant-design/icons'
const { TextArea } = Input;
const { RangePicker } = DatePicker;
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
}
type LayoutType = Parameters<typeof Form>[0]['layout'];
const SelectOneLevelChainTable = ({ queryParams, onUpdated, onDetails }: Props) => {
  const [form] = Form.useForm();
  const formRef = React.useRef<FormInstance>(null);
  const { confirm } = Modal;
  let navigator = useNavigate();
  const dispatch = useDispatch();
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [forceRender, setForceRender] = useState(false);
  const [visible, setVisible] = useState(false);
  const [loadings, setLoadings] = useState<boolean>(false)
  const [formModel] = Form.useForm()
  const [selectedRowKeysList, setSelectedRowKeysList] = useState([] as any);
  const [userSelect, setUserSelect] = useState([]);
  const [userSelect2, setUserSelect2] = useState([]);
  const [userSelectList, setUserSelectList] = useState([]);
  const [classifyName, setClassifyName] = useState('');
  const [updateTeamName, setupdateTeamName] = useState({} as any);
  const [titleName, setTitleName] = useState('');
  const [classifyModel, setClassifyModel] = useState('1');
  let timeout: ReturnType<typeof setTimeout> | null;
  let timeout2: ReturnType<typeof setTimeout> | null;
  let currentValue: string;
  const [orderSourceList, setOrderSourceList] = useState([
    { code: '芯化智数SaaS-PC', name: '芯化智数SaaS-PC' },
    { code: '芯化智数SaaS-小程序', name: '芯化智数SaaS-小程序' },
    { code: '运营人员', name: '运营人员' }
  ]);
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
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const onChangeSwitch = (data) => {
    console.log(data);
    let displayFlag = '';
    if (data.displayFlag == '是') {
      displayFlag = '否';
    } else {
      displayFlag = '是';
    }
    apiIndustryDisplay({ displayFlag: displayFlag, id: data.id }).then(res => {
      if (data.parentCode == '0') {
        getSelectMemberList();
      } else {
        getSelectNextLevelChainByCode(data.parentCode);
      }
      // getSelectMemberList();
      // updateNodeFlag(data.id, displayFlag, teamManagementList);
      // const list = [...teamManagementList];
      // setTeamManagementList(list);
      // setForceRender(!forceRender);
    })
  };
  const columns: ColumnsType<ITeammembersItem> = [
    {
      title: '节点名称',
      dataIndex: 'classifyName',
      key: 'classifyName',
      width: '400px',
      fixed: 'left',
      render: address => (
        <Tooltip placement="topLeft" title={address}>
          <span style={{
            width: '60%',
            // width: '90px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: 'inline-block',
          }}>{address}</span>
        </Tooltip>
      ),
    },
    {
      align: 'center',
      title: '创建人',
      width: '100px',
      dataIndex: 'addPerson',
      key: 'addPerson',
      render: (text, record) => (
        <Space size="middle">
          {phoneHide(text)}
        </Space>
      )
    },
    { title: '创建时间', width: '150px', align: 'center', dataIndex: 'addDate', key: 'addDate' },
    { title: '更新时间', width: '150px', align: 'center', dataIndex: 'lastUpdateDate', key: 'lastUpdateDate' },
    {
      title: '操作',
      align: 'center',
      width: '200px',
      fixed: 'right',
      render: (text, record) => (
        <div>
          {buttonList.includes('/selectOneLevelChainList') && record.parentCode == '0' ? <PartitionOutlined style={{ padding: '5px', fontSize: '16px', color: '#0055ff', cursor: 'pointer' }} onClick={() => DetailsMember(record)} /> : ''}
        </div>
      )
    }
  ]
  // 刷新
  const handleSubmit = () => {
    form.validateFields().then(params => {
      console.log('values', params);
      if (params.rangePicker) {
        params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
        params.addDateBegin = params.rangePicker[0];
        params.addDateEnd = params.rangePicker[1];
      }
      if (params.rangePicker2) {
        params.rangePicker2 = [params.rangePicker2[0].format('YYYY-MM-DD'), params.rangePicker2[1].format('YYYY-MM-DD')]
        params.lastUpdateDateBegin = params.rangePicker2[0];
        params.lastUpdateDateEnd = params.rangePicker2[1];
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
  // 收入分析-导出明细列表
  const getExportIncomeAnalysisOrderList = () => {
    apiIndustryExport(selectedRowKeysList).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  // 动态添加子节点的函数
  // function addChildNode(parentId, newNode) {
  //   // 递归搜索树，找到指定的父节点
  //   function findParent(nodes, key) {
  //     for (let node of nodes) {
  //       if (node.key === key) {
  //         return node;
  //       }
  //       if (node.children) {
  //         const found = findParent(node.children, key);
  //         if (found) return found;
  //       }
  //     }
  //     return null;
  //   }

  //   // 查找父节点并添加子节点
  //   const parent = findParent(teamManagementList, parentId);
  //   if (parent) {
  //     if (!parent.children) {
  //       parent.children = [];
  //     }
  //     parent.children.push(newNode);
  //     return true; // 添加成功
  //   }
  //   return false; // 未找到父节点
  // }
  const [checkStrictly, setCheckStrictly] = useState(false);
  const rowSelection: any = {
    onChange: (selectedRowKeys, selectedRows) => {
      setSelectedRowKeysList(selectedRowKeys)
      console.log(`selectedRowKeys: ${selectedRowKeys}`, selectedRowKeys, selectedRows);
    },
    onSelect: (record, selected, selectedRows) => {
      console.log(record, selected, selectedRows);
    },
    onSelectAll: (selected, selectedRows, changeRows) => {
      console.log(selected, selectedRows, changeRows);
    },
    // renderCell(checked, record, index, node) {
    //   if (record.age < 60) {
    //     return <Tooltip title="未满 18 岁">{node}</Tooltip>;
    //   }
    //   return node;
    // },
    // getCheckboxProps: (record: any) => ({
    //   disabled: record.name === 'Disabled User', // Column configuration not to be checked
    //   name: record.name,
    // }),
    getCheckboxProps: (record) => {
      let checkboxProps = {};
      if (record.classifyLevel > 1) {
        checkboxProps.disabled = true;
      }
      return checkboxProps;
    }
  };
  const getSelectMemberList = () => {
    try {
      apiSelectOneLevelChainList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize })
        setTeamManagementList(res.pageData);
        setForceRender(!forceRender);
      })
    } catch (error) {
    }
  }
  /** 下拉框下拉框 */
  const getOrderConditionFun = () => {
    // try {
    //   apiGetOrderCondition({}).then(res => {
    //     setOrderSourceList(res.orderSourceList);
    //   })
    // } catch (error) {
    // }
  }
  const handleChange = (e: number) => {
    console.log(e);
    // const { value: inputValue } = e.target;
    // const reg = /^-?\d*(\.\d*)?$/;
    // if (reg.test(inputValue) || inputValue === '' || inputValue === '-') {
    //   onChange(inputValue);
    // }
  };
  const onReset = () => {
    formRef.current?.resetFields();
    let pageParams = { pageNumber: 1, pageSize: 10 }
    setParamsQuery({})
    setPageParams(pageParams)
  };
  // 编辑
  const updateTeam = (e: any) => {
    // onUpdated(e);
    console.log(e, '1111111111')
    setupdateTeamName(e);
    setClassifyModel('1');
    setClassifyName(e.classifyName);
    formModel.setFieldsValue({
      classifyName: e.classifyName,
      classifyProfile: e.classifyProfile,
      id: e.id
    });
    setTitleName('编辑节点信息');
    setVisible(true);
    // const newNode = {
    //   key: 42,
    //   name: '燕子提交',
    //   age: 18,
    //   address: 'London No. 4 Lake Park',
    //   // children: []
    // };
    // // addChildNode(e.key, newNode, teamManagementList); // 在key为1的节点下添加新节点，应返回true
    // // setTeamManagementList([...teamManagementList])
    // // console.log(e, '11111111111', teamManagementList)
    // updateNode(e.key, '燕子11111', teamManagementList);
    // const list = [...teamManagementList];
    // setTeamManagementList(list);
    // setForceRender(!forceRender);
    // console.log(e, '222222222', teamManagementList)
  }
  const onDetailsFun = (e: any) => {
    onDetails(e);
  }
  const handleSearch = (newValue: string) => {
    if (newValue) {
      fetch(newValue, setUserSelect);
    } else {
      // setUserSelect([]);
    }
  };
  const fetch = (value: string, callback: Function) => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
    // currentValue = value;
    // console.log(value, 'qqqqqqqq')
    const fake = () => {
      apiSelectChainStructure({ keyword: value }).then(res => {
        // let item = [{
        //   constantCode: "",
        //   fullName: "全部"
        // }]
        // _this.labelData = [...item, ...datas.data];
        setUserSelect(res)
      })
    };
    timeout = setTimeout(fake, 300);
  }
  const handleSearch2 = (newValue: string) => {
    if (newValue) {
      setClassifyName(newValue)
      fetch2(newValue, setUserSelect2);
    } else {
      // setUserSelect([]);
    }
  };
  const fetch2 = (value: string, callback: Function) => {
    if (timeout2) {
      clearTimeout(timeout2);
      timeout2 = null;
    }
    // currentValue = value;
    // console.log(value, 'qqqqqqqq')
    const fake = () => {
      apiSelectChainCodeName({ keyword: value }).then(res => {
        // let item = [{
        //   id: '1',
        //   classifyName: value
        // }]
        let labelData = [...res];
        setUserSelect2(labelData)
      })
    };
    timeout2 = setTimeout(fake, 300);
  }
  // const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
  //   console.log('Change:', e.target.value);
  // };
  const onChangeIndustry = (value: string, data: any) => {
    // console.log(value, data);
    setUserSelectList(data)
  };
  const onChangeIndustry2 = (value: string, data: any) => {
    // console.log(value, data);
    setClassifyName(data.classifyName)
  };
  const onFinish = () => {
    form.validateFields().then(values => {
      console.log('values', values);
      try {
      } catch (error) {
      }
    }).catch(info => {
      console.log('Validate Failed:', info)
    })

  };
  const creatReport = (record: any) => {
    console.log(record);
    setupdateTeamName(record);
    setClassifyModel('2');
    setClassifyName('');
    formModel.setFieldsValue({
      // classifyName: record.classifyName,
      // classifyProfile: record.classifyProfile,
      classifyNameChild: '',
      classifyProfileChild: '',
      id: record.id
    });
    setTitleName('添加子节点');
    setVisible(true);
    // apiManualTblRepConfigInfo({id: record.id }).then(res => {
    //   message.success('生成报表成功！')
    //   getReportFromList();
    // })
  }
  //启用成员
  const deleteChainCodefun = (record) => {
    confirm({
      title: '删除提示',
      icon: <ExclamationCircleOutlined />,
      content: '该节点及所有下级节点节点都将被删除，确定删除？',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiDeleteChainCode({ id: record.id }).then(res => {
          message.success('删除成功！')
          getSelectMemberList();
        })
      }
    })
  }
  //停用成员
  const updisableMember = (record) => {
    confirm({
      title: '停用后该账号不可登录，确定停用？',
      icon: <ExclamationCircleOutlined />,
      content: '',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiDisableMember({ id: record.id }).then(res => {
          message.success('停用成员！')
          getSelectMemberList();
        })
      }
    })
  }
  const onCancel = (data: any) => {
    setVisible(false);
    if (visible) {
      //form初始化
      formModel.resetFields();
    }
  }
  const handleProvinceChange = (value: any) => {
    console.log(value);
    // setCities(value)
    // let areaId = '';
    // provinceData.map((item: any) => {
    //   if (item.areaName === value) {
    //     areaId = item.areaId;
    //   }
    // })
    // getSelectAreaComboxList2(areaId)
  };
  const getSelectNextLevelChainByCode = (id) => {
    try {
      apiSelectNextLevelChainByCode({ id: id }).then(res => {
        getChildNode(id, res, teamManagementList);
        setTeamManagementList([...teamManagementList]);
        // setForceRender(!forceRender);
      }).catch(err => {
        setLoadings(false)
        console.log(`错误代码:${err.code}, ${err.message}`)
      })
    } catch (error) {

    }
  }
  const onSubmit = (values: any) => {
    // values.teamId = teamId
    console.log(777, values);
    if (classifyModel == '1') {
      values.classifyName = classifyName;
      values.id = updateTeamName.id;
      try {
        apiUpdateChainCode(values).then(res => {
          setVisible(false);
          // onCreate()
          // setIsAdd(false)
          if (updateTeamName.parentCode == '0') {
            getSelectMemberList();
          } else {
            getSelectNextLevelChainByCode(updateTeamName.parentCode);
          }
          setLoadings(false)
          message.success('编辑成功！');
          formModel.resetFields()
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    } else {
      values.id = updateTeamName.id;
      values.classifyNameChild = classifyName;
      // values.classifyProfileChild = classifyName;
      try {
        apiAddChainChildCode(values).then(res => {
          console.log('apiAddMember', res);
          setVisible(false);
          getSelectNextLevelChainByCode(updateTeamName.id);
          // onCreate()
          // setIsAdd(false)
          setLoadings(false)
          setLoadings(false)
          message.success('新增子节点成功！');
          formModel.resetFields();
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    }
  }
  const DetailsMember = (record) => {
    navigator(`/industryChainGraph?id=${record.id}&classifyName=${record.classifyName}`);
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: ' 产业链 / 产业链图谱' }))
  }
  // const [pagination, setPagination] = useState<Pagination>({})
  // const [reportFromList, setReportFromList] = useState([] as any)
  // const getReportFromList = () => {
  //   apiSelectIncomeAnalysisOrderList({ ...queryParams}).then(res => {

  //     let { pageData, ...pagination_ } = res
  //     setReportFromList(pageData)
  //     setPagination(pagination_)
  //   })
  // }
  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  useEffect(() => {
    // handleSubmit();
    // getOrderConditionFun();
    getSelectMemberList();
    // getReportFromList();
    // handllonding()
  }, [pageParams, queryParams])
  return (
    <MemberManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
          <Form.Item
            name="classifyName"
            label="节点名称"
          >
            <Input autoComplete="off" placeholder="请输入节点名称" />
          </Form.Item>
          <Form.Item label="更新时间" name="rangePicker2">
            <RangePicker />
          </Form.Item>
          <Form.Item label="" name="rangePicker">
            <div className="queryBtn">
              <Button type="primary" className='queryBtnRight' onClick={handleSubmit}>查询</Button>
              <Button htmlType="button" onClick={onReset}>重置</Button>
            </div>
          </Form.Item>
        </Form>
      </div>

      <div className='RealTimeListqueryFromTable'>
        {selectedRowKeysList.length > 0 ?
          <div className='choxSeleBox'>
            <div>已选<span style={{ color: '#0055ff' }}>{selectedRowKeysList.length}</span>项</div>
            {buttonList.includes('/exportEncyData') ? <div className='eleExport' onClick={() => getExportIncomeAnalysisOrderList()}>导出</div> : ''}
          </div> : <div className='choxSeleBox'>
            <div>共筛选出<span style={{ color: '#0055ff' }}>{pagination.totalSize}</span>个结果</div></div>
        }
        <div>
          <Modal
            destroyOnClose
            open={visible}
            title={titleName}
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
              form={formModel}
              {...formItemLayout}
              initialValues={{ classifyName: classifyName }}
              // initialValues={{ layout: formLayout }}
              name="addTean"
            >
              {classifyModel == '1' ? <Row gutter={24}>
                <Col className="gutter-row" span={24}>
                  {/* <Form.Item label="上级名称" name="parentList">
                    <Select placeholder="请选择上级名称"
                      onSearch={handleSearch}
                      showSearch
                      mode="multiple"
                      // defaultValue={['a10', 'c12']}
                      defaultActiveFirstOption={false}
                      showArrow={false}
                      filterOption={false}
                      notFoundContent={null}
                      fieldNames={{ label: 'fullName', value: 'id' }}
                      options={userSelect}
                      // optionFilterProp="children"
                      // disabled={teamId ? true : false}
                      style={{ width: '100%' }}
                      onChange={onChangeIndustry}>
                    </Select>
                    {userSelectList.length ?
                      <div>
                        <span>已添加：</span>
                        {userSelectList.map((item: SelectStructure) => {
                          return (
                            <span key={item.id}>{item.fullName}、</span>
                          )
                        })}
                      </div> : ''
                    }

                  </Form.Item> */}
                  <Form.Item label="节点名称" name="classifyName" rules={[
                    { required: true, message: '请选择节点名称' },
                  ]}>
                    <AutoComplete placeholder="请选择节点名称"
                      onSearch={handleSearch2}
                      showSearch
                      // defaultValue={classifyName}
                      defaultActiveFirstOption={false}
                      showArrow={false}
                      filterOption={false}
                      notFoundContent={null}
                      fieldNames={{ label: 'classifyName', value: 'classifyName' }}
                      style={{ width: '100%' }}
                      options={userSelect2}
                      onChange={onChangeIndustry2}>
                    </AutoComplete>
                  </Form.Item>
                </Col>
                <Col className="gutter-row" span={24}>
                  <div style={stylecontacts}>
                    <Form.Item
                      name="classifyProfile"
                      label="简介"
                    >
                      <TextArea rows={4} placeholder="请输入简介" />
                    </Form.Item>
                  </div>
                </Col>
              </Row> : <Row gutter={24}>
                <Col className="gutter-row" span={24}>
                  <Form.Item label="节点名称" name="classifyName">
                    <span>{updateTeamName.classifyName}</span>
                  </Form.Item>
                  <Form.Item label="子节点名称" name="classifyNameChild" rules={[
                    { required: true, message: '请选择子节点名称' },
                  ]}>
                    <AutoComplete placeholder="请选择子节点名称"
                      onSearch={handleSearch2}
                      showSearch
                      // defaultValue={classifyName}
                      defaultActiveFirstOption={false}
                      showArrow={false}
                      filterOption={false}
                      notFoundContent={null}
                      fieldNames={{ label: 'classifyName', value: 'classifyName' }}
                      style={{ width: '100%' }}
                      options={userSelect2}
                      onChange={onChangeIndustry2}>
                    </AutoComplete>
                  </Form.Item>
                </Col>
                <Col className="gutter-row" span={24}>
                  <div style={stylecontacts}>
                    <Form.Item
                      name="classifyProfileChild"
                      label="简介"
                    >
                      <TextArea rows={4} placeholder="请输入简介" />
                    </Form.Item>
                  </div>
                </Col>
              </Row>}
            </Form >
          </Modal >
        </div>
        <Table
          bordered
          scroll={{ x: '100%' }}
          columns={columns}
          // dataSource={teamManagementList}
          dataSource={[...teamManagementList]}
          rowSelection={{ ...rowSelection, checkStrictly }}
          expandable={{
            onExpand: (expanded, record) => {
              console.log(expanded, record, 'onExpand');
              if (expanded) {
                // const newNode = {
                //   key: 4,
                //   name: '燕子提交',
                //   age: 18,
                //   address: 'London No. 4 Lake Park',
                //   // children: []
                // };
                // const newNode = [{
                //   key: 4,
                //   name: '燕子提交',
                //   age: 18,
                //   address: 'London No. 4 Lake Park',
                //   // children: []
                // }];
                getSelectNextLevelChainByCode(record.id);
                return !expanded
                // getChildNode(record.id, newNode, teamManagementList); // 在key为1的节点下添加新节点，应返回true
              }
            },
            expandIcon: ({ expanded, onExpand, record }) => {
              //  || children.length === 0
              if (!record.children) {
                return '';
              }

              if (expanded) {
                // expanded = { expanded }
                return <CaretUpOutlined onClick={e => onExpand(record, e)} expanded={expanded.toString()} style={{ marginRight: '16px', color: '#999', cursor: 'pointer', position: 'relative', bottom: '4px' }} />
              } else {
                return <CaretDownOutlined onClick={e => onExpand(record, e)} expanded={expanded.toString()} style={{ marginRight: '16px', color: '#999', cursor: 'pointer', position: 'relative', bottom: '4px' }} />
              }
            }

            // expanded ? (
            //   <CaretUpOutlined onClick={e => onExpand(record, e)} style={{ marginRight: '20px' }} />
            // ) : (
            //   <CaretDownOutlined onClick={e => onExpand(record, e)} style={{ marginRight: '20px' }} />
            // )
          }}
          indentSize={50}
          rowKey={'id'}
          key={forceRender ? 'forceRender' : 'normalRender'}
          // rowKey={'id'}
          // className="mt-10"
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
    </MemberManagementTableStyle >
  )


}

export default SelectOneLevelChainTable
