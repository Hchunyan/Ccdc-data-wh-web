import { Form, Input, Button, message } from 'antd';
import React from 'react';
import { LoginStyle } from './style';
import { Store } from 'antd/lib/form/interface';
import { apiLogin, apiSendSmsInfo } from 'api';
import { useState, useEffect } from "react";
import { useDispatch } from 'react-redux';
import { setMenuListState } from 'store/slice/menuList';
import { useNavigate } from 'react-router-dom';
import { setBreadcrumbState } from 'store/slice/title';
import { setCompanyIdState } from 'store/slice/companyId';
import { setUserInfoState } from 'store/slice/userInfo';
import logo from 'assets/bg.png'
import { setButtonListState } from 'store/slice/buttonList';
import { log } from 'console';
const layout = {
  labelCol: { span: 6 },
  wrapperCol: { span: 15 },
};
const tailLayout = {
  wrapperCol: { offset: 6, span: 15 },
};
const LoginForm = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const onFinish = (values: Store) => {
    console.log('onFinish', values);
    setLoading(true)
    form.validateFields()
      .then(values => {
        apiLogin({
          ...values
        })
          .then(res => {
            setLoading(false)
            let menuData = res.menuList;
            console.log(res, '222');
            localStorage.setItem('menuList', JSON.stringify(menuData));
            dispatch(setMenuListState({ menuList: menuData }));
            dispatch(setUserInfoState({ ...res.userInfo }));
            dispatch(setButtonListState({ buttonList: res.buttonList }));
            localStorage.setItem('token', res.userInfo.token);
            dispatch(setBreadcrumbState({ title: '首页', menuName: '首页' }))
            navigate('/')


          })
          .catch(err => {
            setLoading(false);
            console.log(err)
          })
      })
      .catch(info => {
        setLoading(false);
        console.log('Validate Failed:', info)
      })
  }
  const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
  };
  const handleGetVerificationCode = () => {
    let params = form.getFieldsValue();
    // console.log('params:', params);
    if (params.userAccount) {
      var regExp = /^1[23456789]\d{9}$/;
      if (regExp.test(params.userAccount)) {
        try {
          apiSendSmsInfo({
            userAccount: params.userAccount
          }).then(res => {
            setCountdown(60); // 重新开始倒计时
          }).catch(err => {
            console.log(err)
          })
        } catch (error) {
          console.log(error)
        }
        // 符合手机号码格式要求
      } else {
        message.warning('您输入的手机号码格式不正确')
        // 不符合手机号码格式要求
      }

    } else {
      message.warning('请输入手机号再获取验证码')
    }

    // 在这里执行获取验证码的逻辑
  };
  const onFill = async () => {
    try {
      const values = await form.validateFields();
      console.log('Success:', values);
    } catch (errorInfo) {
      console.log('Failed:', errorInfo);
    }
  };
  const onkeydown = (e) => {
    if (e.keyCode === 13) {
      onFill();
    }
  }
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
    document.addEventListener('keydown', onkeydown);
    return () => {
      document.removeEventListener('keydown', onkeydown);
    };
  }, [countdown]);
  return (
    <LoginStyle>
      <div className="login">
        <div className="login-header"><img src="https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg" alt=''></img> <h1>芯化数库</h1> </div>
        <span className='title'>芯化和云数据中心，化工产业数据、营销数据、舆情数据运营管理中心</span>
        <Form
          autoComplete="off"
          {...layout}
          name="basic"
          form={form}
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}>
          <Form.Item
            label="手机号："
            name="userAccount"
            rules={[{ required: true, message: '请输入手机号' }, {
              pattern: /^1[23456789]\d{9}$/,
              message: '手机号码格式不正确'
            }]}>
            <Input />
          </Form.Item>

          <Form.Item
            label="密码："
            name="userPassword"
            rules={[{ required: true, message: '请输入密码' }]}>
            <Input.Password />
          </Form.Item>
          {/* <div className='userGetcode'>
            <Form.Item
              label="验证码"
              name="verificationCode"
              className='userPassword'
              rules={[{ required: true, message: '请输入验证码' }]}>
              <Input className='loginInput' placeholder='请输入验证码' />
            </Form.Item>
            <Button type="text" className='countdownButton' disabled={countdown > 0} onClick={handleGetVerificationCode}>
              {countdown > 0 ? `${countdown}秒后重新获取` : "获取验证码"}
            </Button>
          </div> */}
          <Form.Item {...tailLayout}>
            <Button type="primary" loading={loading} htmlType="submit">
              登录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </LoginStyle >
  )
}

export default LoginForm
