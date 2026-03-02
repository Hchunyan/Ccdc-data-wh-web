import React, { useState, useEffect, useRef } from 'react'
import { Modal, Form, Input, Radio, Select, FormInstance, Tree } from 'antd'
import { message } from 'antd'
import { apiAddRole, apiEditRole, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { IRoleItem, IAddEditRoleRequest, ITreeItem } from 'model';
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
interface FormProps {
  visible?: boolean
  detailsData?: IRoleItem
  onCreate: () => void
  onCancel?: () => void
  companyId: string
}

const AddRole: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, detailsData, companyId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [treeData, setTreeData] = useState<Array<ITreeItem>>([])
  const [form] = Form.useForm()
  const [isAll, setIsAll] = useState<boolean>(false)
  const [defaultCheckedKeys, setDefaultCheckedKeys] = useState<Array<string>>([])
  const [checkedKeys, setCheckedKeys] = useState<Array<string>>([])
  const [loadings, setLoadings] = useState<boolean>(false)
  const FormRef = useRef<FormInstance>()
  useEffect(() => {
    if (visible) {
      if (detailsData.id) {
        setIsAdd(false)
        setTreeData(detailsData.menuList)
        getKeys(detailsData.menuList)
        form.setFieldsValue({
          roleName: detailsData.roleName,
          status: detailsData.status
        })
        // console.log(detailsData);
      } else {
        //form初始化
        form.resetFields()
        setIsAdd(true)
      }
    } else {
      form.resetFields()
    }
    // form.resetFields()
    // FormRef && FormRef.current && FormRef.current.resetFields()
    return () => {
      // console.log('组件销毁')
    }
  }, [form, detailsData, visible])
  const defaultkeys = []
  /** 设置默认keys */
  const getKeys = (menuList: Array<ITreeItem>) => {
    for (const iterator of menuList) {
      // if(iterator.select){
      //   defaultkeys.push(iterator.key);
      // }
      // if(iterator.children.length){
      //   getKeys(iterator.children)
      // }
      if (iterator.children && iterator.children.length > 0) {
        getKeys(iterator.children)
      } else {
        if (iterator.select) {
          defaultkeys.push(iterator.key);
        }
      }
    }
    // console.log(999, defaultkeys);
    setDefaultCheckedKeys(defaultkeys);
  }
  const onSubmit = (values: IAddEditRoleRequest) => {
    values.companyId = companyId
    // console.log(777, values);
    if (detailsData.id) {
      values.id = detailsData.id
      values.menucodeList = checkedKeys;
      try {
        apiEditRole(values).then(res => {
          onCreate()
          setIsAdd(false)
          setLoadings(false)
          message.success('编辑成功！')
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    } else {
      try {
        apiAddRole(values).then(res => {
          onCreate()
          setIsAdd(false)
          setLoadings(false)
          message.success('新增成功！')
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    }
  }
  const onSelect = (selectedKeys: Array<string>, info: any) => {
    console.log('selected', selectedKeys, info);
  };
  // const openAll = () => {
  //   setIsAll(true)
  // }
  // const selectAll = () => {
  //   let defaultKeys: Array<string> = []
  //   for (const iterator of detailsData.menuList) {
  //     defaultKeys.push(iterator.key);
  //   }
  //   setDefaultCheckedKeys(defaultKeys);
  // }
  const onCheck = (checkedKeysValue: Array<string>, e) => {
    // console.log('onCheck', checkedKeysValue);
    // console.log(treeData);
    // console.log('onCheck', checkedKeysValue);
    // console.log('e.halfCheckedKeys :>> ', e);
    const checkedKeysResult = [...checkedKeysValue, ...e.halfCheckedKeys]
    setCheckedKeys(checkedKeysResult);
  }

  let title = isAdd ? '新增' : '编辑'

  return (
    <Modal
      destroyOnClose
      open={visible}
      title={title}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
      getContainer={false}
      confirmLoading={loadings}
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
      <Form
        autoComplete="off"
        form={form}
        {...layout}
        name="addRole"
        ref={FormRef}
      >
        <Form.Item
          name="roleName"
          label="角色名称"
          rules={[{ required: true, message: '请填写角色名称' }]}
        >
          <Input />
        </Form.Item>
        {!isAdd ? (
          <Form.Item
            label="权限"
            rules={[{ required: true, message: '请选择权限' }]}>
            {/* <div className="selectBox" style={{ 'display': 'flex', 'alignItems': 'center', 'height':'30px','marginBottom': '10px'}}>
              <p style={{ 'marginBottom': '0'}}><Checkbox onChange={selectAll}>选中全部</Checkbox></p>
              <p style={{ 'marginBottom': '0'}}><Checkbox onChange={openAll}>展开全部</Checkbox></p>
            </div> */}
            <div>{isAll}</div>
            {treeData && treeData.length ? (<Tree
              checkable
              onSelect={onSelect}
              onCheck={onCheck}
              style={{ 'height': '250px', 'overflowY': 'auto' }}
              // checkedKeys	= {defaultCheckedKeys}
              // expandedKeys = {defaultCheckedKeys}
              // defaultExpandedKeys={defaultCheckedKeys}
              defaultCheckedKeys={defaultCheckedKeys}
              treeData={treeData}
              defaultExpandAll
            />) : ''}
          </Form.Item>
        ) : ''}
        <Form.Item name="status" label="是否启用" rules={[{ required: true, message: '请选择状态' }]}>
          <Radio.Group>
            <Radio value={'正常'}>启用</Radio>
            <Radio value={'禁用'}>禁用</Radio>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddRole
