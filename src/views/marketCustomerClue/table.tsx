import React, { useState, useEffect } from 'react'
import { Table, Space, Cascader, Tag, Checkbox, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { MemberManagementTableStyle } from './style'
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, IQuotationReportItem, ITeammembersReportQuery } from 'model'
import { selectEnterPoolCondition, selectAreaTreeListapi, exportMarketClue, apiEnableMember, selectMarketClueList } from 'api'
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
type LayoutType = Parameters<typeof Form>[0]['layout'];
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
  onAdd?: (e: any) => void
}

const MemberManagementTable = ({ onUpdated, onDetails, onAdd }: Props) => {
  const [form] = Form.useForm();
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const [checked, setChecked] = useState(true);
  const [selectAreaTreeList, setselectAreaTreeList] = useState<string[][]>([]);
  const [queryConditions, setQueryConditions] = useState({
    registeredCapitalList: [],
    inquiryTreeList: [],
    organizationList: [],
    businessStatusList: [],
    incorporationDateList: [],
    contactList: []
  });
  const formRef = React.useRef<FormInstance>(null);
  const { confirm } = Modal;
  let navigator = useNavigate();
  const dispatch = useDispatch();
  const [queryParams, setQueryParams] = useState({}); // 用于存储查询条件
  const [pageParams, setPageParams] = useState({ pageNumber: 1, pageSize: 10 }); // 用于存储分页信息
  const [compStatusArray, setCompStatusArray] = useState([]); // 存储选中的数组
  const [loading, setLoading] = useState(false);
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [userSelect, setUserSelect] = useState([]);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [isShow, setIsShow] = useState<boolean>(false);
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const columns: ColumnsType<IQuotationReportItem> = [
    {
      title: '企业名称', align: 'center', width: 200, fixed: 'left', dataIndex: 'enterpriseName',
    },
    { title: '联系人', align: 'center', width: 80, dataIndex: 'clueContacts', },
    { title: '手机', align: 'center', width: 180, ellipsis: true, dataIndex: 'mobile' },
    { title: '其他联系方式', align: 'center', width: 180, ellipsis: true, dataIndex: 'otherContacts' },
    {
      title: '邮箱', align: 'center', width: 80, dataIndex: 'email',
    },
    {
      title: '营业范围', align: 'center', width: 180, dataIndex: 'businessScope', ellipsis: true,
    },
    { title: '主营产品', align: 'center', width: 90, ellipsis: true, dataIndex: 'mainProducts' },
    { title: '省份地区', align: 'center', width: 180, dataIndex: 'enterProvince' },
    {
      title: '所属行业', align: 'center', width: 80, ellipsis: true, dataIndex: 'industryCategory',
    },
    {
      title: '注册资本', align: 'center', width: 80, dataIndex: 'registerCapital',
    },
    { title: '成立年限', align: 'center', width: 80, dataIndex: 'conpCreatTime' },
    { title: '企业类型', align: 'center', width: 100, dataIndex: 'subjectType' },
    { title: '企业状态', align: 'center', width: 80, ellipsis: true, dataIndex: 'enterStatus' },

  ];
  const FIELD_MAPPING = {
    "联系方式": "contactList",
    "注册资本": "registeredCapitalList",
    "成立年限": "compCreatTimeList",
    "企业状态": "compStatusList",
    "企业类型": "companyTypeList",
    "省份地区": "provinceList",
    "所属行业": "industry",
    "营业范围关键词": "businessScopeList",
    "相关产品": "mainProductsList",
    "屏蔽词": "shieldWordList",
  };

  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const buildQueryData = (values) => {
    const provinceList = [];
    const cityList = [];
    const districtList = [];
    const industryList = [];
    const industryCategoryList = [];

    if (values.provinceList) {
      values.provinceList.forEach((selected) => {
        if (Array.isArray(selected) && selected.length > 0) {
          const provinceId = selected[0];
          const cityId = selected.length > 1 ? selected[1] : null;
          const districtId = selected.length > 2 ? selected[2] : null;

          if (provinceId && !provinceList.includes(provinceId)) provinceList.push(provinceId);
          if (cityId && !cityList.includes(cityId)) cityList.push(cityId);
          if (districtId && !districtList.includes(districtId)) districtList.push(districtId);
        }
      });
    }

    if (values.industry) {
      values.industry.forEach((selected) => {
        if (Array.isArray(selected) && selected.length > 0) {
          const parentIndustry = selected[0];
          const childIndustry = selected[selected.length - 1];

          if (parentIndustry === childIndustry) {
            industryList.push(parentIndustry);
          } else {
            if (!industryList.includes(parentIndustry)) industryList.push(parentIndustry);
            industryCategoryList.push(childIndustry);
          }
        }
      });
    }

    return {
      ...values,
      provinceList,
      cityList,
      districtList,
      industryList,
      industryCategoryList,
      businessScopeList, // 营业范围关键词
      mainProductsList,  // 相关产品
      shieldWordList,    // 屏蔽词
    };
  };
  // 动态存储当前输入框的值
  const [inputValues, setInputValues] = useState({
    business: '',
    products: '',
    blocked: '',
  });


  // 处理多选的回调函数
  const onSelectChange = (selectedKeys) => {
    console.log('Selected Row Keys:', selectedKeys);
    setSelectedRowKeys(selectedKeys); // 更新选中项
  }


  const handleInputChange = (e, type) => {
    const { value } = e.target;
    setInputValues((prev) => ({
      ...prev,
      [type]: value,
    }));
  };

  const addTag = (type, value, setState) => {
    if (!value) {
      message.warning('输入值不能为空！');
      return;
    }
    setState((prev) => {
      if (prev.includes(value)) {
        message.warning('标签已存在！');
        return prev;
      }
      return [...prev, value];
    });

    // 清空输入框
    setInputValues((prev) => ({ ...prev, [type]: '' }));
  };

  const removeTag = (tag, setState) => {
    setState((prev) => prev.filter((item) => item !== tag));
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,

  };
  const getEnterQueryCondition = async () => {
    try {
      selectEnterPoolCondition({}).then(res => {
        setQueryConditions({
          businessStatusList: res.businessStatusList,
          incorporationDateList: res.incorporationDateList,
          inquiryTreeList: res.inquiryTreeList,// 所属行业
          organizationList: res.organizationList, //  企业类型
          registeredCapitalList: res.registeredCapitalList, //  注册资本
          contactList: res.contactList,// 联系方式集合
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
  // 提交导出请求
  const handleExport = () => {
    // 获取表单数据
    const formData = form.getFieldsValue();
    const exportData = buildQueryData(formData);

    console.log("导出参数：", exportData);

    // 调用导出接口
    getExportIncomeAnalysisOrderList(exportData);
  };

  const getExportIncomeAnalysisOrderList = (paramsQuery) => {
    exportMarketClue(paramsQuery)
      .then((res) => {
        if (res.filePath) {
          window.location.href = res.filePath;
          console.log("导出成功");
        } else {
          console.warn("导出失败：未返回文件路径");
        }
      })
      .catch((error) => {
        console.error("导出失败：", error);
      });
  };

  const getSelectMemberList = () => {
    setLoading(true);
    try {
      selectMarketClueList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize })
        console.log(res, 'res');

        setTeamManagementList(res.pageData);
      })
        .finally(() => {
          // 结束加载状态
          setLoading(false);
        });
    } catch (error) {
    }
  }
  const onDetailsFun = (e: any) => {
    onDetails(e);
  }
  const transformAreaTree = (data) => {
    return data.map(item => ({
      ...item, // 保留原有字段
      children: item.childList ? transformAreaTree(item.childList) : [] // 确保子节点是数组
    }));
  };
  const transformedAreaTreeList = transformAreaTree(selectAreaTreeList);
  const handlePageChange = (page, pageSize) => {
    // 更新分页参数
    setLoading(true);

    const updatedPageParams = { pageNumber: page, pageSize };
    setPageParams(updatedPageParams);

    // 触发查询请求
    const updatedQueryParams = {
      ...queryParams,
      pageNumber: page,
      pageSize
    };

    setQueryParams(updatedQueryParams); // 更新查询条件
    selectMarketClueList(updatedQueryParams)
      .then((res) => {
        setTeamManagementList(res.pageData); // 更新表格数据
        setPagination({ totalSize: res.totalSize }); // 更新总条数
        console.log("分页查询成功，数据：", res.pageData);
      })
      .catch((error) => {
        console.error("分页查询失败：", error);
      })
      .finally(() => {
        // 结束加载状态
        setLoading(false);
      });
  };

  const transformIndustryTree = (data) => {
    return data.map(item => ({
      ...item,
      children: item.childList ? transformIndustryTree(item.childList) : [],
    }));
  };
  const onFinish = (values) => {
    console.log("Form values:", values);
    setLoading(true);

    // 构建查询参数，包含分页信息
    const queryData = {
      ...buildQueryData(values),
      pageNumber: pageParams.pageNumber, // 当前页码
      pageSize: pageParams.pageSize,     // 每页条数
    };

    console.log("查询参数：", queryData);

    selectMarketClueList(queryData)
      .then((res) => {
        console.log(res, 'res');

        if (res && res.pageData) {
          setTeamManagementList(res.pageData);
          setPagination({ totalSize: res.totalSize });
          console.log("查询成功，数据：", res.pageData);
        } else {
          setTeamManagementList([]);
          setPagination({ totalSize: 0 });
          console.warn("查询返回结果为空或格式不正确");
        }
      })
      .catch((error) => {
        console.error("查询失败：", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };
  const [businessScopeList, setBusinessKeywords] = useState([]);
  const [mainProductsList, setRelatedProducts] = useState([]);
  const [shieldWordList, setBlockedWords] = useState([]);
  const [selectedConditions, setSelectedConditions] = useState([]);

  const onReset = () => {
    form.resetFields(); // 重置表单
    setQueryParams({}); // 清空查询参数
    setPageParams({ pageNumber: 1, pageSize: 10 }); // 重置分页到第一页，默认每页10条
    setSelectedConditions([]);
    setBusinessKeywords([])
    setRelatedProducts([])
    setBlockedWords([])

    // 重新获取初始数据
    selectMarketClueList({ pageNumber: 1, pageSize: 10 })
      .then((res) => {
        setTeamManagementList(res.pageData); // 更新表格数据
        setPagination({ totalSize: res.totalSize }); // 更新总条数
        console.log("重置后数据加载成功：", res.pageData);
      })
      .catch((error) => {
        console.error("重置后数据加载失败：", error);
      });
  };
  const buildQueryDataFromConditions = (conditions) => {
    const query = {};
    conditions.forEach((condition) => {
      const [field, value] = condition.split("-");
      if (!query[field]) {
        query[field] = [];
      }
      query[field].push(value);
    });
    return query;
  };


  const updateSelectedConditions = async (type, values) => {
    // 将中文字段名映射为英文字段名
    const fieldKey = [type];
    if (!fieldKey) {
      console.error(`未知字段：${type}`);
      return;
    }

    // 构建新的条件（中文）
    const newConditions = values.map((value) => `${type}-${value}`);

    // 合并新条件，移除旧的同类型条件
    const updatedConditions = [
      ...selectedConditions.filter((cond) => !cond.startsWith(`${type}-`)),
      ...newConditions,
    ];

    setSelectedConditions(updatedConditions);

    // 构建查询参数，包括字段名转换为英文
    // const queryData = {
    //   ...buildQueryDataFromConditions(updatedConditions.map((cond) => {
    //     const [field, value] = cond.split('-');
    //     return `${FIELD_MAPPING[field]}-${value}`;  // 转换为英文
    //   })),
    //   pageNumber: pageParams.pageNumber,
    //   pageSize: pageParams.pageSize,
    // };
    // console.log("更新的查询条件：", updatedConditions);
    // console.log("构建的查询参数：", queryData);

    // // 调用查询接口
    // try {
    //   setLoading(true);
    //   const response = await selectMarketClueList(queryData);
    //   if (response && response.pageData) {
    //     setTeamManagementList(response.pageData);
    //     setPagination({ totalSize: response.totalSize });
    //   } else {
    //     setTeamManagementList([]);
    //     setPagination({ totalSize: 0 });
    //   }
    // } catch (error) {
    //   console.error("查询失败：", error);
    //   message.error("查询失败，请稍后重试！");
    // } finally {
    //   setLoading(false);
    // }
  };



  const removeSelectedCondition = async (index) => {
    const removedCondition = selectedConditions[index];
    const [type, value] = removedCondition.split('-');
    console.log(value, 'value');

    // 根据类型清除关联内容
    switch (type) {
      case '省份地区':
        // 从表单中移除相应的省份地区，只删除该值，而不清空整个列表
        const updatedProvinceList = form.getFieldValue('provinceList').filter((item) => item !== value);
        form.setFieldValue('provinceList', updatedProvinceList);
        break;
      case '行业':
        const updatedIndustry = form.getFieldValue('industry').filter((item) => item !== value);
        form.setFieldValue('industry', updatedIndustry);
        break;
      case '联系方式':
        // Only remove the specific value for the selected tag, not all contacts
        const updatedContactList = form.getFieldValue('contactList').filter((item) => item !== value);
        form.setFieldValue('contactList', updatedContactList);
        break;
      case '注册资本':
        const updatedRegisteredCapitalList = form.getFieldValue('registeredCapitalList').filter((item) => item !== value);
        form.setFieldValue('registeredCapitalList', updatedRegisteredCapitalList);
        break;
      case '成立年限':
        const updatedCompCreatTimeList = form.getFieldValue('compCreatTimeList').filter((item) => item !== value);
        form.setFieldValue('compCreatTimeList', updatedCompCreatTimeList);
        break;
      case '企业状态':
        const updatedCompStatusList = form.getFieldValue('compStatusList').filter((item) => item !== value);
        form.setFieldValue('compStatusList', updatedCompStatusList);
        break;
      case '企业类型':
        const updatedCompanyTypeList = form.getFieldValue('companyTypeList').filter((item) => item !== value);
        form.setFieldValue('companyTypeList', updatedCompanyTypeList);
        break;
      case '营业范围关键词':
        setBusinessKeywords((prev) => prev.filter((item) => item !== value));
        break;
      case '相关产品':
        setRelatedProducts((prev) => prev.filter((item) => item !== value));
        break;
      case '屏蔽词':
        setBlockedWords((prev) => prev.filter((item) => item !== value));
        break;
      default:
        break;
    }

    // Remove only the clicked condition from selectedConditions
    const updatedConditions = selectedConditions.filter((_, idx) => idx !== index);
    setSelectedConditions(updatedConditions);

    // If no conditions are left, you can clear the form fields as needed
    if (updatedConditions.length === 0) {
      form.setFieldValue('provinceList', []);  // 清空省份地区
      form.setFieldValue('industry', []);      // 清空行业
      // Other fields can be cleared here as necessary
    }
    // 调用查询接口
    // 构建查询参数，包括字段名转换为英文
    const queryData = {
      ...buildQueryDataFromConditions(updatedConditions.map((cond) => {
        const [field, value] = cond.split('-');
        return `${FIELD_MAPPING[field]}-${value}`;  // 转换为英文
      })),
      pageNumber: pageParams.pageNumber,
      pageSize: pageParams.pageSize,
    };

    console.log("更新的查询条件：", updatedConditions);
    console.log("构建的查询参数：", queryData);

    // 调用查询接口
    try {
      setLoading(true);
      const response = await selectMarketClueList(queryData);
      if (response && response.pageData) {
        setTeamManagementList(response.pageData);
        setPagination({ totalSize: response.totalSize });
      } else {
        setTeamManagementList([]);
        setPagination({ totalSize: 0 });
      }
    } catch (error) {
      console.error("查询失败：", error);
      message.error("查询失败，请稍后重试！");
    } finally {
      setLoading(false);
    }
  };

  const transformedIndustryList = transformIndustryTree(queryConditions.inquiryTreeList);
  useEffect(() => {
    getEnterQueryCondition();
    getSelectMemberList();
    apiselectAreaTreeList();
  }, [])
  const customHeader = {
    head: {
      style: {
        height: '100px',  // 设置表头高度为 100px
        lineHeight: '100px', // 垂直居中
      },
    },
  };
  const formItemLayout =
    formLayout === 'horizontal'
      ? {
        labelCol: { span: 4 },
        wrapperCol: { span: 14 },
      }
      : null;
  return (
    <MemberManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form form={form} onFinish={onFinish}
          loading={loading} // 绑定 loading 状态
          initialValues={{
            compStatusList: [],
            "cityList": [],
            "compCreatTimeList": [],
            "companyName": "",
            "companyTypeList": [],
            "districtList": [],
            "industryCategoryList": [],
            "industryList": [],// 默认值为空数组
          }} initialValues={{ layout: formLayout }} autoComplete="off">

          <Col span={24}>
            <Form.Item name="provinceList" label="省份地区：">
              <Cascader
                options={transformedAreaTreeList}
                placeholder="请选择省份地区"
                style={{ width: '500px' }}
                getPopupContainer={(triggerNode) => triggerNode.parentNode}
                allowClear
                multiple
                value={form.getFieldValue('provinceList')} // 确保 Cascader 的值绑定到表单字段
                fieldNames={{
                  label: 'areaName', // 显示的文本使用 areaName
                  value: 'areaName', // 选择的值也使用 areaName
                  children: 'childList', // 子节点的字段是 childList
                }}
                onChange={(value, selectedOptions) => {
                  console.log("Selected Value:", value);
                  console.log("Selected Options:", selectedOptions);
                  updateSelectedConditions("省份地区", value); // value 就是选中的 areaName
                }}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="industry" label="所属行业：">
              <Cascader
                options={transformedIndustryList} // 使用转换后的数据
                placeholder="请选择所属行业"
                style={{ width: '500px' }}
                getPopupContainer={(triggerNode) => triggerNode.parentNode}
                allowClear
                multiple
                changeOnSelect
                showCheckedStrategy="SHOW_CHILD" // 仅展示子节点
                value={form.getFieldValue('industry')} // 确保 Cascader 的值绑定到表单字段
                fieldNames={{
                  label: 'industryName', // 展示的名称是 industryName
                  value: 'industryName', // 选择的值也是 industryName
                  children: 'childList', // 子节点是 childList
                }}
                onChange={(value, selectedOptions) => {
                  console.log("Selected Value:", value);
                  console.log("Selected Options:", selectedOptions);
                  updateSelectedConditions("行业", value); // value 是选中的行业名称
                }}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="contactList" label="联系方式"  >
              <Checkbox.Group onChange={(checkedValues) =>
                updateSelectedConditions("联系方式", checkedValues.map((code) =>
                  queryConditions.contactList.find((item) => item.code === code).name
                ))
              }>
                {queryConditions.contactList.map((item, index) => (
                  <Checkbox key={index} value={item.code}>
                    {item.name}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item name="registeredCapitalList" label="注册资本"  >
              <Checkbox.Group onChange={(checkedValues) =>
                updateSelectedConditions("注册资本", checkedValues.map((code) =>
                  queryConditions.registeredCapitalList.find((item) => item.code === code).name
                ))
              }>
                {queryConditions.registeredCapitalList.map((item, index) => (
                  <Checkbox key={index} value={item.code}>
                    {item.name}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>
          </Col>


          <Col span={24}>
            <Form.Item name="compCreatTimeList" label="成立年限：">
              <Checkbox.Group
                onChange={(checkedValues) => {
                  updateSelectedConditions(
                    "成立年限",
                    checkedValues.map((code) =>
                      queryConditions.incorporationDateList.find((item) => item.code === code)?.name
                    )
                  );
                }}
              >
                {queryConditions.incorporationDateList.map((item, index) => (
                  <Checkbox key={index} value={item.code}>
                    {item.name}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item name="compStatusList" label="企业状态：">
              <Checkbox.Group
                options={queryConditions.businessStatusList.map((item) => ({
                  label: item.name,
                  value: item.code,
                }))}
                onChange={(checkedValues) => {
                  updateSelectedConditions(
                    "企业状态",
                    checkedValues.map((code) =>
                      queryConditions.businessStatusList.find((item) => item.code === code)?.name
                    )
                  );
                }}
              />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item name="companyTypeList" label="企业类型：">
              <Checkbox.Group
                style={{ marginTop: '5px' }}
                options={queryConditions.organizationList.map((item) => ({
                  label: item.name,
                  value: item.code,
                }))}
                onChange={(checkedValues) => {
                  updateSelectedConditions(
                    "企业类型",
                    checkedValues.map((code) =>
                      queryConditions.organizationList.find((item) => item.code === code)?.name
                    )
                  );
                }}
              />
            </Form.Item>
          </Col>

          <Form.Item label="营业范围关键词：" style={{ marginTop: '20px' }}>
            <Input.Group compact>
              <Input
                placeholder="请输入经营范围"
                style={{ width: '400px' }}
                value={inputValues.business}
                onChange={(e) => handleInputChange(e, 'business')}
                onPressEnter={() => {
                  if (inputValues.business.trim()) { // 检查值是否为空
                    addTag('business', inputValues.business, setBusinessKeywords);
                    updateSelectedConditions("营业范围关键词", [...businessScopeList, inputValues.business]);
                  }
                }}
              />
              <Button
                type="primary"
                onClick={() => {
                  if (inputValues.business.trim()) { // 检查值是否为空
                    addTag('business', inputValues.business, setBusinessKeywords);
                    updateSelectedConditions("营业范围关键词", [...businessScopeList, inputValues.business]);
                  } else {
                    message.warn('请输入数据！');
                  }
                }}
              >
                添加查询条件
              </Button>
            </Input.Group>
            <div style={{ marginTop: '10px' }}>
              {businessScopeList.map((keyword) => (
                <Tag
                  key={keyword}
                  closable
                  onClose={() => {
                    removeTag(keyword, setBusinessKeywords);
                    updateSelectedConditions(
                      "营业范围关键词",
                      businessScopeList.filter((item) => item !== keyword)
                    );
                  }}
                >
                  {keyword}
                </Tag>
              ))}
            </div>
          </Form.Item>

          <Form.Item label="相关产品：">
            <Input.Group compact>
              <Input
                placeholder="请输入相关产品"
                style={{ width: '442px' }}
                value={inputValues.products}
                onChange={(e) => handleInputChange(e, 'products')}
                onPressEnter={() => {
                  if (inputValues.products.trim()) { // 检查值是否为空
                    addTag('products', inputValues.products, setRelatedProducts);
                    updateSelectedConditions("相关产品", [...mainProductsList, inputValues.products]);
                  }
                }}
              />
              <Button
                type="primary"
                onClick={() => {
                  if (inputValues.products.trim()) { // 检查值是否为空
                    addTag('products', inputValues.products, setRelatedProducts);
                    updateSelectedConditions("相关产品", [...mainProductsList, inputValues.products]);
                  } else {
                    message.warn('请输入数据！');
                  }
                }}
              >
                添加查询条件
              </Button>
            </Input.Group>
            <div style={{ marginTop: '10px' }}>
              {mainProductsList.map((product) => (
                <Tag
                  key={product}
                  closable
                  onClose={() => {
                    removeTag(product, setRelatedProducts);
                    updateSelectedConditions(
                      "相关产品",
                      mainProductsList.filter((item) => item !== product)
                    );
                  }}
                >
                  {product}
                </Tag>
              ))}
            </div>
          </Form.Item>

          <Form.Item label="屏蔽词：">
            <Input.Group compact>
              <Input
                placeholder="请输入屏蔽词"
                style={{ width: '455px' }}
                value={inputValues.blocked}
                onChange={(e) => handleInputChange(e, 'blocked')}
                onPressEnter={() => {
                  if (inputValues.blocked.trim()) { // 检查值是否为空
                    addTag('blocked', inputValues.blocked, setBlockedWords);
                    updateSelectedConditions("屏蔽词", [...shieldWordList, inputValues.blocked]);
                  }
                }}
              />
              <Button
                type="primary"
                onClick={() => {
                  if (inputValues.blocked.trim()) { // 检查值是否为空
                    addTag('blocked', inputValues.blocked, setBlockedWords);
                    updateSelectedConditions("屏蔽词", [...shieldWordList, inputValues.blocked]);
                  } else {
                    message.warn('请输入数据！');
                  }
                }}
              >
                添加查询条件
              </Button>
            </Input.Group>
            <div style={{ marginTop: '10px' }}>
              {shieldWordList.map((word) => (
                <Tag
                  key={word}
                  closable
                  onClose={() => {
                    removeTag(word, setBlockedWords);
                    updateSelectedConditions(
                      "屏蔽词",
                      shieldWordList.filter((item) => item !== word)
                    );
                  }}
                >
                  {word}
                </Tag>
              ))}
            </div>
          </Form.Item>

          {/* 提交与清空 */}
          <Form.Item>
            <Row gutter={8}>
              <Col>

                {buttonList.includes('/selectMarketEnterList') ? <Button type="primary" htmlType="submit">
                  查询
                </Button> : ''}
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
      {/* {selectedConditions.length > 0 ? (
        <Col span={24}>
          <Form.Item label="已选条件：" style={{ marginBottom: 0 }}>
            <div >
              {selectedConditions.map((condition, index) => (
                <Tag
                  key={index}
                  closable
                  onClose={() => removeSelectedCondition(index)}
                  color="blue"
                >
                  {condition}
                </Tag>
              ))}
            </div>
          </Form.Item>
        </Col>
      ) : ""} */}
      <div
        className="RealTimeListqueryFromTable"
        style={{ padding: '10px', borderRadius: '4px', borderTop: '1px solid #d9d9d9', marginTop: '10px' }}
      >

        <div
          className="choxSeleBox"
          style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}
        >
          <div>
            已选择
            <span style={{ color: '#0055ff', fontWeight: 'bold' }}> {selectedRowKeys.length}</span>项
          </div>

          {buttonList.includes('/exportMarketEnter') ? <button
            className="eleExport"
            onClick={handleExport}  //
            style={{
              backgroundColor: '#007bff',
              color: '#fff',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              marginLeft: '10px'
            }}
          >
            导出
          </button> : ''}
        </div>
      </div>

      <div className='RealTimeListqueryFromTable'>
        <Table
          scroll={{ x: '100%' }}
          bordered
          columns={columns}
          loading={loading} // 绑定 loading 状态
          dataSource={teamManagementList}
          rowSelection={rowSelection} // 添加多选功能
          rowKey={record => record.id}
          className="custom-table mt-10"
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
