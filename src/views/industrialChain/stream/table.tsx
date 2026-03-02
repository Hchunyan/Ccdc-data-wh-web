import React, { useState, useEffect, useRef } from 'react'
import { Checkbox, Table, Pagination, Tooltip, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { OrderManagementTableStyle, CanvasLineStyle } from './style'
import { PageParams, IReportItem, ITeammembersReportQuery } from 'model'
import { apiProductStreamExport, apiCancelOrder, apiSelectProductStreamList, apiSelectTeamList, apiSelectIncomeAnalysisOrderList, apiExportIncomeAnalysisOrderList, apiSelectStatCycleComboBox } from 'api'
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { useLocation } from 'react-router-dom';
import { setBreadcrumbState } from 'store/slice/title'
import { XhhyBaseVO } from 'Xhhy-common/common';
import type { FormInstance } from 'antd/es/form';
import type { DatePickerProps } from 'antd';
import IndustryChainComponent from './IndustryChainComponent';
import CanvasLine from './dialog/canvasLine';
import { log } from 'console'
const { RangePicker } = DatePicker;
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
  onUpdateOrder?: (e: any) => void

}

const OrderManagementTable = ({ queryParams, onUpdated, onDetails, onUpdateOrder }: Props) => {
  const [form] = Form.useForm();
  const location = useLocation();
  const formRef = React.useRef<FormInstance>(null);
  const { confirm } = Modal;
  let navigator = useNavigate();
  const dispatch = useDispatch();
  const [totalSize, setTotalSize] = useState<number>(0);
  const [cycleTimelList, setCycleTimelList] = useState<Array<XhhyBaseVO>>([]);
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [incomeAnalysisIncome, setIncomeAnalysisIncome] = useState<any>('');
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [isShow, setIsShow] = useState<boolean>(false);
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const [selectedRowKeysList, setSelectedRowKeysList] = useState([] as any);
  const [loading, setLoading] = useState<boolean>(false);
  const molNameRef = useRef(form.getFieldValue('molName'));
  const [molName, setMolName] = useState(''); // 使用 state 存储 molName
  const handleSubmit = (molName: string) => {
    form
      .validateFields()
      .then((params) => {
        console.log('查询参数', params);
        setParamsQuery({ ...params, molName });
        setPageParams({ pageNumber: 1, pageSize: 10 });

        // 发起新的查询请求
        getSelectTeamList({ ...params, ...pageParams });
      })
      .catch((info) => {
        console.log('Validate Failed:', info);
      });
  };

  // 收入分析-导出明细列表
  const getExportIncomeAnalysisOrderList = () => {
    apiProductStreamExport(selectedRowKeysList).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  const getSelectTeamList = async (queryParams: any) => {
    setLoading(true);  // 开始加载
    try {
      const res = await apiSelectProductStreamList(queryParams);
      setPagination({ totalSize: res.totalSize });
      setTeamManagementList(res.pageData);
    } catch (error) {
      console.log('API请求失败:', error);
    } finally {
      setLoading(false);  // 请求完成，关闭 loading
    }
  };
  const onReset = () => {
    formRef.current?.resetFields();
    let pageParams = { pageNumber: 1, pageSize: 10 }
    setParamsQuery({})
    setPageParams(pageParams)
  };
  const handlePageChange = (page, pageSize) => {
    console.log(page, pageSize)
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  // 用于接收分页信息的函数
  const updatePageParams = (pageNumber: number, pageSize: number) => {
    setPageParams({ pageNumber, pageSize });
    // 发起查询请求
  };
  // 父组件通过子组件接收 molName 并更新表单
  const updateMolName = (molName: string) => {
    form.setFieldsValue({ molName })
    getSelectTeamList({ ...pageParams, molName });
  };
  useEffect(() => {
    // 获取 location 对象
    const { molName, id } = location.state || {};  // 从 state 中解构获取参数
    if (molName) {
      form.setFieldsValue({ molName });
      getSelectTeamList({ ...pageParams, molName });
    }
  }, [form]);
  useEffect(() => {
    const values = form.getFieldsValue();
    const molNameFromForm = values.molName;
    setMolName(molNameFromForm); // 每次表单值变化时更新 molName
    console.log(molNameFromForm, 'molNameFromForm');

    // 页面加载时或者 `molName` 或 `pageParams` 改变时发起请求
    getSelectTeamList({ ...pageParams, molName: molNameFromForm });

    console.log(values, 'values');
  }, [form, pageParams]); // 只监听 `form` 和 `pageParams` 的变化
  return (
    <OrderManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
          <Form.Item
            name="molName"
            label="产品名称"
          >
            <Input autoComplete="off" placeholder="请输入产品名称" />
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
        {!loading && (
          selectedRowKeysList.length > 0 ? (
            <div className='choxSeleBox'>
              <div>已选<span style={{ color: '#0055ff' }}>{selectedRowKeysList.length}</span>项</div>
              <div className='eleExport' onClick={() => getExportIncomeAnalysisOrderList()}>导出</div>
            </div>
          ) : (
            <div className='choxSeleBox'>
              <div>为您找到相关结果约<span style={{ color: '#0055ff' }}>{pagination.totalSize}</span>个</div>
            </div>
          )
        )}
      </div>
      <CanvasLineStyle>
        <IndustryChainComponent pageData={teamManagementList}
          totalSize={pagination.totalSize}
          pageParams={pageParams}
          setPageParams={setPageParams}
          loading={loading}
          buttonList={buttonList}
          updateMolName={updateMolName}
          updatePageParams={updatePageParams}></IndustryChainComponent>
      </CanvasLineStyle >
    </OrderManagementTableStyle >
  )


}

export default OrderManagementTable
