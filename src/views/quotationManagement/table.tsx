import React, { useState, useEffect } from 'react'
import { Table, Space, Tooltip, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { MemberManagementTableStyle } from './style'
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
      title: '报价单编号', align: 'center', fixed: 'left', width: 130, dataIndex: 'quotaNo',
      render: (text, record) => (
        <Space size="middle">
          <a onClick={() => onDetailsFun(record)}>{text}</a>
        </Space>
      )
    },
    { title: '关联询单编号', align: 'center', width: 130, dataIndex: 'inquiryNo', },
    { title: '来源', align: 'center', width: 120, dataIndex: 'dataSource' },
    { title: '企业', align: 'center', width: 120, ellipsis: true, dataIndex: 'supplierCompany' },
    {
      title: '联系人', align: 'center', width: 120, dataIndex: 'contactName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '手机号', align: 'center', width: 120, dataIndex: 'contactMobile',
      render: (text, record) => (
        <Space size="middle">
          {phoneHide(text)}
        </Space>
      )
    },
    { title: '报价商品明细', align: 'center', width: 120, ellipsis: true, dataIndex: 'productNameDetail' },
    { title: '商品单价', align: 'center', width: 120, dataIndex: 'goodsPrice' },
    {
      title: '跟进人', align: 'center', width: 120, dataIndex: 'followPersonName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '创建人', align: 'center', width: 120, dataIndex: 'createdBy',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    { title: '创建时间', align: 'center', width: 150, dataIndex: 'quotaDate' },
    { title: '报价有效期', align: 'center', width: 150, dataIndex: 'quotaEndDate' },
    { title: '支付状态', align: 'center', width: 120, dataIndex: 'payStatusDesc' },
    { title: '报价单状态', align: 'center', width: 120, dataIndex: 'quotaStatusDesc' },
    {
      title: '操作',
      align: 'center',
      key: 'operation',
      fixed: 'right',
      width: 120,
      render: (text, record) => (
        <div>
          {buttonList.includes('/cancelQuota') && (record.quotaStatusDesc === '已发布' || record.quotaStatusDesc === '待发布' || record.quotaStatusDesc === '待发布') ? <Button type="link" onClick={() => updateTeam(record)}>
            取消报价单
          </Button> : ''}
          {record.quotaStatusDesc === '待审核' ? <Button type="link" onClick={() => toExamine(record)}>
            审核
          </Button> : ''}
        </div>
      )
    }
  ];
  /** 报价单状态拉框 */
  const getSelectIndustry = () => {
    try {
      apiSelectQuotaStatusList({}).then(res => {
        setUserSelect(res)
      })
    } catch (error) {
    }
  }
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
  const onReset = () => {
    formRef.current?.resetFields();
    let pageParams = { pageNumber: 1, pageSize: 10 }
    setParamsQuery({})
    setPageParams(pageParams)
  };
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
  const onChange: DatePickerProps['onChange'] = (date, dateString) => {
    console.log(date, dateString);
  };
  useEffect(() => {
    getSelectIndustry();
    getSelectMemberList();
    // getReportFromList();
    // handllonding()
  }, [pageParams, queryParams])
  return (
    <MemberManagementTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
          <Form.Item
            name="quotaNo"
            label="报价单编号"
          >
            <Input autoComplete="off" placeholder="请输入报价单编号" />
          </Form.Item>
          <Form.Item
            name="inquiryNo"
            label="关联询单编号"
          >
            <Input autoComplete="off" placeholder="请输入关联询单编号" />
          </Form.Item>
          <Form.Item label="来源" name="dataSource">
            <Select placeholder="请选择" style={{ width: '120px' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
              <Select.Option value='APP'>APP</Select.Option>
              <Select.Option value='专家'>专家</Select.Option>
              <Select.Option value='小程序'>小程序</Select.Option>
              <Select.Option value='采购助手'>采购助手</Select.Option>
              <Select.Option value='国际站'>国际站</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="contactMobile"
            label="手机号"
          >
            <Input autoComplete="off" placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item
            name="supplierCompany"
            label="企业名称"
          >
            <Input autoComplete="off" placeholder="请输入企业名称" />
          </Form.Item>
          <Form.Item
            name="productName"
            label="商品名称"
          >
            <Input autoComplete="off" placeholder="请输入商品名称" />
          </Form.Item>
          <Form.Item
            name="createdBy"
            label="创建人"
          >
            <Input autoComplete="off" placeholder="请输入创建人" />
          </Form.Item>
          <Form.Item label="创建时间" name="rangePicker">
            <RangePicker />
          </Form.Item>
          <Form.Item label="支付状态" name="payStatus">
            {/* {支付状态(8000待付保证金 / 8010待付服务费 / 8020已付服务费) } */}
            <Select placeholder="请选择" style={{ width: '120px' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
              <Select.Option value='8000'>待付保证金</Select.Option>
              <Select.Option value='8010'>待付服务费</Select.Option>
              <Select.Option value='8020'>已付服务费</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="状态" name="quotaStatus">
            <Select placeholder="请选择" style={{ width: '120px' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
              {userSelect.map((item: any) => {
                return (
                  <Select.Option value={item.constantCode} key={item.constantCode}>{item.constantName}</Select.Option>
                )
              })}
            </Select>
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
