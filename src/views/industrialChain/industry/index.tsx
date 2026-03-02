import { Button } from 'antd';
import { IReportQuery, ITeammembersItem, PageParams, IAccountItem, } from 'model';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store';
import { setBreadcrumbState } from 'store/slice/title';
import { SelectOneLevelChainStyle } from './style';
import SelectOneLevelChainTable from './table'
import BatchImport from './dialog/batchImport';
import AddChainCode from './dialog/addChainCode';
import DetailsMember from './dialog/detailsMember';
const MemberManagement: React.FC = () => {
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({ statCycle: '1' })
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [visibleImport, setVisibleImport] = useState(false);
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
    setTeamId(data.id)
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
  const onCancelEdit = (data: any) => {
    setVisible(true);
    setVisibleDetails(false);
    setAccountItem(data as ITeammembersItem);
  }
  const onCancelNew = () => {
    setVisible(false);
    setVisibleImport(false)
    setQueryParams({ ...queryParams, ...pageParams });
  }

  const handleOnCreate = () => {
    setVisible(false)
    setVisibleDetails(false)
    getAccountList();
    setQueryParams({ ...queryParams, ...pageParams });
  }
  const BatchImportFun = () => {
    setVisibleImport(true)
    setTeamId('')
    setAccountItem({} as ITeammembersItem)
  }
  useEffect(() => {
    // console.log(999, buttonList);
  }, [])
  return (
    <SelectOneLevelChainStyle>
      <div className="TeamManagementOverview">
        {/* <div>
          <h4 className='RealTimeH4'>收入分析</h4>
          <p className='RealTimeP'>不同统计时段的收入数据分析、明细查看导出</p>
        </div> */}
        <DetailsMember visibleDetails={visibleDetails} detailsData={accountItem} onCreate={handleOnCreate} onCancelEdit={onCancelEdit} onCancel={() => setVisibleDetails(false)} companyId={''} teamId={teamId}></DetailsMember>
        <AddChainCode visible={visible} onCancel={onCancelNew} companyId={''} teamId={teamId}></AddChainCode>
        <BatchImport visible={visibleImport} detailsData={accountItem} onCreate={handleOnCreate} onCancel={onCancelNew} companyId={''} teamId={teamId}></BatchImport>
        <SelectOneLevelChainTable queryParams={queryParams} onDetails={onDetails} onUpdated={onUpdated}></SelectOneLevelChainTable>
      </div>
    </SelectOneLevelChainStyle>
  )
}

export default MemberManagement
