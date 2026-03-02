import React, { useState, useEffect } from 'react'
import { Form, DatePicker, Space, Input, Select, Table, Tooltip, Button, message, Modal, Col, Row } from 'antd'
import { ReportTableStyle } from './style'
import bgimg from './../../assets/icon/xiansuo.png';
import bgimg2 from './../../assets/icon/kehu.png';
import bgimg3 from './../../assets/icon/shuju.png';
import bgimg4 from './../../assets/icon/hezuo.png';
import bgimg5 from './../../assets/icon/shouruo.png';
import { Pagination, PageParams, IReportItem, IReportQuery } from 'model'
import { apiStatCustAnalysisClue, apiStatCustAnalysisCust, apiStatCustAnalysisData, apiStatCustAnalysisQuota, apiSelectStatCycleComboBox } from 'api'
import { ColumnsType } from 'antd/lib/table'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { XhhyBaseVO } from 'Xhhy-common/common';
import { RootState } from 'store'
import { setBreadcrumbState } from 'store/slice/title'
import {
  ExclamationCircleOutlined
} from '@ant-design/icons'
const { RangePicker } = DatePicker;
interface Props {
  queryParams: IReportQuery
}
const ReportTable = ({ queryParams }: Props) => {
  const [form] = Form.useForm()
  const { confirm } = Modal
  let navigator = useNavigate()
  const dispatch = useDispatch()
  const [cycleTimelList, setCycleTimelList] = useState<Array<XhhyBaseVO>>([])
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const [clueTransformation, setClueTransformation] = useState<any>('')
  const [customerConversion, setCustomerConversion] = useState<any>('')
  const [serviceTransformation, setServiceTransformation] = useState<any>('')
  const [matchmakingTransformation, setMatchmakingTransformation] = useState<any>('')
  const [incomeStatistics, setIncomeStatistics] = useState<any>('')
  const [isShow, setIsShow] = useState<boolean>(false);
  const [paramsQuery, setParamsQuery] = useState<IReportQuery>({})
  // 线索转化
  const getStatCustAnalysisClue = (paramsQuery) => {
    apiStatCustAnalysisClue(paramsQuery).then(res => {
      console.log(1)
      setClueTransformation(res)
    })
  }
  // 客户转化
  const getStatCustAnalysisCust = (paramsQuery) => {
    apiStatCustAnalysisCust(paramsQuery).then(res => {
      setCustomerConversion(res)
      console.log(2)
    })
  }
  // 数据服务客户跟进
  const getStatCustAnalysisData = (paramsQuery) => {
    apiStatCustAnalysisData(paramsQuery).then(res => {
      setServiceTransformation(res)
      console.log(3)
    })
  }
  // 撮合服务客户跟进
  const getStatCustAnalysisQuota = (paramsQuery) => {
    apiStatCustAnalysisQuota(paramsQuery).then(res => {
      setIncomeStatistics(res)
      console.log(5)
    })
  }
  /** 查询时间周期 */
  const selectCycleTimelList = () => {
    apiSelectStatCycleComboBox({}).then(res => {
      setCycleTimelList(res)
    })
    // setCycleTimelList([
    //   // {value:'0', id: '0', name:'全周期'},
    //   {value:'1', id: '1', name:'今日实时'},
    //   {value:'7', id: '7', name:'近7天'},
    //   {value:'30', id: '30', name:'近30天'},
    //   {value:'99', id: '99', name:'自定义'}
    // ])
  }
  const doTime = (d) => {
    if (d < 10) {
      d = '0' + d;
    }
    return d;
  }
  const resetForm = () => {
    form.resetFields()
  }
  // 选择统计时间
  const selectChange = (val) => {
    console.log(val)
    if (val === '99') {
      setIsShow(true)
    } else {
      setIsShow(false)
    }
  }
  // 刷新
  const handleSubmit = () => {
    let params = form.getFieldsValue();
    if (params.rangePicker) {
      params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
      params.beginDate = params.rangePicker[0];
      params.endDate = params.rangePicker[1];
    }
    if (!params.statCycle) {
      params.statCycle = '1';
    }
    getStatCustAnalysisClue(params);
    getStatCustAnalysisCust(params)
    getStatCustAnalysisData(params)
    getStatCustAnalysisQuota(params)
  };
  useEffect(() => {
    selectCycleTimelList();
    handleSubmit();
  }, [queryParams])
  return (
    <ReportTableStyle>
      <div className="RealTimeListqueryFrom">
        <Form form={form} name="horizontal_login" autoComplete="off" layout="inline" initialValues={{ statCycle: '1' }}>
          <Form.Item label="统计时间" name="statCycle">
            <Select placeholder="请选择" onChange={selectChange} getPopupContainer={triggerNode => triggerNode.parentNode}>
              {cycleTimelList && cycleTimelList.length ? (cycleTimelList.map((item) => {
                return (
                  <Select.Option value={item.code} key={item.code}>{item.name}</Select.Option>
                )
              })) : ''}
            </Select>
          </Form.Item>
          {
            isShow ? (<Form.Item label="选择时间" name="rangePicker">
              <RangePicker />
            </Form.Item>) : ''
          }
        </Form>
        <Form.Item>
          <span className='timeRight'>{clueTransformation.statDate}</span>
        </Form.Item>
        <div className="queryBtn">
          <Button type="primary" onClick={handleSubmit}>刷新</Button>
        </div>
      </div>
      <div className='RealTimeList'>
        <Row className='ListBigback'>
          <Col span={2} className="iconBox">
            <div>
              <img src={bgimg} alt='' className='imgbig'></img>
              <div>线索转化</div>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>爬虫库线索数</h6>
              <h6>{clueTransformation.count11}</h6>
              <p>上一统计周期：{clueTransformation.count12} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>入库线索数</h6>
              <h6>{clueTransformation.count21}</h6>
              <p>上一统计周期：{clueTransformation.count22} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>已联系线索数</h6>
              <h6>{clueTransformation.count31}</h6>
              <p>上一统计周期：{clueTransformation.count32} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>可沟通线索数</h6>
              <h6>{clueTransformation.count41}</h6>
              <p>上一统计周期：{clueTransformation.count42} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>精准线索数</h6>
              <h6>{clueTransformation.count51}</h6>
              <p>上一统计周期：{clueTransformation.count52} </p>
            </div>
          </Col>
          <Col span={2} className="itemBox"></Col>
        </Row>
        <Row className='ListBigback'>
          <Col span={2} className="iconBox colorBack2">
            <div>
              <img src={bgimg2} alt='' className='imgbig'></img>
              <div>客户转化</div>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>入库客户</h6>
              <h6>{customerConversion.count11}</h6>
              <p>上一统计周期：{customerConversion.count12} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>精准客户</h6>
              <h6>{customerConversion.count21}</h6>
              <p>上一统计周期：{customerConversion.count22} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>新签客户</h6>
              <h6>{customerConversion.count31}</h6>
              <p>上一统计周期：{customerConversion.count32} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>复购客户</h6>
              <h6>{customerConversion.count41}</h6>
              <p>上一统计周期：{customerConversion.count22} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
          </Col>
          <Col span={2} className="itemBox"></Col>
        </Row>
        <Row className='ListBigback'>
          <Col span={2} className="iconBox colorBack3">
            <div>
              <img src={bgimg3} alt='' className='imgbig'></img>
              <div>数据服务客户跟进</div>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>触达客户</h6>
              <h6>{serviceTransformation.count11}</h6>
              <p>上一统计周期：{serviceTransformation.count12} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>初步沟通客户</h6>
              <h6>{serviceTransformation.count21}</h6>
              <p>上一统计周期：{serviceTransformation.count22} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>促单客户</h6>
              <h6>{serviceTransformation.count31}</h6>
              <p>上一统计周期：{serviceTransformation.count32} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>签单客户</h6>
              <h6>{serviceTransformation.count41}</h6>
              <p>上一统计周期：{serviceTransformation.count42} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>付费客户</h6>
              <h6>{serviceTransformation.count51}</h6>
              <p>上一统计周期：{serviceTransformation.count52} </p>
            </div>
          </Col>
          <Col span={2} className="itemBox"></Col>
        </Row>
        <Row>
          <Col span={2} className="iconBox colorBack5">
            <div>
              <img src={bgimg5} alt='' className='imgbig'></img>
              <div>撮合服务客户跟进</div>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>报价客户数</h6>
              <h6>{incomeStatistics.count11}</h6>
              <p>上一统计周期：{incomeStatistics.count12} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>付费报价客户数</h6>
              <h6>{incomeStatistics.count21}</h6>
              <p>上一统计周期：{incomeStatistics.count22} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>成交报价客户数</h6>
              <h6>{incomeStatistics.count31}</h6>
              <p>上一统计周期：{incomeStatistics.count32} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>付款报价客户占比</h6>
              <h6>{incomeStatistics.count41}</h6>
              <p>上一统计周期：{incomeStatistics.count42} </p>
            </div>
          </Col>
          <Col span={4} className="itemBox">
            <div>
              <h6>成交报价客户占比</h6>
              <h6>{incomeStatistics.count51}</h6>
              <p>上一统计周期：{incomeStatistics.count52} </p>
            </div>
          </Col>
          <Col span={2} className="itemBox"></Col>
        </Row>
      </div>
      {/* <Table
        bordered
        columns={columns}
        dataSource={reportFromList}
        rowKey={'id'}
        className="mt-10"
        pagination={{
          total: pagination.totalSize,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: total => `共 ${total} 条`,
          onChange: (page, pageSize) => handlePageChange(page, pageSize)
        }}
      /> */}
    </ReportTableStyle>
  )


}

export default ReportTable
