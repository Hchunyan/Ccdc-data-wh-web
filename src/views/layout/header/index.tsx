import React, { useEffect, useState } from 'react'
import { Dropdown, Menu, Button, Modal, Form, SmileOutlined, Input, Space, message } from 'antd'
import { HeaderStyle } from './style'
import { IMenuArray, IMenuItem } from 'model'
import { useNavigate } from 'react-router-dom'
import { setBreadcrumbState } from 'store/slice/title'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from 'store'
import { setUserInfoState, UserInfoState } from 'store/slice/userInfo'
import { apiLoginOut, apiUpdatePassword } from 'api'
import { setMenuListState } from 'store/slice/menuList'
import { setCompanyIdState } from 'store/slice/companyId'
import { DownOutlined } from '@ant-design/icons';
import { setButtonListState } from 'store/slice/buttonList'
import bgimg from '../../../assets/icon/round.png';
import type { MenuProps } from 'antd';
import { teamNameHide, phoneHide, nameHide, emailHide } from 'utils/index';
interface Props {
  clickMenu?: (item: IMenuItem) => void
}
interface Option {
  id: string;
  name: string;
  serviceId: string;
}

const HeadertPage = (props: Props) => {
  const navigate = useNavigate()
  const menuArray: IMenuArray = useSelector((state: RootState) => {
    return state.menuListSlice.menuList
  });
  const UserInfo: UserInfoState = useSelector((state: RootState) => {
    return state.userInfoSlice
  });
  const dispatch = useDispatch();
  let navigator = useNavigate();
  const [form] = Form.useForm();
  const [key, setKey] = useState<string>('');
  const sessionkey = sessionStorage.getItem('key');
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [languageValue, setLanguageValue] = useState<string>(localStorage.getItem('to') || 'en'); // 记录
  const showModal = () => {
    setIsModalOpen(true);
  };
  const onFinish = (values: any) => {
    console.log('Success:', values);
    setLoading(true)
    // form.validateFields().then(values => {
    apiUpdatePassword({
      ...values
    })
      .then(res => {
        setLoading(false);
        setIsModalOpen(false);
        form.resetFields();
        message.success('修改密码成功');
        loginOut();
        // console.log('res', echartsTree);

      })
      .catch(err => {
        setLoading(false)
        console.log(err)
      })
    // })
    //   .catch(info => {
    //     setLoading(false)
    //     console.log('Validate Failed:', info)
    //   })
  };


  const handleChange = (val: string) => {
    localStorage.setItem('to', val);
    setLanguageValue(val);
    (window as any).translate.changeLanguage(val);
  };
  const options = [
    {
      "id": "chinese_simplified",
      "name": "简体中文",
      "serviceId": "zh-CN"
    },
    {
      "id": "english",
      "name": "English",
      "serviceId": "en"
    },
    {
      "id": "russian",
      "name": "Русский язык",
      "serviceId": "ru"
    },
    {
      "id": "japanese",
      "name": "日本語にほんご",
      "serviceId": "ja"
    },
    {
      "id": "korean",
      "name": "한국어",
      "serviceId": "ko"
    },
    {
      "id": "spanish",
      "name": "Español",
      "serviceId": "es"
    },
    {
      "id": "french",
      "name": "Français",
      "serviceId": "fr"
    },
    {
      "id": "arabic",
      "name": "اللغة العربية",
      "serviceId": "ar"
    },
  ];

  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };
  const handleOk = () => {
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  const onReset = () => {
    console.log(form, 'dsfwer')
    form.resetFields();
    form.setFieldsValue({
      againPassword: "",
      newPassword: "",
      oldPassword: ""
    })
    setLoading(false);
    setIsModalOpen(false);
  };
  useEffect(() => {
    setLanguageValue(localStorage.getItem('to') ? localStorage.getItem('to') : 'chinese_simplified')
    if (!menuArray.length) {
      navigate('/login');
      return;
    }
    if (sessionkey) {
      setKey(sessionkey)
      for (const iterator of menuArray) {
        if (iterator.id === sessionkey) {
          props.clickMenu(iterator)
        }
      }
    } else {
      setKey(menuArray[0].id)
      props.clickMenu(menuArray[0])
    }
  }, [])

  const loginOut = () => {
    try {
      apiLoginOut({}).then(res => {
        navigate('/login');
        sessionStorage.clear();
        localStorage.clear();
        // dispatch(setMenuListState({ menuList: [] }));
        // dispatch(setUserInfoState({realName: ''}));
        // dispatch(setBreadcrumbState({}))
        // dispatch(setCompanyIdState({companyId: ''}));
        // dispatch(setButtonListState({ buttonList: [] }));
      })
    } catch (error) {
    }
  }
  const menuItemStyle = (selected) => ({
    backgroundColor: selected ? '#f5f7fa' : 'transparent',
    color: selected ? '#409EFF' : 'inherit',
    fontWeight: selected ? '700' : 'normal',
  });
  const menu = (
    <Menu className='ignore'>
      {options.map(option => (
        <Menu.Item
          key={option.id}
          style={menuItemStyle(languageValue === option.id)}
          onClick={() => handleChange(option.id)} // 绑定 handleChange
        >
          {option.name}
        </Menu.Item>
      ))}
    </Menu>
  );
  const items: MenuProps['items'] = [
    {
      label: (
        <span onClick={showModal}>
          修改密码
        </span>
      ),
      key: '0',
    },
    {
      label: (
        <span onClick={loginOut}>
          退出登录
        </span>
      ),
      key: '1',
    }
  ];
  const clickNav = (item: IMenuItem) => {
    console.log('clickNav', item)
    if (sessionkey === item.id) {
      return;
    }
    let txt: string = '';
    txt = item.menuVOS[0].name + ' / ' + item.menuVOS[0].menuVOS[0].name
    dispatch(setBreadcrumbState({ title: item.name, menuName: txt }))
    sessionStorage.setItem('key', item.id);
    sessionStorage.setItem('selectedKeys', item.menuVOS[0].menuVOS[0].id);
    sessionStorage.setItem('openKeys', item.menuVOS[0].id);
    navigator(item.menuVOS[0].menuVOS[0].url)
    props.clickMenu(item)
  }
  return (
    <HeaderStyle>
      <div className="headerMain">
        <Modal title="修改密码"
          open={isModalOpen}
          footer={false}
          onOk={handleOk}
          onCancel={handleCancel}>
          <Form
            form={form}
            name="basic"
            labelCol={{ span: 8 }}
            wrapperCol={{ span: 16 }}
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            autoComplete="off"
          >
            <Form.Item
              label="旧密码"
              name="oldPassword"
              rules={[{ required: true, message: '请输入旧密码' }]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item
              label="新密码"
              name="newPassword"
              rules={[{ required: true, message: '请输入新密码' },
              {
                pattern: /^(?![a-zA-Z]+$)(?![A-Z0-9]+$)(?![A-Z\W_]+$)(?![a-z0-9]+$)(?![a-z\W_]+$)(?![0-9\W_]+$)[a-zA-Z0-9\W_]{8,16}$/,
                message: '密码长度8位以上，同时包含数字、大/小写字母和特殊字符等'
              }
              ]}
            >
              <Input.Password />
            </Form.Item>
            <Form.Item
              label="确认密码"
              name="againPassword"
              rules={[
                { required: true, message: '请再次输入新密码' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPassword') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('两次输入密码不一致!'));
                  },
                }),
              ]}
            >
              <Input.Password />
            </Form.Item>
            {/* 
            <Form.Item name="remember" valuePropName="checked" wrapperCol={{ offset: 8, span: 16 }}>
              <Checkbox>Remember me</Checkbox>
            </Form.Item> */}

            <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
              <Button type="primary" loading={loading} htmlType="submit">
                确定修改
              </Button>
              <Button htmlType="button" style={{ marginLeft: '10px' }} onClick={onReset}>
                取消修改
              </Button>
            </Form.Item>
          </Form>
        </Modal>
        <Dropdown menu={{ items }} className='headerCenterRight' placement="bottomRight" arrow>
          <div className="dropdownMain">
            <span className="userName">{nameHide(UserInfo.realName)}</span>
            <DownOutlined />
          </div>
        </Dropdown>
      </div>
    </HeaderStyle>
  )
}

export default HeadertPage;
