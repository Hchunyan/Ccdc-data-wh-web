import React, { useState, useEffect } from 'react'
import { Modal, Form, Input, Radio, Select } from 'antd'
import { message } from 'antd'
import { apiAddAccount, apiEditAccount, apiSelectUser } from 'api';
import { UserSelectItem } from 'Xhhy-common/common';
import { IAccountItem, IAddEditAccountRequest } from 'model';
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
interface FormProps {
  visible?: boolean
  detailsData?: IAccountItem
  onCreate: () => void
  onCancel?: () => void
  companyId: string,
  userId: string,
}
const AddAccount: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, detailsData, companyId, userId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const [userSelect, setUserSelect] = useState([]);
  useEffect(() => {
    if (visible) {
      getUserSelect();
      if (detailsData.id) {
        setIsAdd(false)
        console.log(detailsData);
        form.setFieldsValue({
          mobile: detailsData.mobile,
          realName: detailsData.realName,
          status: detailsData.status,
          roleId: detailsData.roleId,
          userId: detailsData.userId
        })
      } else {
        //form初始化
        form.resetFields()
        setIsAdd(true)
      }
    }
  }, [visible])
  const onSubmit = (values: IAddEditAccountRequest) => {
    values.companyId = companyId
    // values.userId = userId
    // console.log(777, userId);
    if (detailsData.id) {
      values.id = detailsData.id
      try {
        apiEditAccount(values).then(res => {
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
        apiAddAccount(values).then(res => {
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
  /** 角色下拉框 */
  const getUserSelect = () => {
    try {
      apiSelectUser({}).then(res => {
        setUserSelect(res)
      })
    } catch (error) {
    }
  }

  let title = isAdd ? '新增' : '编辑'

  return (
    <Modal
      destroyOnClose
      open={visible}
      title={title}
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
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
        name="addAccount"
      >
        <Form.Item
          name="mobile"
          label="手机号"
          rules={[
            { required: true, message: '请填写手机号' },
            {
              pattern: /^1[3456789]\d{9}$/,
              message: '手机号码格式不正确'
            }
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="realName"
          label="用户名"
          rules={[{ required: true, message: '请填写名字' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="userId"
          label="真实姓名"
          rules={[{ required: true, message: '请填写真实姓名' }]}
        >
          <Input autoComplete="off" />
        </Form.Item>
        {isAdd ? <Form.Item name="userPassword" label="密码" rules={[{ required: true, message: '请填写密码' }]}>
          <Input.Password autocomplete="new-password" />
        </Form.Item> : ''}
        <Form.Item name="status" label="状态" rules={[{ required: true, message: '请选择状态' }]}>
          <Radio.Group>
            <Radio value={'正常'}>正常</Radio>
            <Radio value={'禁用'}>禁用</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="角色" name="roleId" rules={[{ required: true, message: '请选择角色' }]}>
          <Select placeholder="请选择角色" allowClear showArrow style={{ width: '100%' }} getPopupContainer={triggerNode => triggerNode.parentNode}>
            {userSelect.map((item: UserSelectItem) => {
              return (
                <Select.Option value={item.roleId} key={item.roleId}>{item.roleName}</Select.Option>
              )
            })}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddAccount
