import React, { useState, useEffect, useRef } from 'react'
import { Modal, Form, Input, Table, Button, Select, InputNumber, Layout, Space, Col, Upload, Row } from 'antd'
import { message } from 'antd'
import { PlusOutlined } from '@ant-design/icons';
import { apiAddMember, apiUpdateMember, apiSelectExpertUserList, apiSelectMemberComboBox, apiSelectAreaComboxList } from 'api';
import { SelectMember, SelectIndustry } from 'Xhhy-common/common';
import { IQuotationReportItem, IAddEditTeammembersRequest, Pagination, PageParams } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import type { FormInstance } from 'antd/es/form';
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import type { DatePickerProps } from 'antd';
import { BASE_URLS } from 'config/const';
const { Search } = Input;
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
type CityName = keyof typeof cityData;

const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
interface FormProps {
  visibleQuery?: boolean
  detailsData?: IQuotationReportItem
  onCreate?: () => void
  onCancel?: () => void
  onTeamSelect?: (e) => void
  companyId: string,
  teamId: string,
}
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
const QueryMember: React.FC<FormProps> = (props: FormProps) => {
  const { visibleQuery, onTeamSelect, onCancel, onCreate, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm();
  const [formQuery] = Form.useForm();
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const formRef = React.useRef<FormInstance>(null);
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const [teamManagementList, setTeamManagementList] = useState([] as any);
  const [paramsQuery, setParamsQuery] = useState<any>({});
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [selectedRowData, setSelectedRowData] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const columns: ColumnsType<IQuotationReportItem> = [
    { title: '专家团队名称', align: 'center', dataIndex: 'companyName', },
    { title: '专家姓名', align: 'center', dataIndex: 'realName', },
    { title: '专家手机号', align: 'center', dataIndex: 'mobile' },
    { title: '邮箱', align: 'center', dataIndex: 'email' },
    { title: '职位', align: 'center', dataIndex: 'roleName' },
  ]

  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  const onSelect = (selectedRowKeys, selectedRows) => {
    console.log(selectedRowKeys, selectedRows)
  }
  const getSelectMemberList = () => {
    try {
      apiSelectExpertUserList({ ...paramsQuery, ...pageParams }).then(res => {
        setPagination({ totalSize: res.totalSize })
        setTeamManagementList(res.pageData);
      })
    } catch (error) {
    }
  }
  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys);
    setSelectedRowKeys(newSelectedRowKeys);
  };
  const onSelectType = (electedRowKeys, selectedRows) => {
    setSelectedRowData(electedRowKeys);
    console.log('selected ', electedRowKeys, selectedRows);
  };
  const rowSelection: any = {
    type: 'radio',
    selectedRowKeys,
    onChange: onSelectChange,
    onSelect: onSelectType
  };
  // 刷新
  const handleSubmit = () => {
    form.validateFields().then(params => {
      console.log('values', params);
      // if (params.rangePicker) {
      //   params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
      //   params.startTime = params.rangePicker[0];
      //   params.endTime = params.rangePicker[1];
      // }
      let pageParams = { pageNumber: 1, pageSize: 10 }
      setParamsQuery(params)
      setPageParams(pageParams)
      try {
      } catch (error) {
      }
    }).catch(info => {
      console.log('Validate Failed:', info)
    })

  };
  const onReset = () => {
    formRef.current?.resetFields();
    let pageParams = { pageNumber: 1, pageSize: 10 }
    setParamsQuery({})
    setPageParams(pageParams)
  };
  useEffect(() => {
    if (visibleQuery) {
      getSelectMemberList();
    }
  }, [visibleQuery, teamId, pageParams, paramsQuery])
  const onSubmit = (values: IAddEditTeammembersRequest) => {
    setLoadings(false);
    onTeamSelect(selectedRowData);
    onCancel()
  }
  const onSearch = (value, info) => {
    console.log(info, value);
  };
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Modal
      destroyOnClose
      open={visibleQuery}
      title='查询专家用户信息'
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
      width={800}
      onOk={() => {
        form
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
      <div>
        <div className="RealTimeListqueryFrom">
          <Form autoComplete="off" form={form} name="horizontal_login" ref={formRef} layout="inline">
            <Form.Item
              name="mobile"
              label="手机"
            >
              <Input autoComplete="off" placeholder="请输入手机" />
            </Form.Item>
            <Form.Item
              style={{ marginBottom: '10px' }}
              name="realName"
              label="姓名"
            >
              <Input autoComplete="off" placeholder="请输入姓名" />
            </Form.Item>
            <Form.Item label="" style={{ marginBottom: '10px' }} name="rangePicker">
              <div className="queryBtn">
                <Button type="primary" style={{ marginRight: '10px' }} onClick={handleSubmit}>查询</Button>
                <Button htmlType="button" onClick={onReset}>重置</Button>
              </div>
            </Form.Item>
          </Form>
        </div>
        <div className='RealTimeListqueryFromTable'>
          <Table
            bordered
            onRow={(record, index) => {
              return {
                onClick: (event) => {
                  console.log(event, 'event', record)
                  let setSelected = [`${record.teamUserId}`]
                  setSelectedRowKeys(setSelected);
                  setSelectedRowData(record);
                }, // 点击行
                // onDoubleClick: (event) => {console.log(event, 'event')},
                // onContextMenu: (event) => {console.log(event, 'event')},
                // onMouseEnter: (event) => {console.log(event, 'event')}, // 鼠标移入行
                // onMouseLeave: (event) => {console.log(event, 'event')},
              };
            }}
            rowSelection={rowSelection}
            onChange={onSelect}
            columns={columns}
            dataSource={teamManagementList}
            rowKey={'teamUserId'}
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

      </div>

    </Modal >
  )
}

export default QueryMember