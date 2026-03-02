import React, { useState, useEffect } from 'react'
import { Table, Button, Modal, Col, Row, Form, DatePicker, Select, Checkbox, Input, Tag, message } from 'antd'
import { MemberManagementTableStyle } from './style'
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, IQuotationReportItem, ITeammembersReportQuery } from 'model'
import { apiSelectQuotaList, selectNumberPoolCodeList, selectNumberPoolList, exportNumberPool, apiEnableMember, apiSelectQuotaStatusList } from 'api'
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
const { Option } = Select;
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
  const [dynamicTags1, setDynamicTags1] = useState<string[]>([]);
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const [tags, setTags] = useState([]);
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
  const [loading, setLoading] = useState(false);
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [userSelect, setUserSelect] = useState([]);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [isShow, setIsShow] = useState<boolean>(false);
  const [options, setOptions] = useState([]); // 初始选项
  const [selectedItems, setSelectedItems] = useState([]); // 已选内容
  // 处理多选的回调函数
  const [selectedRowKeys, setSelectedRowKeys] = useState([]); // 存储选中的行键值
  const [selectedRows, setSelectedRows] = useState([]); // 存储选中的行数据
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [selectedCheckboxes, setSelectedCheckboxes] = useState([]);  // 存储勾选的复选框
  const [inputValue, setInputValue] = useState(''); // 新增：控制输入框的值
  const columns: ColumnsType<IQuotationReportItem> = [
    {
      title: '号码', align: 'center', width: 200, fixed: 'left', dataIndex: 'phoneNum',
    },
    { title: '标签', align: 'center', width: 80, dataIndex: 'labelDesc', },
    { title: '备注', align: 'center', width: 180, ellipsis: true, },

  ];
  // 监听表格勾选变化
  const onSelectChange = (selectedKeys, selectedRecords) => {
    setSelectedRowKeys(selectedKeys); // 更新选中的键值
    setSelectedRows(selectedRecords); // 更新选中的行数据
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  const getEnterQueryCondition = async () => {
    try {
      selectNumberPoolCodeList({}).then(res => {
        setOptions(res);
      })
    } catch (error) {
    }

  };
  // 模拟搜索
  const handleSearch = (value) => {
    if (!value) return;
    try {
      selectNumberPoolCodeList({}).then(res => {
        setOptions(res);
      })
    } catch (error) {
    }
  };

  // 处理选择变更
  const handleChange = (value) => {
    setSelectedItems(value);
  };
  const onChange = (e: CheckboxChangeEvent) => {
    console.log('checked = ', e.target.checked);
    setChecked(e.target.checked);
  };
  // 提交导出请求
  const handleExport = () => {
    // 获取表单的数据
    if (selectedRows.length === 0) {
      message.warning('请先选择要导出的数据！');
      return;
    }

    // 提取 label 和 number 数据
    const labelList = selectedRows.map((row) => row.labelCode); // 假设有 `label` 字段
    const numberList = selectedRows.map((row) => row.phoneNum); // 假设有 `number` 字段

    const formData = {
      labelList,
      numberList,
    };

    console.log(formData, 'formData');

    // 将表单数据传递给导出接口
    getExportIncomeAnalysisOrderList(formData);
  };
  // 收入分析-导出明细列表
  const getExportIncomeAnalysisOrderList = (paramsQuery) => {
    exportNumberPool(paramsQuery).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  const getSelectMemberList = () => {
    setLoading(true);
    try {
      selectNumberPoolList({ ...paramsQuery, ...pageParams }).then(res => {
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
    selectNumberPoolList(updatedQueryParams)
      .then((res) => {
        setTeamManagementList(res.pageData); // 更新表格数据
        setPagination({ totalSize: res.totalSize }); // 更新总条数
        console.log("分页查询成功，数据：", res.pageData);
      })
      .catch((error) => {
        setTeamManagementList([])
        setPagination({ totalSize: 0 });
        console.error("分页查询失败：", error);
      })
      .finally(() => {
        // 结束加载状态
        setLoading(false);
      });
  };

  const onFinish = (values) => {
    console.log("Form values:", tags,); // 打印提交的表单数据
    setLoading(true);
    // 构造后端需要的查询参数
    const queryData = {
      ...values,
      numberList: tags,
      pageSize: pageParams.pageSize, // 保持当前每页条数
    };

    // 更新分页状态
    setPageParams({ pageNumber: 1, pageSize: pageParams.pageSize });

    // 更新查询条件
    setQueryParams(queryData);

    console.log("查询参数：", queryData);

    // 发起查询请求
    selectNumberPoolList(queryData)
      .then((res) => {
        if (res && res.pageData) {
          setTeamManagementList(res.pageData); // 更新表格数据
          setPagination({ totalSize: res.totalSize }); // 更新总条数
          console.log("查询成功，数据：", res.pageData);
        } else {
          console.warn("查询返回结果为空或格式不正确");
        }
      })
      .catch((error) => {
        console.error("查询失败：", error);
      })
      .finally(() => {
        // 结束加载状态
        setLoading(false);
      });
  };

  const updateSelectedConditions = (type, values) => {
    const newConditions = values.map((value) => `${type}-${value}`);
    setSelectedConditions((prev) =>
      [...prev?.filter((cond) => !cond.startsWith(`${type}-`)), ...newConditions]
    );
    const updatedParams = {
      ...form.getFieldsValue(), // 实时从表单获取值
      pageNumber: pageParams.pageNumber,
      pageSize: pageParams.pageSize,
      // 删除条件后从第一页开始
    };
    fetchData(updatedParams);
  };


  const onReset = () => {
    form.resetFields(); // 重置表单
    setQueryParams({}); // 清空查询参数
    setPageParams({ pageNumber: 1, pageSize: 10 }); // 重置分页到第一页，默认每页10条
    setSelectedConditions([]);
    setTags([])// 重置数组为空
    console.log("表单已重置");

    // 重新获取初始数据
    selectNumberPoolList({ pageNumber: 1, pageSize: 10 })
      .then((res) => {
        setTeamManagementList(res.pageData); // 更新表格数据
        setPagination({ totalSize: res.totalSize }); // 更新总条数
        console.log("重置后数据加载成功：", res.pageData);
      })
      .catch((error) => {
        console.error("重置后数据加载失败：", error);
      });
  };
  // 添加号码到标签列表和已选条件
  const handleAddTag = (value) => {
    if (!value) {
      message.error('请输入号码');
      return;
    }

    if (/^\d{11}$/.test(value)) {
      if (!tags.includes(value)) {
        setTags((prevTags) => [...prevTags, value]); // 更新标签
        setSelectedConditions((prev) => [...prev, `号码-${value}`]); // 同步更新已选条件
        setInputValue(''); // 清空输入框
      } else {
        message.warning('号码已存在');
      }
    } else {
      message.error('请输入有效的11位号码'); // 输入格式错误提示
    }
  };

  // 移除标签和已选条件
  // 删除标签并更新 selectedCheckboxes
  const handleRemoveTag = (removedTag) => {
    setTags((prevTags) => prevTags?.filter(tag => tag !== removedTag));
    setSelectedConditions((prev) => prev?.filter((cond) => !cond.endsWith(`-${removedTag}`))); // 同步移除已选条件

    // 更新复选框选中项的状态
    setSelectedCheckboxes((prev) => {
      const updatedCheckboxes = prev.filter((checkbox) => checkbox !== removedTag);
      console.log('Updated checkboxes:', updatedCheckboxes); // 打印检查更新后的复选框状态
      return updatedCheckboxes;
    });
  };
  const fetchData = (params) => {
    setLoading(true);
    selectNumberPoolList(params)
      .then((res) => {
        if (res && res.pageData) {
          setTeamManagementList(res.pageData);
          setPagination({ totalSize: res.totalSize });
        } else {
          setTeamManagementList([]);
          setPagination({ totalSize: 0 });
        }
      })
      .catch((error) => {
        console.error("查询失败：", error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // 移除已选条件
  // 移除已选条件并同步更新复选框
  const removeSelectedCondition = (index) => {
    const removedCondition = selectedConditions[index];
    const [type, valueToRemove] = removedCondition.split('-'); // 提取条件类型和移除的值

    // 从 selectedConditions 中删除对应的条件
    setSelectedConditions((prevConditions) => prevConditions.filter((_, i) => i !== index));

    // 如果是标签类型的条件
    if (type === '标签') {
      // 找到对应的 code 值
      const codeToRemove = options.find(item => item.name === valueToRemove)?.code;

      // 移除标签
      if (codeToRemove) {
        // 更新标签字段
        const updatedLabelList = form.getFieldValue('labelList').filter((code) => code !== codeToRemove);
        form.setFieldValue('labelList', updatedLabelList);

        // 更新复选框状态
        setSelectedCheckboxes(updatedLabelList);
      }
    }

    // 如果是号码类型的条件
    if (type === '号码') {
      // 从号码列表中移除对应的号码
      setTags((prevTags) => prevTags?.filter(tag => tag !== valueToRemove));

      // 更新表单中的 numberList，移除对应的号码
      const updatedNumberList = form.getFieldValue('numberList')?.filter((item) => item !== valueToRemove);
      form.setFieldValue('numberList', updatedNumberList);
    }
    const updatedParams = {
      ...form.getFieldsValue(), // 实时从表单获取值
      pageNumber: pageParams.pageNumber,
      pageSize: pageParams.pageSize,
      // 删除条件后从第一页开始
    };
    fetchData(updatedParams);
    // 如果是其他类型的条件，可以在此添加更多逻辑...
  };


  useEffect(() => {
    getEnterQueryCondition();
    getSelectMemberList();
  }, [])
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
          initialValues={{ layout: formLayout }} autoComplete="off">

          {/* 标签选择 */}
          <Col span={24}>
            <Form.Item name="labelList" label="标签：">
              <Checkbox.Group
                onChange={(checkedValues) => {
                  // 当复选框状态变化时，更新 selectedConditions 和 labelList 字段
                  updateSelectedConditions("标签", checkedValues.map((code) =>
                    options.find((item) => item.code === code).name
                  ));
                }}
              >
                {options.map((item, index) => (
                  <Checkbox key={index} value={item.code}>
                    {item.name}
                  </Checkbox>
                ))}
              </Checkbox.Group>
            </Form.Item>
          </Col>


          {/* 手机号输入 */}
          <Col span={24}>
            <Form.Item label="号码：" name="numberList">
              <Input.Group compact>
                <Input
                  style={{ width: '400px' }}
                  placeholder="请输入11位号码"
                  value={inputValue} // 使用状态管理输入框的值
                  onChange={(e) => setInputValue(e.target.value)} // 更新输入框的状态
                />
                <Button
                  type="primary"
                  onClick={() => handleAddTag(inputValue.trim())} // 调用添加标签函数
                >
                  添加为查询条件
                </Button>
              </Input.Group>

              {/* 显示添加的号码标签 */}
              <div style={{ marginTop: '6px' }}>
                {tags.map(tag => (
                  <Tag
                    key={tag}
                    closable
                    onClose={() => handleRemoveTag(tag)} // 删除标签
                  >
                    号码-{tag}
                  </Tag>
                ))}
              </div>
            </Form.Item>
          </Col>



          {/* 提交与清空 */}
          <Form.Item>
            <Row gutter={8}>
              <Col>
                {buttonList.includes('/selectMarketEnterList') && (
                  <Button type="primary" htmlType="submit">
                    查询
                  </Button>
                )}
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
      {/* {selectedConditions.length > 0 && (
        <Col span={24}>
          <div
            style={{
              padding: '10px',
              borderTop: '1px solid #ddd',
              backgroundColor: '#fff',
            }}
          >
            <Form.Item label="已选条件：">
              <div>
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
          </div>
        </Col>
      )} */}
      {/* 导出部分 */}
      <div
        className="RealTimeListqueryFromTable"
        style={{ padding: '10px', borderRadius: '4px' }}
      >
        <div
          className="choxSeleBox"
          style={{ display: 'flex', alignItems: 'center' }}
        >
          <div>
            已选择
            <span style={{ color: '#0055ff', fontWeight: 'bold' }}> {selectedRowKeys.length}</span>项
          </div>

          {buttonList.includes('/exportMarketEnter') && (
            <button
              className="eleExport"
              onClick={handleExport}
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
            </button>
          )}
        </div>
      </div>

      <div className='RealTimeListqueryFromTable'>
        <Table
          scroll={{ x: '100%' }}
          bordered
          columns={columns}
          loading={loading} // 绑定 loading 状态
          dataSource={teamManagementList}
          rowKey={record => record.id}
          rowSelection={rowSelection} // 添加多选功能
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
