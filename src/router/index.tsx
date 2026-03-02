import { useRoutes } from 'react-router-dom';
import { PartialRouteObject } from 'react-router';
import React, { lazy } from 'react';
import LoginPage from '../views/login';
import LayoutPage from '../views/layout'
const Dashboard = lazy(() => import('../views/dashboard')) // 登录后的首页落地页
const Role = lazy(() => import('../views/role')) // 角色管理
const Account = lazy(() => import('../views/account')) // 账号管理
const Inquiry = lazy(() => import('../views/inquiryManagement')) // 询单管理
const AddInquiry = lazy(() => import('../views/inquiryManagement/addInquiry')) // 添加询单
const Stream = lazy(() => import('../views/industrialChain/stream')) // 产品上下游
const AddProduct = lazy(() => import('../views/industrialChain/stream/addProduct'))
const Industry = lazy(() => import('../views/industrialChain/industry')) // 产业链图谱// 添加产品
const DetailsProduct = lazy(() => import('../views/industrialChain/stream/detailsProduct'))// 详情页
const IndustryChainGraph = lazy(() => import('../views/industrialChain/industryChainGraph/index'))// 产业链图谱
const MarketEnterIcIndex = lazy(() => import('../views/marketEnterIc/index'))
const MarketCustomerClueIndex = lazy(() => import('../views/marketCustomerClue/index'))
const PsNumberPoolIndex = lazy(() => import('../views/psNumberPool/index'))
const DataDashboard = lazy(() => import('../views/dataDashboard'))
const DataOverview = lazy(() => import('../views/dataOverview'))
const DataScreen = lazy(() => import('../views/dataScreen'))
const routerList: PartialRouteObject[] = [
  {
    path: '',
    element: <LayoutPage />,
    children: [
      {
        path: '/',
        element: <Dashboard />
      },
      {
        path: '/role',
        element: <Role />
      },
      {
        path: '/account',
        element: <Account />
      },
      {
        path: '/inquiry',
        element: <Inquiry />
      },
      {
        path: '/addInquiry',
        element: <AddInquiry />
      },
      {
        path: '/compound',
        element: <Stream />
      },
      {
        path: '/addProduct',
        element: <AddProduct />
      },
      {
        path: '/detailsProduct',
        element: <DetailsProduct />
      },
      {
        path: '/industryClassify',
        element: <Industry />
      },
      {
        path: '/industryChainGraph',
        element: <IndustryChainGraph />
      },
      {
        path: '/marketEnterIc',
        element: <MarketEnterIcIndex />
      },
      {
        path: '/marketCustomerClue',
        element: <MarketCustomerClueIndex />
      },
      {
        path: '/psNumberPool',
        element: <PsNumberPoolIndex />
      },
      {
        path: '/dataDashboard',
        element: <DataDashboard />
      },
      {
        path: '/dataOverview',
        element: <DataOverview />
      },
      {
        path: '/dataScreen',
        element: <DataScreen />
      },

    ]
  },
  {
    path: '/login',
    element: <LoginPage />
  }
]

const RouterData = () => useRoutes(routerList);

export default RouterData;
