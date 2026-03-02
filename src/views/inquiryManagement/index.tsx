import { Button } from 'antd';
import { IReportQuery, IQuotationReportItem, PageParams, IAccountItem, } from 'model';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store';
import { setBreadcrumbState } from 'store/slice/title';
import { MemberManagementStyle } from './style';
import MemberManagementTable from './table'
import AddMember from './dialog/addMember';
import DetailsMember from './dialog/detailsMember';
import CheckMember from './dialog/checkMember';

const MemberManagement: React.FC = () => {
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({ statCycle: '1' })
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [statDate, setStatDate] = useState('');
  const [visible, setVisible] = useState(false);
  const [checkvisible, setCheckvisible] = useState(false);
  const [visibleDetails, setVisibleDetails] = useState(false);
  const [teamId, setTeamId] = useState('');
  const [accountItem, setAccountItem] = useState<IQuotationReportItem>({} as IQuotationReportItem)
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
  const addInquiry = () => {
    const url = `/addInquiry?type=${1}`;
    navigator(url);
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '询单管理 / 添加询单' }))
  }

  const [minder, setMinder] = useState(null)
  useEffect(() => {
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '询单管理 / 询单管理' }))
  }, [minder])
  const getStatDateFun: any = (statDate: React.SetStateAction<string>) => {
    setStatDate(statDate)
  }
  const add = (data: any) => {
    setVisible(true)
    setTeamId(data.id)
    setAccountItem(data as IQuotationReportItem)
  }
  const onDetails = (data: any) => {
    setVisibleDetails(true)
    setAccountItem(data as IQuotationReportItem)
  }
  const onUpdated = (data: any) => {
    // console.log(data)
    setCheckvisible(true)
    setTeamId(data.id)
    setAccountItem(data as IQuotationReportItem)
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
  const onCancelEdit = (data: any) => {
    setVisible(true);
    setVisibleDetails(false);
    setAccountItem(data as IQuotationReportItem);
  }
  const handleOnCreate = () => {
    setVisible(false)
    setVisibleDetails(false)
    getAccountList();
    setQueryParams({ ...queryParams, ...pageParams });
  }
  useEffect(() => {
    // console.log(999, buttonList);
  }, [])
  return (
    <MemberManagementStyle>
      <div className="TeamManagementOverview">
        {buttonList.includes('/addMember') ? (<div className="header-btn">
          <Button type="primary" onClick={addInquiry}>添加询单</Button>
        </div>) : ''}
        <DetailsMember visibleDetails={visibleDetails} detailsData={accountItem} onCreate={handleOnCreate} onCancelEdit={onCancelEdit} onCancel={() => setVisibleDetails(false)} companyId={''} teamId={teamId}></DetailsMember>
        <CheckMember checkvisible={checkvisible} detailsData={accountItem} onCreate={handleOnCreate} onCancel={() => setCheckvisible(false)} companyId={''} teamId={teamId}></CheckMember>
        <AddMember visible={visible} detailsData={accountItem} onCreate={handleOnCreate} onCancel={() => setVisible(false)} companyId={''} teamId={teamId}></AddMember>
        <MemberManagementTable queryParams={queryParams} onAdd={add} onDetails={onDetails} onUpdated={onUpdated}></MemberManagementTable>
      </div>
    </MemberManagementStyle>
  )
}

export default MemberManagement
