import React, { useState, useEffect } from 'react'
import { Table, Space, Cascader, Tag, Checkbox, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { MemberManagementTableStyle } from './style'
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, IQuotationReportItem, ITeammembersReportQuery } from 'model'
import { apiSelectQuotaList, selectEnterCondition, selectAreaTreeListapi, exportMarketEnter, apiEnableMember, apiSelectQuotaStatusList } from 'api'
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { setBreadcrumbState } from 'store/slice/title'
import type { FormInstance } from 'antd/es/form';
import { nameHide } from 'utils/index';
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
import { log } from 'console';
const { RangePicker } = DatePicker;
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
  onAdd?: (e: any) => void
}

const MemberManagementTable = ({ onUpdated, onDetails, onAdd }: Props) => {
  const [form] = Form.useForm();
  const [dynamicTags1, setDynamicTags1] = useState<string[]>([]);
  const [checked, setChecked] = useState(true);
  const [dynamicTags2, setDynamicTags2] = useState<string[][]>([]);
  const [selectAreaTreeList, setselectAreaTreeList] = useState<string[][]>([]);
  const [queryConditions, setQueryConditions] = useState({
    registeredCapitalList: [],
    inquiryTreeList: [],
    organizationList: [],
    businessStatusList: [],
    incorporationDateList: [],

  });
  const formRef = React.useRef<FormInstance>(null);
  const { confirm } = Modal;
  let navigator = useNavigate();
  const dispatch = useDispatch();
  const [queryParams, setQueryParams] = useState({}); // 用于存储查询条件
  const [pageParams, setPageParams] = useState({ pageNumber: 1, pageSize: 10 }); // 用于存储分页信息
  const [compStatusArray, setCompStatusArray] = useState([]); // 存储选中的数组

  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [userSelect, setUserSelect] = useState([]);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [isShow, setIsShow] = useState<boolean>(false);
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const columns: ColumnsType<IQuotationReportItem> = [
    {
      title: '企业名称', align: 'center', width: 80, fixed: 'left', dataIndex: 'companyName',
      render: (text, record) => (
        <Space size="middle">
          <a onClick={() => onDetailsFun(record)}>{text}</a>
        </Space>
      )
    },
    { title: '曾用名', align: 'center', width: 80, dataIndex: 'oldName', },
    { title: '英文名', align: 'center', width: 80, dataIndex: 'enName' },
    { title: '统一社会信用代码', align: 'center', width: 80, ellipsis: true, dataIndex: 'socialId' },
    {
      title: '企业简介', align: 'center', width: 80, dataIndex: 'companyProfile',
    },
    {
      title: '经营范围', align: 'center', width: 80, dataIndex: 'business', ellipsis: true,
    },
    { title: '法定代表人', align: 'center', width: 90, ellipsis: true, dataIndex: 'lawPerson' },
    { title: '联系电话', align: 'center', width: 80, dataIndex: 'tel' },
    {
      title: '更多联系方式', align: 'center', width: 80, dataIndex: 'moreTel',
    },
    {
      title: '邮箱', align: 'center', width: 80, dataIndex: 'email',
    },
    { title: '登记状态', align: 'center', width: 80, dataIndex: 'compStatus' },
    { title: '成立日期', align: 'center', width: 80, dataIndex: 'conpCreatTime' },
    { title: '注册资本', align: 'center', width: 80, dataIndex: 'registeredCapital' },
    { title: '所属省市区', align: 'center', width: 80, dataIndex: 'province' },
    {
      title: '企业注册地址',
      align: 'center',
      key: 'address',
    },
    { title: '营业期限', align: 'center', width: 80, dataIndex: 'operatingTerm' },
    { title: '企业规模', align: 'center', width: 80, dataIndex: 'companyScale' },
    { title: '参保人数', align: 'center', width: 80, dataIndex: 'people' },
    {
      title: '参保人员所述年报', align: 'center', width: 80, dataIndex: 'peopleYear'
    },
    { title: '企业(机构)类型', align: 'center', width: 80, dataIndex: 'companyType' },
    { title: '国标行业门类', align: 'center', width: 80, dataIndex: 'industry' },
    { title: '国标行业大类', align: 'center', width: 80, dataIndex: 'industryCategory' },
    { title: '国标行业中类', align: 'center', width: 80, dataIndex: 'industryClass' },
    { title: '国标行业小类', align: 'center', width: 80, dataIndex: 'industrySubCategory' },
    { title: '官网网址', align: 'center', width: 80, dataIndex: 'web' },
    { title: '通信地址', align: 'center', width: 80, dataIndex: 'reportAddress' },

  ];
  const getEnterQueryCondition = async () => {
    try {
      selectEnterCondition({}).then(res => {
        setQueryConditions({
          businessStatusList: res.businessStatusList,
          incorporationDateList: res.incorporationDateList,
          inquiryTreeList: res.inquiryTreeList,// 所属行业
          organizationList: res.organizationList, //  企业类型
          registeredCapitalList: res.registeredCapitalList, //  注册资本
        })

      })
    } catch (error) {
    }

  };
  /** 省的下拉框 */
  const apiselectAreaTreeList = () => {
    try {
      selectAreaTreeListapi({}).then(res => {
        console.log(res, 'res');
        setselectAreaTreeList(res)
      })
    } catch (error) {
    }
  }
  const onChange = (e: CheckboxChangeEvent) => {
    console.log('checked = ', e.target.checked);
    setChecked(e.target.checked);
  };

  // 收入分析-导出明细列表
  const getExportIncomeAnalysisOrderList = (paramsQuery) => {
    exportMarketEnter(paramsQuery).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  const getSelectMemberList = () => {
    try {
      apiSelectQuotaList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize })
        console.log(res, 'res');

        setTeamManagementList(res.pageData);
      })
    } catch (error) {
    }
  }
  const onDetailsFun = (e: any) => {
    onDetails(e);
  }
  const transformAreaTree = (data) => {
    return data.map(item => ({
      value: item.areaId,
      label: item.areaName,
      children: item.childList ? transformAreaTree(item.childList) : []
    }));
  };
  const transformedAreaTreeList = transformAreaTree(selectAreaTreeList);
  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  const transformIndustryTree = (data) => {
    return data.map(item => ({
      value: item.id,                 // 使用 id 作为 value
      label: item.industryName,       // 使用 industryName 作为 label
      children: item.childList ? transformIndustryTree(item.childList) : [] // 递归处理子节点
    }));
  };
  const onFinish = (values) => {
    console.log('Form values:', values);  // 打印提交的表单数据
    // 处理查询逻辑
    const queryData = {
      ...values,
      pageNumber: 1, // 查询时从第一页开始
      pageSize: pageParams.pageSize, // 保持当前每页条数
    };
    setPageParams({ pageNumber: 1, pageSize: pageParams.pageSize });
    setQueryParams(queryData); // 更新查询条件
    console.log("查询参数：", queryData);

    // 发起查询请求
    apiSelectQuotaList(queryData)
      .then((res) => {
        setTeamManagementList(res.pageData); // 更新表格数据
        setPagination({ totalSize: res.totalSize }); // 更新总条数
        console.log("查询成功，数据：", res.pageData);
      })
      .catch((error) => {
        console.error("查询失败：", error);
      });
  };
  const handleCompStatusChange = (checkedValues) => {
    setCompStatusArray(checkedValues); // 更新状态为数组
    console.log('当前选中值数组:', checkedValues);
  };

  const onReset = () => {
    form.resetFields(); // 重置表单
    setQueryParams({}); // 清空查询参数
    setPageParams({ pageNumber: 1, pageSize: 10 }); // 重置分页到第一页，默认每页10条
    setDynamicTags1([]); // 如果有动态标签，清空
    setDynamicTags2([]); // 如果有动态标签，清空
    console.log("表单已重置");

    // 重新获取初始数据
    apiSelectQuotaList({ pageNumber: 1, pageSize: 10 })
      .then((res) => {
        setTeamManagementList(res.pageData); // 更新表格数据
        setPagination({ totalSize: res.totalSize }); // 更新总条数
        console.log("重置后数据加载成功：", res.pageData);
      })
      .catch((error) => {
        console.error("重置后数据加载失败：", error);
      });
  };

  const transformedIndustryList = transformIndustryTree(queryConditions.inquiryTreeList);
  useEffect(() => {
    getEnterQueryCondition();
    getSelectMemberList();
    apiselectAreaTreeList();
  }, [])
  return (
    <MemberManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form form={form} onFinish={onFinish}
          initialValues={{
            compStatusList: [],
            "cityList": [],
            "compCreatTimeList": [],
            "companyName": "",
            "companyTypeList": [],
            "districtList": [],
            "industryCategoryList": [],
            "industryList": [],// 默认值为空数组
          }} layout="vertical" autoComplete="off">
          {/* 省份地区 */}
          <Col span={24}>
            <Form.Item name="companyName">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>企业名称：</label>
                <Input placeholder="请输入企业名称" style={{ width: '500px' }} />
              </div>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="provinceList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>省份地区：</label>
                <Cascader
                  options={transformedAreaTreeList}
                  placeholder="请选择省份地区"
                  style={{ width: '500px' }}
                  allowClear
                  multiple
                />
              </div>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="industry">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>所属行业：</label>
                <Cascader
                  options={transformedIndustryList} // 使用转换后的数据
                  placeholder="请选择所属行业"
                  style={{ width: '500px' }}
                  allowClear
                  multiple
                  changeOnSelect
                  showCheckedStrategy="SHOW_CHILD" // 仅展示子节点
                  onChange={(value, selectedOptions) => {
                    console.log('选中的值:', value);
                    console.log('选中的选项:', selectedOptions);
                  }}
                />
              </div>
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item label="" name="registeredCapitalList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>注册资本：</label>
                <Checkbox.Group>
                  {queryConditions.registeredCapitalList.map((item, index) => (
                    <Checkbox key={index} value={item.code}>
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>

          {/* 成立年限 */}
          <Col span={24}>
            <Form.Item name="compCreatTimeList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>成立年限：</label>
                <Checkbox.Group></Checkbox.Group>
                <Checkbox.Group>
                  {queryConditions.incorporationDateList.map((item, index) => (
                    <Checkbox key={index} value={item.code}>
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="compStatusList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>企业状态：</label>
                <Checkbox.Group
                  options={queryConditions.businessStatusList.map((item) => ({
                    label: item.name,
                    value: item.code,
                  }))}
                  onChange={(checkedValues) => console.log('Checked values:', checkedValues)}
                />
              </div>
            </Form.Item>
          </Col>
          {/* 企业类型 */}
          <Col span={24}>
            <Form.Item name="companyTypeList">
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ flex: '0 0 100px', marginRight: '8px' }}>企业类型：</label>
                <Checkbox.Group>
                  {queryConditions.organizationList.map((item, index) => (
                    <Checkbox key={index} value={item.code} >
                      {item.name}
                    </Checkbox>
                  ))}
                </Checkbox.Group>
              </div>
            </Form.Item>
          </Col>

          {/* 营业范围关键词 */}
          <Form.Item name="business">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <label style={{ flex: '0 0 100px', marginRight: '8px' }}>经营范围：</label>
              <Input placeholder="请输入经营范围" style={{ width: '500px' }} />
            </div>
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
      <div
        className="RealTimeListqueryFromTable"
        style={{ padding: '10px', borderRadius: '4px' }}
      >
        <div
          className="choxSeleBox"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <div>
            为您找到相关结果约
            <span style={{ color: '#0055ff', fontWeight: 'bold' }}>{pagination.totalSize}</span>个
          </div>
          <button
            className="eleExport"
            onClick={() => getExportIncomeAnalysisOrderList()}
            style={{
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            导出
          </button>
        </div>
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
    </MemberManagementTableStyle >
  )


}

export default MemberManagementTable
