import React, { useState, useEffect } from 'react'
import { Checkbox, Pagination, Table, Space, Tooltip, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { OrderManagementTableStyle, CanvasLineStyle } from './style'
import type { CheckboxValueType } from 'antd/es/checkbox/Group';
import bgimg5 from './../../../assets/icon/shouruo.png';
import { PageParams, IReportItem, ITeammembersReportQuery } from 'model'
import { apiDeleteProduct, apiCheckOrder, apiProductStreamExport, apiCancelOrder, apiSelectProductStreamList, apiSelectTeamList, apiSelectIncomeAnalysisOrderList, apiExportIncomeAnalysisOrderList, apiSelectStatCycleComboBox } from 'api'
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { setBreadcrumbState } from 'store/slice/title'
import { XhhyBaseVO } from 'Xhhy-common/common';
import type { FormInstance } from 'antd/es/form';
import type { DatePickerProps } from 'antd';
import IndustryChainComponent from './IndustryChainComponent';
import CanvasLine from './dialog/canvasLine';
const { RangePicker } = DatePicker;
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
  onUpdateOrder?: (e: any) => void

}

const OrderManagementTable = ({ queryParams, onUpdated, onDetails, onUpdateOrder }: Props) => {
  const [form] = Form.useForm();
  const formRef = React.useRef<FormInstance>(null);
  const { confirm } = Modal;
  let navigator = useNavigate();
  const dispatch = useDispatch();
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
      // getSelectTeamList();
      try {
      } catch (error) {
      }
    }).catch(info => {
      console.log('Validate Failed:', info)
    })

  };

  // 收入分析-导出明细列表
  const getExportIncomeAnalysisOrderList = () => {
    apiProductStreamExport(selectedRowKeysList).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  const getSelectTeamList = () => {
    try {
      apiSelectProductStreamList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize });
        setTeamManagementList(res.pageData);
      })
    } catch (error) {
    }
  }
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
  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };
  useEffect(() => {
    getSelectTeamList();
  }, [pageParams, queryParams])
  return (
    <OrderManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
          <Form.Item
            name="productName"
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
        {selectedRowKeysList.length > 0 ? <div className='choxSeleBox'>
          <div>已选<span style={{ color: '#0055ff' }}>{selectedRowKeysList.length}</span>项</div>
          <div className='eleExport' onClick={() => getExportIncomeAnalysisOrderList()}>导出</div>
        </div> : <div className='choxSeleBox'>
          <div>共筛选出<span style={{ color: '#0055ff' }}>{pagination.totalSize}</span>个结果</div></div>}
        <CanvasLineStyle>
          <IndustryChainComponent></IndustryChainComponent>
        </CanvasLineStyle >
      </div >
    </OrderManagementTableStyle >
  )


}

export default OrderManagementTable
