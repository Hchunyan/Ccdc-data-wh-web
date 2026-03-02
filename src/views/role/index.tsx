import { Table, Button, message, Modal, Space, Tooltip } from 'antd';
import { ColumnsType } from 'antd/lib/table';
import { apiRoleList, apiDeleteRole } from 'api';
import { IRoleItem, Pagination, PageParams, IRoleListRequest } from 'model';
import React, { useEffect, useState } from 'react';
import { RoleStyle } from './style'
import AddRole from './dialog/addRole';
import { useSelector } from 'react-redux'
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
import { RootState } from 'store';
import { IdList } from 'Xhhy-common/common';
const Role = () => {
  const companyId: string = useSelector((state: RootState) => {
    return state.companyIdSlice.companyId
  })
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const columns: ColumnsType<IRoleItem> = [
    { title: 'ID', align: 'center', dataIndex: 'id' },
    { title: '父级', align: 'center', dataIndex: 'roleName' },
    { title: '名称', align: 'center', dataIndex: 'roleName' },
    { title: '状态', align: 'center', dataIndex: 'status' },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      render: (text, record) => (
        <Space size="middle">
          {buttonList.includes('/updateRole') ? <Button type="link" onClick={() => edit(record)}>
            编辑
          </Button> : ''}
          {buttonList.includes('/deleteRole') ? <Button type="link" onClick={() => deleteRole(record)}>
            删除
          </Button> : ''}
        </Space>
      )
    }
  ]
  const [visible, setVisible] = useState(false)
  const [pagination, setPagination] = useState<Pagination>({})
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [roleList, setRoleList] = useState([] as any)
  const [selectedRowKeys, setSelectedRowKeys] = useState([] as any)
  const [roleItem, setRoleItem] = useState<IRoleItem>({} as IRoleItem)
  /** 角色列表 */
  const getRoleList = () => {
    const params: IRoleListRequest = {
      companyId: companyId
    }
    try {
      apiRoleList({ ...params, ...pageParams }).then(res => {
        let { pageData, ...pagination_ } = res
        setRoleList(pageData)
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
    setRoleItem({} as IRoleItem)
  }
  const deleteRoles = () => {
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
        try {
          apiDeleteRole(ids).then(res => {
            message.success('删除成功！')
            getRoleList();
            setSelectedRowKeys([]);
          })
        } catch (error) {
        }
      }
    })
  }
  const deleteRole = (record: IRoleItem) => {
    const ids: IdList = {
      idList: []
    };
    ids.idList.push(record.id)
    deleteConfirm(ids);
  }
  const edit = (record: IRoleItem) => {
    setVisible(true)
    setRoleItem(record)
  }
  const handleOnCreate = () => {
    setVisible(false)
    getRoleList();
  }
  useEffect(() => {
    getRoleList();
  }, [pageParams])
  return (
    <RoleStyle>
      <div className="role">
        <AddRole visible={visible} detailsData={roleItem} companyId={companyId} onCreate={handleOnCreate} onCancel={() => setVisible(false)}></AddRole>
        <div className="header-btn">
          {buttonList.includes('/addRole') ? <Button type="primary" onClick={add}>新增</Button> : ''}
          {buttonList.includes('/deleteRole') ? <Button type="primary" onClick={deleteRoles}>删除</Button> : ''}
        </div>
        <Table
          bordered
          rowSelection={rowSelection}
          columns={columns}
          dataSource={roleList}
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
    </RoleStyle>
  )
}

export default Role
