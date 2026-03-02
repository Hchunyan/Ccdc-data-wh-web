import React, { useState, useEffect } from 'react'
import { Table, Space, Tooltip, Text, Button, message, Modal, Col, Row, Form, DatePicker, Select, Input } from 'antd'
import { MemberManagementTableStyle } from './style'
import bgimg5 from './../../../assets/icon/shouruo.png';
import { Pagination, PageParams, IQuotationReportItem, ITeammembersReportQuery } from 'model'
import { apiSelectInquiryList, apiSelectInquiryStatusList, apiDisableMember, apiExportIncomeAnalysisOrderList, apiEnableMember, apiselectInquiryComboxList } from 'api'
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
  const [countryList, setcountryList] = useState<Array<XhhyBaseVO>>([]) // 国家
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const columns: ColumnsType<IQuotationReportItem> = [
    {
      title: '询单编号', fixed: 'left', align: 'center', key: '1', width: 130, dataIndex: 'inquiryNo',
      render: (text, record) => (
        <Space size="middle">
          <a key="edit" onClick={() => onDetailsFun(record)}>{text}</a>
        </Space>
      )
    },
    { title: '来源', align: 'center', key: '2', width: 120, dataIndex: 'dataSource', },
    { title: '采购商', align: 'center', key: '3', width: 200, ellipsis: true, dataIndex: 'inquiryCompany' },
    { title: '国家', align: 'center', key: '3', width: 150, ellipsis: true, dataIndex: 'country' },
    { title: '省份', align: 'center', key: '4', width: 120, dataIndex: 'receiveProvince' },
    {
      title: '联系人', align: 'center', key: '5', width: 120, dataIndex: 'contactName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '手机号', align: 'center', key: '6', width: 120, dataIndex: 'contactMobile',
      render: (text, record) => (
        <Space size="middle">
          {phoneHide(text)}
        </Space>
      )
    },
    { title: '询盘商品明细', align: 'center', key: '7', width: 150, ellipsis: true, dataIndex: 'productNameDetail' },
    { title: '采购意向', align: 'center', key: '7', width: 120, ellipsis: true, dataIndex: 'purchaseIntention' },
    { title: '是否包含敏感词', align: 'center', key: '8', width: 120, dataIndex: 'sensitiveWords' },
    { title: '危化品级别', align: 'center', key: '9', width: 120, dataIndex: 'hazardousChemicals' },
    { title: '报价所需积分', align: 'center', key: '10', width: 120, dataIndex: 'quotaIntegral' },
    { title: '报价截止日期', align: 'center', key: '11', width: 150, dataIndex: 'quotaEndDate' },
    { title: '所属团队', align: 'center', key: '12', width: 120, dataIndex: 'teamName' },
    {
      title: '跟进人', align: 'center', key: '13', width: 120, dataIndex: 'followPersonName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '创建人', align: 'center', key: '14', width: 120, dataIndex: 'createdBy',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    { title: '创建时间', align: 'center', key: '15', width: 150, dataIndex: 'inquiryDate' },
    // { title: '支付状态', align: 'center', key: '1', dataIndex: 'payStatusDesc' },
    { title: '询单状态', align: 'center', key: '16', width: 120, dataIndex: 'inquiryStatusDesc' },
    {
      title: '操作',
      align: 'center',
      width: 120,
      key: 'operation',
      fixed: 'right',
      render: (text, record) => (
        <div key='auditInquiry'>
          {buttonList.includes('/auditInquiry') && record.inquiryStatusDesc === '待平台审核' ? <Button type="link" onClick={() => toExamine(record)}>
            审核
          </Button> : ''}
          {/* {buttonList.includes('/updateMember') ? <Button type="link" onClick={() => updateTeam(record)}>
            自动推荐
          </Button> : ''} */}
        </div>
      )
    }
  ]
  /** 报价单状态拉框 */
  const getSelectIndustry = () => {
    try {
      apiSelectInquiryStatusList({}).then(res => {
        setUserSelect(res)
      })
    } catch (error) {
    }
  }
  useEffect(() => {
    fetchData();
  }, [])
  const fetchData = () => {
    try {
      apiselectInquiryComboxList({}).then(res => {
        const { countryList } = res
        setcountryList(countryList) // 国家

      })
    } catch (error) {
    }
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
      apiSelectInquiryList({ ...paramsQuery, ...pageParams }).then(res => {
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
  // 审核
  const toExamine = (e: any) => {
    onAdd(e);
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
  //启用成员
  const upenableMember = (record) => {
    confirm({
      title: '确定启用？',
      icon: <ExclamationCircleOutlined />,
      content: '',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        apiEnableMember({ id: record.id }).then(res => {
          message.success('启用成功！')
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
            name="inquiryNo"
            label="询单编号"
          >
            <Input autoComplete="off" placeholder="请输入询单编号" />
          </Form.Item>
          <Form.Item label="来源" name="dataSource">
            <Select placeholder="请选择" style={{ width: '120px' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
              <Select.Option value='APP'>APP</Select.Option>
              <Select.Option value='ERUI'>ERUI</Select.Option>
              <Select.Option value='VIDEO'>VIDEO</Select.Option>
              <Select.Option value='专家'>专家</Select.Option>
              <Select.Option value='企业精洗'>企业精洗</Select.Option>
              <Select.Option value='小程序'>小程序</Select.Option>
              <Select.Option value='采购助手'>采购助手</Select.Option>
              <Select.Option value='国际站'>国际站</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item name="country" label="国家">
            <Select
              placeholder="请选择国家"
              showSearch
              style={{ width: '200px' }}
              getPopupContainer={triggerNode => triggerNode.parentNode}
              filterOption={(input, option) =>
                option.children.toLowerCase().includes(input.toLowerCase())
              }
            >
              {countryList && countryList.length ? (
                countryList.map((item) => (
                  <Select.Option value={item.code} key={item.code}>
                    {item.name}
                  </Select.Option>
                ))
              ) : null}
            </Select>
          </Form.Item>
          <Form.Item
            name="inquiryCompany"
            label="采购商"
          >
            <Input autoComplete="off" placeholder="请输入采购商" />
          </Form.Item>
          <Form.Item
            name="contactMobile"
            label="手机号"
          >
            <Input autoComplete="off" placeholder="请输入手机号" />
          </Form.Item>
          <Form.Item label="询单状态" name="inquiryStatus">
            <Select placeholder="请选择" style={{ width: '120px' }}>
              {userSelect.map((item: any) => {
                return (
                  <Select.Option value={item.constantCode} key={item.constantCode}>{item.constantName}</Select.Option>
                )
              })}
            </Select>
          </Form.Item>
          {/* <Form.Item label="支付状态" name="dataSource">
            <Select placeholder="请选择">
              <Select.Option value='8000'>待付保证金</Select.Option>
              <Select.Option value='8010'>待付服务费</Select.Option>
              <Select.Option value='8020'>已付服务费</Select.Option>
            </Select>
          </Form.Item> */}
          <Form.Item
            name="createdBy"
            label="创建人"
          >
            <Input autoComplete="off" placeholder="请输入创建人" />
          </Form.Item>
          <Form.Item
            name="productName"
            label="商品名称"
          >
            <Input autoComplete="off" placeholder="请输入商品名称" />
          </Form.Item>
          <Form.Item
            name="purchaseIntention"
            label="采购意向"
          >
            <Select placeholder="请选择采购意向">
              <Select.Option value='Buy now'>Buy now</Select.Option>
              <Select.Option value='Accept offer'>Accept offer</Select.Option>
              <Select.Option value='Confirm use'>Confirm use</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="申请时间" name="rangePicker">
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
        <Table
          scroll={{ x: '100%' }}
          bordered
          columns={columns}
          dataSource={teamManagementList}
          rowKey={'id'}
          className="mt-10"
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
