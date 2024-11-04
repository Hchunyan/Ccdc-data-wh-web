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
import logo from 'assets/logo.png'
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
            const { data } = res
            let menuData = data.menuList;
            console.log(res, '222');
            localStorage.setItem('menuList', JSON.stringify(menuData));
            dispatch(setMenuListState({ menuList: menuData }));
            dispatch(setUserInfoState({ ...data.userInfo }));
            dispatch(setButtonListState({ buttonList: data.buttonList }));
            localStorage.setItem('token', data.userInfo.token);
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
  // const echartsTree = [
  //   {
  //     componentName: "",
  //     icon: null,
  //     id: "003",
  //     name: "仪表板",
  //     url: "",
  //     menuVOS: [
  //       {
  //         id: "003001", 
  //         name: "数据概况", 
  //         componentName: "", 
  //         url: "", 
  //         icon: null, 
  //         menuVOS:[
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "003001001",
  //             menuVOS: [],
  //             name: "数据概览",
  //             url: "/dataOverview"
  //           },
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "003001002",
  //             menuVOS: [],
  //             name: "客户 / GMV / 交易额",
  //             url: "/info"
  //           },
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "003001003",
  //             menuVOS: [],
  //             name: "交易额",
  //             url: "/tradeMoney"
  //           }
  //         ]
  //       },
  //       {
  //         id: "004001", 
  //         name: "业务数据", 
  //         componentName: "", 
  //         url: "", 
  //         icon: null, 
  //         menuVOS:[
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "004001001",
  //             menuVOS: [],
  //             name: "用户行为实时跟踪",
  //             url: "/userRealTime"
  //           },
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "004001002",
  //             menuVOS: [],
  //             name: "商品热度",
  //             url: "/commodityHeat"
  //           },
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "004001003",
  //             menuVOS: [],
  //             name: "价格行情",
  //             url: "/priceQuotation"
  //           },
  //           {
  //             componentName: "",
  //             icon: null,
  //             id: "004001004",
  //             menuVOS: [],
  //             name: "订单分布",
  //             url: "/orderDistribution"
  //           }
  //         ]
  //       },
  //       {
  //         id: "005001", 
  //         name: "合作标杆及客户反馈", 
  //         componentName: "", 
  //         url: "/cooperationBenchmark", 
  //         icon: null,
  //         menuVOS: null,
  //       },
  //       {
  //         id: "006001", 
  //         name: "公司获奖情况", 
  //         componentName: "", 
  //         url: "/awardCertificate", 
  //         icon: null,
  //         menuVOS: null,
  //       }
  //     ]
  //   }
  // ]
  // const echartsTree = [
  //   {
  //     name: '报表',
  //     id: 'SubMenu',
  //     icon: null,
  //     menuVOS: [
  //       {
  //         type: 'group',
  //         id:'jingying',
  //         name: '经营概览',
  //         menuVOS: [
  //           {
  //             name: '实时概况',
  //             id: 'realTimeOverview',
  //             url: "/realTimeOverview"
  //           },
  //           {
  //             name: '客户分析',
  //             id: 'customerAnalysis',
  //             url: "/customerAnalysis"
  //           },
  //           {
  //             name: '收入分析',
  //             id: 'incomeAnalysis',
  //             url: "/incomeAnalysis"
  //           }
  //         ],
  //       }
  //     ],
  //   },
  //   {
  //     name: '账号权限',
  //     id: 'AccountPermissions',
  //     icon: null,
  //     menuVOS: [
  //       {
  //         type: 'group',
  //         id:'quanxian',
  //         name: '权限管理',
  //         menuVOS: [
  //           {
  //             name: '账号管理',
  //             id: 'accountManagement',
  //             url: "/account"
  //           },
  //           {
  //             name: '角色管理',
  //             id: 'roleManagement',
  //             url: "/role"
  //           }
  //         ],
  //       }
  //     ],
  //   },
  // ]
  return (
    <LoginStyle>
      <div className="login">
        <p><img src={logo} alt=''></img></p>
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
