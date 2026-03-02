import { Button } from 'antd';
import { IReportQuery, PageParams, IAccountItem, ITeammembersItem } from 'model';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store';
import { setBreadcrumbState } from 'store/slice/title';
import { OrderManagementStyle } from './style';
import OrderManagementTable from './table'
// import AddProduct from './dialog/addProduct';
import BatchImport from './dialog/batchImport';
import DetailsOrder from './dialog/detailsOrder';
import UpdateOrder from './dialog/updateOrder';
const OrderManagement: React.FC = () => {
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({ statCycle: '1' })
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [statDate, setStatDate] = useState('');
  const [visible, setVisible] = useState(false);
  const [visibleDetails, setVisibleDetails] = useState(false);
  const [visibleUpdate, setVisibleUpdate] = useState(false);
  const [teamId, setTeamId] = useState('');
  const [accountItem, setAccountItem] = useState<ITeammembersItem>({} as ITeammembersItem)
  let pageParamsRef = useRef('');
  const collectRef = useState<any>(null)
  let navigator = useNavigate()
  const handleFiltersSubmit = (value: IReportQuery) => {
    setQueryParams(value);
    console.log('点击刷新')
  }
  // const onPageChange = (page: any) => {
  //   setPageParams(page);
  //   setQueryParams({ ...queryParams, ...page })
  //   // handleFiltersSubmit({ ...queryParams, ...page })
  // }
  const addFun = () => {
    navigator('/addProduct');
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '产业链 / 22产品上下游 / 新增' }))
  }
  const getStatDateFun: any = (statDate: React.SetStateAction<string>) => {
    setStatDate(statDate)
  }
  const BatchImportFun = () => {
    setVisible(true)
    setTeamId('')
    setAccountItem({} as ITeammembersItem)
  }
  const onDetails = (data: any) => {
    setVisibleDetails(true)
    // setVisibleUpdate(false)
    setAccountItem(data as ITeammembersItem)
  }
  const onUpdated = (data: any) => {
    // console.log(data)
    // setVisible(true)
    setVisibleUpdate(true)
    setTeamId(data.teamId)
    setAccountItem(data as ITeammembersItem)
  }
  const onUpdateOrder = (data) => {
    // setVisibleUpdate(false)
    setAccountItem(data as ITeammembersItem)
  }
  const getAccountList = () => {
    // const params = {} as IAccountListQuery
    try {
      // apiAccountList({ ...params, ...pageParams }).then(res => {
      //   let { pageData, ...pagination_ } = res
      //   setAccountList(pageData)
      //   setPagination(pagination_)
      // })
    } catch (error) {
    }
  }
  const handleOnCreate = () => {
    setVisible(false)
    setVisibleUpdate(false);
    getAccountList();
    setQueryParams({ ...queryParams, ...pageParams });
  }
  const onCancelEdit = (data: any) => {
    setVisibleUpdate(true)
    setVisibleDetails(false)
    setAccountItem(data as ITeammembersItem)
  }
  const [minder, setMinder] = useState(null)
  const htmlContent = "../../.././../public/echarts.html";
  useEffect(() => {
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '产业数据 / 百科' }))
    // console.log(999, buttonList);
  }, [minder])
  return (
    <OrderManagementStyle>
      <div className="TeamManagementOverview">
        {/* {companyId = { companyId } userId={userId}} */}
        <UpdateOrder visible={visibleUpdate} detailsData={accountItem} onCreate={handleOnCreate} onCancel={() => setVisibleUpdate(false)} companyId={''} teamId={teamId}></UpdateOrder>
        <DetailsOrder visibleDetails={visibleDetails} detailsData={accountItem} onCreate={handleOnCreate} onCancel={() => setVisibleDetails(false)} onCancelEdit={onCancelEdit} companyId={''} teamId={teamId}></DetailsOrder>
        <BatchImport visible={visible} detailsData={accountItem} onCreate={handleOnCreate} onCancel={() => setVisible(false)} companyId={''} teamId={teamId}></BatchImport>
        <OrderManagementTable queryParams={queryParams} onDetails={onDetails} onUpdated={onUpdated} onUpdateOrder={onUpdateOrder}></OrderManagementTable>
        {/* ../../.././../public/echarts.html */}
        {/* <iframe src="http://localhost:8080/industryChain" width="100%" height="600px" /> */}
      </div>
    </OrderManagementStyle>
  )
}

export default OrderManagement
