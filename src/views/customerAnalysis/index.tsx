import { Button } from 'antd';
import { IReportQuery } from 'model';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store';
import { setBreadcrumbState } from 'store/slice/title';
import QueryFrom from './query'
import { CustomerAnalysis } from './style';
import ReportTable from './table'
const ReportForm: React.FC = () => {
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  // const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [queryParams, setQueryParams] = useState<IReportQuery>({})
  let navigator = useNavigate()
  const handleFiltersSubmit = (value: IReportQuery) => {
    console.log(value,'value')
    setQueryParams(value)
  }
  const add = () => {
    navigator('/addReportForm');
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: '报表管理 / 新建报表'}))
  }
  useEffect(() => {
    // console.log(999, buttonList);
  }, [])
  return (
    <CustomerAnalysis>
      <div className="RealTimeOverview">
        <div>
          <h4 className='RealTimeH4'>客户分析</h4>
          <p className='RealTimeP'>不同统计时段的客户数据汇总分析</p>
        </div>
        {/* {buttonList.includes('/addTblRepConfigMasterInfo')? (<div className="header-btn">
          <Button type="primary" onClick={add}>新增</Button>
        </div>) : ''} */}
        <QueryFrom onSubmit={handleFiltersSubmit}></QueryFrom>
        <ReportTable queryParams={queryParams}></ReportTable>
      </div>
    </CustomerAnalysis>
  )
}

export default ReportForm
