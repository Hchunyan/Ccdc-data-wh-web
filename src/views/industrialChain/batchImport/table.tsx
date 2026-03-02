import React, { useState, useEffect } from 'react'
import { Table, Space, Tooltip, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { TeamManagementStyle } from './style'
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, IReportItem, ITeammembersReportQuery } from 'model'
import { apiSelectTeamList, apiSelectImportRecordList, apiExportIncomeAnalysisOrderList, apiSelectStatCycleComboBox } from 'api'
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
  ExclamationCircleOutlined,
  DownloadOutlined
} from '@ant-design/icons'
const { RangePicker } = DatePicker;
interface Props {
  queryParams: ITeammembersReportQuery
  onUpdated?: (e: any) => void
  onDetails?: (e: any) => void
}

const TeamManagementTable = ({ queryParams, onUpdated, onDetails }: Props) => {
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
  const [orderSourceList, setOrderSourceList] = useState([
    { code: '导入中', name: '导入中' },
    { code: '已完成', name: '已完成' },
    { code: '导入失败', name: '导入失败' }
  ]);
  const [orderSourceList2, setOrderSourceList2] = useState([
    { code: '产业链图谱', name: '产业链图谱' },
    { code: '产品信息', name: '产品信息' },
  ]);
  const columns: ColumnsType<IReportItem> = [
    {
      title: '导入文件名称', align: 'center', dataIndex: 'importFileName',
    },
    {
      title: '数据类型', align: 'center', dataIndex: 'fileClassify',
      // render: (text, record) => (
      //   <Space size="middle">
      //     {nameHide(text)}
      //   </Space>
      // )
    },
    {
      title: '导入时间', align: 'center', dataIndex: 'importDate',
      // render: (text, record) => (
      //   <Space size="middle">
      //     {phoneHide(text)}
      //   </Space>
      // )
    },
    {
      title: '导入状态', align: 'center', dataIndex: 'importStatus', width: '120px',
      // render: (text, record) => (
      //   <Space size="middle">
      //     {emailHide(text)}
      //   </Space>
      // )
    },
    { title: '预计导入数', align: 'center', dataIndex: 'expectImportCount' },
    { title: '实际导入数', align: 'center', dataIndex: 'actualImportCount' },
    { title: '失败数', align: 'center', dataIndex: 'failCount' },
    { title: '操作人', align: 'center', dataIndex: 'operatePerson' },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (text, record) => (
        <div>
          {record.failCount > 0 ?
            <Button type="link" icon={<DownloadOutlined />} onClick={() => download(record)}>
              下载失败数据
            </Button> : ''}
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
        params.importDateBegin = params.rangePicker[0];
        params.importDateEnd = params.rangePicker[1];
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
  const getExportIncomeAnalysisOrderList = (paramsQuery) => {
    apiExportIncomeAnalysisOrderList(paramsQuery).then(res => {
      window.location.href = res.filePath;
      console.log('导出成功')
    })
  }
  const getSelectTeamList = () => {
    try {
      apiSelectImportRecordList({ ...paramsQuery, ...pageParams }).then(res => {
        // let { pageData, ...pagination_ } = res
        // console.log(res)
        // setReportFromList(res);
        // setAccountList(pageData)
        // setPagination(pagination_)
        setPagination({ totalSize: res.totalSize })
        setTeamManagementList(res.pageData);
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
  // const updateTeam = (e: any) => {
  //   onUpdated(e);
  // }
  /** 下载模板 */
  const download = (e: any) => {
    window.location.href = e.processResultUrl;
  }
  const onDetailsFun = (e: any) => {
    onDetails(e);
  }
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
  const creatReport = (record) => {
    console.log(record);
    // apiManualTblRepConfigInfo({id: record.id }).then(res => {
    //   message.success('生成报表成功！')
    //   getReportFromList();
    // })
  }
  const deleteReport = (record) => {
    confirm({
      title: '确认要删除吗？',
      icon: <ExclamationCircleOutlined />,
      content: '',
      okText: '删除',
      cancelText: '取消',
      onOk() {
        // apiDeleteTblRepConfigInfo({id: record.id }).then(res => {
        //   message.success('删除成功！')
        //   getReportFromList();
        // })
      }
    })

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
  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };
  useEffect(() => {
    // handleSubmit();
    // getOrderConditionFun();
    getSelectTeamList();
    // getReportFromList();
    // handllonding()
  }, [pageParams, queryParams])
  return (
    <TeamManagementStyle>
      <div className="RealTimeListqueryFrom">
        <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
          <Form.Item label="数据类型" name="fileClassify">
            <Select placeholder="请选择" onChange={handleChange} allowClear showArrow style={{ width: '160px' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
              {/* <Select.Option value='线下购买'>线下购买</Select.Option>
              <Select.Option value='客户自主下单'>客户自主下单</Select.Option> */}
              {orderSourceList2.map((item: any, index: any) => {
                return (
                  <Select.Option value={item.name} key={item.code}>{item.name}</Select.Option>
                )
              })}
            </Select>
          </Form.Item>
          <Form.Item
            name="importFileName"
            label="导入文件名称"
          >
            <Input placeholder="请输入导入文件名称" />
          </Form.Item>
          <Form.Item
            name="importStatus"
            label="导入状态"
          >
            <Select placeholder="请选择" onChange={handleChange} allowClear showArrow style={{ width: '160px' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
              {/* <Select.Option value='线下购买'>线下购买</Select.Option>
              <Select.Option value='客户自主下单'>客户自主下单</Select.Option> */}
              {orderSourceList.map((item: any, index: any) => {
                return (
                  <Select.Option value={item.name} key={item.code}>{item.name}</Select.Option>
                )
              })}
            </Select>
          </Form.Item>
          <Form.Item
            name="operatePerson"
            label="操作人"
          >
            <Input placeholder="请输入操作人" />
          </Form.Item>
          <Form.Item label="导入时间" name="rangePicker">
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
      <div className="RealTimeListqueryFromTable">
        <Table
          bordered
          columns={columns}
          dataSource={teamManagementList}
          rowKey={'id'}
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

    </TeamManagementStyle>
  )


}

export default TeamManagementTable
