import { Button } from 'antd';
import { IReportQuery, PageParams, IAccountItem, ITeammembersItem } from 'model';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store';
import { setBreadcrumbState } from 'store/slice/title';
import TeamManagementQueryFrom from './query'
import { TeamManagement } from './style';
import TeamManagementTable from './table'
import AddTean from './dialog/addTean';
import DetailsTean from './dialog/detailsTean';
const ReportForm: React.FC = () => {
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({ statCycle: '1' })
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [statDate, setStatDate] = useState('');
  const [visible, setVisible] = useState(false);
  const [visibleDetails, setVisibleDetails] = useState(false);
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
  // const add = () => {
  //   navigator('/addReportForm');
  //   dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '报表管理 / 新建报表' }))
  // }
  const getStatDateFun: any = (statDate: React.SetStateAction<string>) => {
    setStatDate(statDate)
  }
  const add = () => {
    setVisible(true)
    setTeamId('')
    setAccountItem({} as ITeammembersItem)
  }
  const onDetails = (data: any) => {
    setVisibleDetails(true)
    setAccountItem(data as ITeammembersItem)
  }
  const onUpdated = (data: any) => {
    // console.log(data)
    setVisible(true)
    setTeamId(data.teamId)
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
    getAccountList();
    setQueryParams({ ...queryParams, ...pageParams });
  }
  const onCancelEdit = (data: any) => {
    setVisible(true)
    setVisibleDetails(false)
    setAccountItem(data as ITeammembersItem)
  }
  const onCancelCreate = (e) => {
    setVisible(false);
  }
  useEffect(() => {
    // console.log(999, buttonList);
  }, [])
  return (
    <TeamManagement>
      <div className="TeamManagementOverview">
        {/* <div>
          <h4 className='RealTimeH4'>收入分析</h4>
          <p className='RealTimeP'>不同统计时段的收入数据分析、明细查看导出</p>
        </div> */}
        {/* {buttonList.includes('/addTeam') ? (<div className="header-btn">
          <Button type="primary" onClick={add}>新增</Button>
        </div>) : ''} */}
        {/* {companyId = { companyId } userId={userId}} */}
        <DetailsTean visibleDetails={visibleDetails} detailsData={accountItem} onCreate={handleOnCreate} onCancel={() => setVisibleDetails(false)} onCancelEdit={onCancelEdit} companyId={''} teamId={teamId}></DetailsTean>
        <AddTean visible={visible} detailsData={accountItem} onCreate={handleOnCreate} onCancel={onCancelCreate} companyId={''} teamId={teamId}></AddTean>
        {/* <TeamManagementQueryFrom onSubmit={handleFiltersSubmit} statDate={statDate}></TeamManagementQueryFrom> */}
        {/*  onPageChange={onPageChange} pageParams={pageParams}*/}
        <TeamManagementTable queryParams={queryParams} onDetails={onDetails} onUpdated={onUpdated}></TeamManagementTable>
      </div>
    </TeamManagement>
  )
}

export default ReportForm
