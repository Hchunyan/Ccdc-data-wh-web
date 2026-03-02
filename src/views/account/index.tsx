import { Table, Button, message, Modal, Space, Tooltip } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { apiAccountList, apiDeleteAccount } from 'api';
import { IAccountItem, Pagination, PageParams, IAccountListQuery } from 'model';
import React, { useEffect, useState } from 'react';
import { AccountStyle } from './style';
import AddAccount from './dialog/addAccount';
import { useSelector } from 'react-redux';
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
import { RootState } from 'store';
import { IdList } from 'Xhhy-common/common';
const Account = () => {
  const companyId: string = useSelector((state: RootState) => {
    return state.companyIdSlice.companyId
  })
  const userId: string = useSelector((state: RootState) => {
    // console.log(state.userInfoSlice, 'state.userInfoSlice');
    return state.userInfoSlice.userId
  })
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const columns: ColumnsType<IAccountItem> = [
    { title: '账户ID', align: 'center', dataIndex: 'id' },
    {
      title: '用户名称', align: 'center', dataIndex: 'realName',
      render: (text, record) => (
        <Space size="middle">
          {nameHide(text)}
        </Space>
      )
    },
    {
      title: '手机号码', align: 'center', dataIndex: 'mobile',
      render: (text, record) => (
        <Space size="middle">
          {phoneHide(text)}
        </Space>
      )
    },
    { title: '角色组', align: 'center', dataIndex: 'roleName' },
    { title: '状态', align: 'center', dataIndex: 'status' },
    { title: '上次登录', align: 'center', dataIndex: 'lastLoginDate' },
    { title: '登录次数', align: 'center', dataIndex: 'loginTimes' },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (text, record) => (
        <Space size="middle">
          {buttonList.includes('/updateUser') ? <Button type="link" onClick={() => edit(record)}>
            编辑
          </Button> : ''}
          {buttonList.includes('/deleteUser') ? <Button type="link" onClick={() => deleteAccount(record)}>
            删除
          </Button> : ''}
        </Space>
      )
    }
  ]
  const [visible, setVisible] = useState(false)
  const [pagination, setPagination] = useState<Pagination>({})
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [accountList, setAccountList] = useState([] as any)
  const [selectedRowKeys, setSelectedRowKeys] = useState([] as any)
  const [accountItem, setAccountItem] = useState<IAccountItem>({} as IAccountItem)

  const getAccountList = () => {
    const params = {} as IAccountListQuery
    try {
      apiAccountList({ ...params, ...pageParams }).then(res => {
        let { pageData, ...pagination_ } = res
        setAccountList(pageData)
        setPagination(pagination_)
      })
    } catch (error) {
    }
  }
  const handlePageChange = (page, pageSize) => {
    let pageParams = { pageNumber: page, pageSize: pageSize }
    setPageParams(pageParams)
  }
  const onSelectChange = (val: Array<string>) => {
    setSelectedRowKeys(val);
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  const add = () => {
    setVisible(true)
    setAccountItem({} as IAccountItem)
  }
  const deleteAccounts = () => {
    const ids: IdList = {
      idList: []
    };
    ids.idList = selectedRowKeys;
    deleteConfirm(ids);
  }
  const deleteConfirm = (ids: IdList) => {
    if (!ids.idList.length) { message.error('请选择一行数据！'); return }
    const { confirm } = Modal
    confirm({
      title: '确认要删除吗？',
      icon: <ExclamationCircleOutlined />,
      content: '',
      okText: '删除',
      cancelText: '取消',
      onOk() {
        if (!ids.idList.length) { message.error('请选择一行数据！'); return }
        try {
          apiDeleteAccount(ids).then(res => {
            message.success('删除成功！')
            getAccountList();
            setSelectedRowKeys([]);
          })
        } catch (error) {
        }
      }
    })
  }
  const deleteAccount = (record: IAccountItem) => {
    const ids: IdList = {
      idList: []
    };
    ids.idList.push(record.id)
    deleteConfirm(ids);
  }
  const edit = (record: IAccountItem) => {
    setVisible(true)
    setAccountItem(record)
  }
  const handleOnCreate = () => {
    setVisible(false)
    getAccountList();
  }
  useEffect(() => {
    getAccountList();
  }, [pageParams])
  return (
    <AccountStyle>
      <div className="account">
        <AddAccount visible={visible} detailsData={accountItem} companyId={companyId} userId={userId} onCreate={handleOnCreate} onCancel={() => setVisible(false)}></AddAccount>
        <div className="header-btn">
          {buttonList.includes('/addUser') ? <Button type="primary" onClick={add}>新增</Button> : ''}
          {buttonList.includes('/deleteUser') ? <Button type="primary" onClick={deleteAccounts}>删除</Button> : ''}
        </div>
        <Table
          bordered
          rowSelection={rowSelection}
          columns={columns}
          dataSource={accountList}
          rowKey={'id'}
          className="mt-10"
          pagination={{
            total: pagination.totalSize,
            showSizeChanger: true,
            showQuickJumper: true,
            defaultPageSize: 10,
            defaultCurrent: 1,
            showTotal: total => `共 ${total} 条`,
            onChange: (page, pageSize) => handlePageChange(page, pageSize)
          }}
        />
      </div>
    </AccountStyle>
  )
}

export default Account
