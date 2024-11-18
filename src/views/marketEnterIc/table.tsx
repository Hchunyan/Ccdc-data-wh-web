import React, { useState, useEffect } from 'react'
import { Table, Space, Cascader, Tag, Checkbox, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { MemberManagementTableStyle } from './style'
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, IQuotationReportItem, ITeammembersReportQuery } from 'model'
import { apiSelectQuotaList, apiDisableMember, apiExportIncomeAnalysisOrderList, apiEnableMember, apiSelectQuotaStatusList } from 'api'
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { setBreadcrumbState } from 'store/slice/title'
import { XhhyBaseVO } from 'Xhhy-common/common';
import type { FormInstance } from 'antd/es/form';
import type { DatePickerProps } from 'antd';
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
const { RangePicker } = DatePicker;
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
  onAdd?: (e: any) => void
}

const MemberManagementTable = ({ queryParams, onUpdated, onDetails, onAdd }: Props) => {
  const [form] = Form.useForm();
  const [dynamicTags1, setDynamicTags1] = useState<string[]>([]);
  const [checked, setChecked] = useState(true);
  const [dynamicTags2, setDynamicTags2] = useState<string[][]>([]);
  const [queryConditions, setQueryConditions] = useState({
    companyTypeList: [{ name: "企业类型1" }, { name: "企业类型2" }],
    contactsList: [{ name: "电话" }, { name: "邮箱" }],
    registeredCapitalList: [{ name: "电话" }, { name: "邮箱" }],
    incorporationDateList: [{ name: "电话" }, { name: "邮箱" }]
  });
  const formRef = React.useRef<FormInstance>(null);
  const { confirm } = Modal;
  let navigator = useNavigate();
  const dispatch = useDispatch();
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [userSelect, setUserSelect] = useState([]);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [isShow, setIsShow] = useState<boolean>(false);
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const columns: ColumnsType<IQuotationReportItem> = [
    {
      title: '企业名称', align: 'center', width: 80, fixed: 'left', dataIndex: 'quotaNo',
      render: (text, record) => (
        <Space size="middle">
          <a onClick={() => onDetailsFun(record)}>{text}</a>
        </Space>
      )
    },
    { title: '曾用名', align: 'center', width: 80, dataIndex: 'inquiryNo', },
    { title: '英文名', align: 'center', width: 80, dataIndex: 'dataSource' },
    { title: '统一社会信用代码', align: 'center', width: 80, ellipsis: true, dataIndex: 'supplierCompany' },
    {
      title: '企业简介', align: 'center', width: 80, dataIndex: 'contactName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '经营范围', align: 'center', width: 80, dataIndex: 'contactMobile',
      render: (text, record) => (
        <Space size="middle">
          {phoneHide(text)}
        </Space>
      )
    },
    { title: '法定代表人', align: 'center', width: 90, ellipsis: true, dataIndex: 'productNameDetail' },
    { title: '联系电话', align: 'center', width: 80, dataIndex: 'goodsPrice' },
    {
      title: '更多联系方式', align: 'center', width: 80, dataIndex: 'followPersonName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '邮箱', align: 'center', width: 80, dataIndex: 'createdBy',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    { title: '登记状态', align: 'center', width: 80, dataIndex: 'quotaDate' },
    { title: '成立日期', align: 'center', width: 80, dataIndex: 'quotaEndDate' },
    { title: '注册资本', align: 'center', width: 80, dataIndex: 'payStatusDesc' },
    { title: '所属省市区', align: 'center', width: 80, dataIndex: 'quotaStatusDesc' },
    {
      title: '企业注册地址',
      align: 'center',
      key: 'operation',
    },
    { title: '营业期限', align: 'center', width: 80, dataIndex: 'payStatusDesc' },
    { title: '企业规模', align: 'center', width: 80, dataIndex: 'quotaStatusDesc' },
    { title: '参保人数', align: 'center', width: 80, dataIndex: 'payStatusDesc' },
    {
      title: '参保人员所述年报', align: 'center', width: 80, dataIndex: 'quotaStatusDesc'
    },
    { title: '企业(机构)类型', align: 'center', width: 80, dataIndex: 'payStatusDesc' },
    { title: '国标行业门类', align: 'center', width: 80, dataIndex: 'quotaStatusDesc' },
    { title: '国标行业大类', align: 'center', width: 80, dataIndex: 'payStatusDesc' },
    { title: '国标行业中类', align: 'center', width: 80, dataIndex: 'quotaStatusDesc' },
    { title: '国标行业小类', align: 'center', width: 80, dataIndex: 'payStatusDesc' },
    { title: '官网网址', align: 'center', width: 80, dataIndex: 'quotaStatusDesc' },
    { title: '通信地址', align: 'center', width: 80, dataIndex: 'payStatusDesc' },

  ];
  const optionsAddress = [
    {
      value: "province1",
      label: "Province 1",
      children: [
        {
          value: "city1",
          label: "City 1",
          children: [
            {
              value: "district1",
              label: "District 1",
            },
          ],
        },
      ],
    },
    {
      value: "province2",
      label: "Province 2",
      children: [
        {
          value: "city2",
          label: "City 2",
          children: [
            {
              value: "district2",
              label: "District 2",
            },
          ],
        },
      ],
    },
  ];
  const getEnterQueryCondition = async () => {
    // 模拟 API 调用
    return {
      companyTypeList: [{ name: "企业类型1" }, { name: "企业类型2" }],
      contactsList: [{ name: "电话" }, { name: "邮箱" }],
      registeredCapitalList: [{ name: "100万以下" }, { name: "500万以上" }],
      incorporationDateList: [{ name: "1年内" }, { name: "5年以上" }]
    };
  };
  /** 报价单状态拉框 */
  const getSelectIndustry = () => {
    try {
      apiSelectQuotaStatusList({}).then(res => {
        setUserSelect(res)
      })
    } catch (error) {
    }
  }
  const onChange = (e: CheckboxChangeEvent) => {
    console.log('checked = ', e.target.checked);
    setChecked(e.target.checked);
  };
  const handleAddKeyword = () => {
    const keyWord = form.getFieldValue('keyWord');
    if (keyWord) {
      setDynamicTags1([...dynamicTags1, keyWord]);
      form.resetFields(['keyWord']);
    } else {
      message.warning('请输入关键词');
    }
  };

  const handleAddProduct = () => {
    const relatedProducts = form.getFieldValue('relatedProducts');
    if (relatedProducts && relatedProducts.length) {
      setDynamicTags2([...dynamicTags2, relatedProducts]);
      form.resetFields(['relatedProducts']);
    } else {
      message.warning('请输入经营产品');
    }
  };

  const handleCloseTag1 = (tag: string) => {
    setDynamicTags1(dynamicTags1.filter((t) => t !== tag));
  };

  const handleCloseTag2 = (tag: string[]) => {
    setDynamicTags2(dynamicTags2.filter((t) => t !== tag));
  };

  const onFinish = (values: any) => {
    console.log('Form Submitted:', values);
  };

  const onReset = () => {
    form.resetFields();
    setDynamicTags1([]);
    setDynamicTags2([]);
  };
  // 审核
  const toExamine = (e: any) => {
    onAdd(e);
  }
  // 刷新
  const handleSubmit = () => {
    form.validateFields().then(params => {
      console.log('values', params);
      if (params.rangePicker) {
        params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
        params.createdDateBegin = params.rangePicker[0];
        params.createdDateEnd = params.rangePicker[1];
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
  const getExportIncomeAnalysisOrderList = (paramsQuery) => {
    apiExportIncomeAnalysisOrderList(paramsQuery).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  const getSelectMemberList = () => {
    try {
      apiSelectQuotaList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize })
        setTeamManagementList(res.pageData);
      })
    } catch (error) {
    }
  }
  // 编辑
  const updateTeam = (e: any) => {
    onUpdated(e);
  }
  const onDetailsFun = (e: any) => {
    onDetails(e);
  }
  const details = (record) => {
    navigator(`/reportDetail/${record.id}`);
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '报表管理 / 报表详情' }))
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
  useEffect(() => {
    getEnterQueryCondition();
    // getSelectMemberList();
    // getReportFromList();
    // handllonding()
  }, [pageParams, queryParams])
  return (
    <MemberManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form form={form} onFinish={onFinish} layout="vertical" autoComplete="off">
          {/* 省份地区 */}
          <Col span={24}>
            <Form.Item name="address">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>省份地区：</label>
                <Cascader
                  options={optionsAddress}
                  placeholder="请选择省份地区"
                  style={{ width: '500px' }}
                  allowClear
                  multiple
                />
              </div>
            </Form.Item>
          </Col>
          {/* 企业类型 */}
          <Col span={24}>
            <Form.Item name="enterTypeList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>企业类型：</label>
                <Checkbox.Group>
                  {queryConditions.companyTypeList.map((item, index) => (
                    <Checkbox key={index} value={item.name} onChange={onChange}>
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>

          {/* 联系方式 */}
          <Col span={24}>
            <Form.Item label="" name="contactsList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>联系方式：</label>
                <Checkbox.Group>
                  {queryConditions.contactsList.map((item, index) => (
                    <Checkbox key={index} value={item.name}>
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>

          {/* 注册资本 */}
          <Col span={24}>
            <Form.Item label="" name="registeredCapitalList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>注册资本：</label>
                <Checkbox.Group>
                  {queryConditions.registeredCapitalList.map((item, index) => (
                    <Checkbox key={index} value={item.name}>
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>

          {/* 成立年限 */}
          <Col span={24}>
            <Form.Item name="incorporationDateList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>成立年限：</label>
                <Checkbox.Group></Checkbox.Group>
                <Checkbox.Group>
                  {queryConditions.incorporationDateList.map((item, index) => (
                    <Checkbox key={index} value={item.name}>
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>

          {/* 营业范围关键词 */}
          <Form.Item label="营业范围关键词：">
            <Row gutter={8}>
              <Col span={20}>
                <Form.Item name="keyWord" noStyle>
                  <Input placeholder="请输入营业范围关键词" />
                </Form.Item>
              </Col>
              <Col span={4}>
                <Button type="text" onClick={handleAddKeyword}>
                  添加
                </Button>
              </Col>
            </Row>
            <div>
              {dynamicTags1.map((tag) => (
                <Tag closable key={tag} color="warning" onClose={() => handleCloseTag1(tag)}>
                  {tag}
                </Tag>
              ))}
            </div>
          </Form.Item>

          {/* 经营产品 */}
          <Form.Item label="经营产品：">
            <Row gutter={8}>
              <Col span={20}>
                <Form.Item name="relatedProducts" noStyle>
                  <Cascader
                    options={optionsAddress}
                    placeholder="请选择经营产品"
                    style={{ width: '100%' }}
                    allowClear
                    multiple
                  />
                </Form.Item>
              </Col>
              <Col span={4}>
                <Button type="text" onClick={handleAddProduct}>
                  添加
                </Button>
              </Col>
            </Row>
            <div>
              {dynamicTags2.map((tag) => (
                <Tag closable key={tag.join('/')} color="warning" onClose={() => handleCloseTag2(tag)}>
                  {tag.join('/')}
                </Tag>
              ))}
            </div>
          </Form.Item>

          {/* 创建时间 */}
          <Form.Item label="创建时间：" name="rangePicker">
            <RangePicker style={{ width: '100%' }} />
          </Form.Item>

          {/* 提交与清空 */}
          <Form.Item>
            <Row gutter={8}>
              <Col>
                <Button type="primary" htmlType="submit">
                  查询
                </Button>
              </Col>
              <Col>
                <Button htmlType="button" onClick={onReset}>
                  清空
                </Button>
              </Col>
            </Row>
          </Form.Item>
        </Form>
      </div>
      <div className='RealTimeListqueryFromTable'>
        <Table
          scroll={{ x: '100%' }}
          bordered
          columns={columns}
          dataSource={teamManagementList}
          rowKey={record => record.id}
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
    </MemberManagementTableStyle>
  )


}

export default MemberManagementTable
