import { Button } from 'antd';
import { IReportQuery, ITeammembersItem, PageParams, IAccountItem, } from 'model';
import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'store';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { setBreadcrumbState } from 'store/slice/title';
import { IndustryChainGraphBoxStyle } from './style';
import PageChainGraph from './center';
const IndustryChainGraph: React.FC = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({ statCycle: '1' })
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 })
  const [statDate, setStatDate] = useState('');
  const [visible, setVisible] = useState(false);
  const [checkvisible, setCheckvisible] = useState(false);
  const [visibleDetails, setVisibleDetails] = useState(false);
  const [teamId, setTeamId] = useState('');
  const [accountItem, setAccountItem] = useState<ITeammembersItem>({} as ITeammembersItem)
  let pageParamsRef = useRef('');
  const collectRef = useState<any>(null)
  let navigator = useNavigate();
  let classifyName = searchParams && searchParams.get('classifyName') ? searchParams.get('classifyName').toString() : '';
  // const [queryChaincode, setQueryChaincode] = useState(code);
  const [planetRotation, setPlanetRotation] = useState<any>(true);
  const [searchData, setSearchData] = useState<any>();

  let colors = ["#9C27B0", "#FF4081"];
  const DetailsMember = () => {
    navigator(`/industryClassify`);
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: ' 产业链 / 产业链图谱' }))
  }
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
  //   dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '报表管理 > 新建报表' }))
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
    setCheckvisible(true)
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
  const handleOnCreate = () => {
    setVisible(false)
    setVisibleDetails(false)
    getAccountList();
    setQueryParams({ ...queryParams, ...pageParams });
  }
  useEffect(() => {
    localStorage.setItem('currentUrl', JSON.stringify(window.location))
    // console.log(999, buttonList);
  }, [])
  return (
    <IndustryChainGraphBoxStyle>
      <div className="IndustryChainOverview">
        <div className='industrFlex'>
          <h2 className='RealTimeH4'>{classifyName}</h2>
          <Button type="primary" onClick={() => DetailsMember()}>返回</Button>
        </div>
        <PageChainGraph></PageChainGraph>

      </div>
    </IndustryChainGraphBoxStyle>
  )
}

export default IndustryChainGraph
