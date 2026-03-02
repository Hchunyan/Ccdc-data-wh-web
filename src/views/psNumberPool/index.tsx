import { IReportQuery, IQuotationReportItem, PageParams, IAccountItem, } from 'model';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store';
import { MemberManagementStyle } from './style';
import MemberManagementTable from './table'

const MemberManagement: React.FC = () => {
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({ statCycle: '1' })
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [accountItem, setAccountItem] = useState<IQuotationReportItem>({} as IQuotationReportItem)
  let pageParamsRef = useRef('');
  const collectRef = useState<any>(null)
  let navigator = useNavigate()
  const handleFiltersSubmit = (value: IReportQuery) => {
    setQueryParams(value);
    console.log('点击刷新')
  }
  const getStatDateFun: any = (statDate: React.SetStateAction<string>) => {
  }
  const add = (data: any) => {
    setAccountItem(data as IQuotationReportItem)
  }
  const onDetails = (data: any) => {
    setAccountItem(data as IQuotationReportItem)
  }
  const onUpdated = (data: any) => {
    // console.log(data)
    setAccountItem(data as IQuotationReportItem)
  }
  const getAccountList = () => {
  }
  const onCancelEdit = (data: any) => {
    setAccountItem(data as IQuotationReportItem);
  }
  const onCancelQuotation = (data: any) => {
    setAccountItem(data as IQuotationReportItem);
  }
  const handleOnCreate = () => {
    getAccountList();
    setQueryParams({ ...queryParams, ...pageParams });
  }
  useEffect(() => {
    // console.log(999, buttonList);
  }, [])
  return (
    <MemberManagementStyle>
      <div className="TeamManagementOverview">
        <MemberManagementTable queryParams={queryParams} onDetails={onDetails} onUpdated={onUpdated} onAdd={add}></MemberManagementTable>
      </div>
    </MemberManagementStyle>
  )
}

export default MemberManagement
