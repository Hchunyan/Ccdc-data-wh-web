import React, { useEffect, useRef, useState } from 'react'
import { Card, Row, Col, Spin, Empty } from 'antd'
import * as echarts from 'echarts'
import {
  apiCommodityHeat,
  apiGeographicallyIntensive,
  apiStrongSupply,
  apiWeeklyIncrease,
  apiDataveiw031,
  apiDataveiw006,
  apiDataveiw007
} from 'api'
import { OverviewWrap } from './style'

// ========== 假数据（测试用）==========
const MOCK_COMMODITY_HEAT = {
  xlist: ['甲醇', '乙二醇', '纯苯', 'PTA', '聚乙烯', '聚丙烯', 'PVC', '烧碱', '纯碱', '钛白粉'],
  ylist: [920, 780, 650, 580, 520, 480, 420, 380, 350, 320]
}
const MOCK_GEO = {
  xlist: ['江苏', '浙江', '山东', '广东', '福建', '河南', '河北', '四川', '湖北', '湖南'],
  ylist: [320, 280, 260, 240, 180, 160, 140, 120, 95, 88]
}
const MOCK_SUPPLY = {
  xlist: ['华东供应商A', '华南供应商B', '华北供应商C', '华中供应商D', '西南供应商E', '西北供应商F'],
  ylist: [156, 142, 128, 98, 86, 72]
}
const MOCK_WEEKLY = {
  xlist: ['甲醇', '乙二醇', '纯苯', 'PTA', '聚乙烯', '聚丙烯', 'PVC', '烧碱'],
  ylist: [12.5, 9.8, 8.2, 6.5, 5.1, -2.3, -4.1, -5.6]
}
const MOCK_CUMULATIVE = {
  xlist: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  ylist: [1200, 2500, 4200, 6200, 8500, 11200, 14200, 17500, 21000, 24800, 28900, 33200]
}
const MOCK_HALF_ORDER = {
  xlist: ['1-2月', '3-4月', '5-6月', '7-8月', '9-10月', '11-12月'],
  ylist: [12500, 14200, 13800, 15600, 16200, 17800]
}
const MOCK_HALF_AMOUNT = {
  xlist: ['1-2月', '3-4月', '5-6月', '7-8月', '9-10月', '11-12月'],
  ylist: [3200, 4100, 3800, 5200, 4800, 6100]
}

const emptyObj: any = {}
const hasList = (v: any) => v && ((v.xlist && v.xlist.length) || (v.ylist && v.ylist.length))

const DataOverview: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [commodityHeat, setCommodityHeat] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_COMMODITY_HEAT)
  const [geoIntensive, setGeoIntensive] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_GEO)
  const [strongSupply, setStrongSupply] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_SUPPLY)
  const [weeklyIncrease, setWeeklyIncrease] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_WEEKLY)
  const [cumulativeTrade, setCumulativeTrade] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_CUMULATIVE)
  const [halfYearOrder, setHalfYearOrder] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_HALF_ORDER)
  const [halfYearAmount, setHalfYearAmount] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_HALF_AMOUNT)

  const chartHeatRef = useRef<HTMLDivElement>(null)
  const chartGeoRef = useRef<HTMLDivElement>(null)
  const chartSupplyRef = useRef<HTMLDivElement>(null)
  const chartWeeklyRef = useRef<HTMLDivElement>(null)
  const chartCumulativeRef = useRef<HTMLDivElement>(null)
  const chartOrderRef = useRef<HTMLDivElement>(null)
  const chartAmountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setLoading(true)
    Promise.allSettled([
      apiCommodityHeat(emptyObj),
      apiGeographicallyIntensive(emptyObj),
      apiStrongSupply(emptyObj),
      apiWeeklyIncrease(emptyObj),
      apiDataveiw031(emptyObj),
      apiDataveiw006(emptyObj),
      apiDataveiw007(emptyObj)
    ])
      .then(([r1, r2, r3, r4, r5, r6, r7]) => {
        if (r1.status === 'fulfilled' && hasList(r1.value)) setCommodityHeat(r1.value as any)
        if (r2.status === 'fulfilled' && hasList(r2.value)) setGeoIntensive(r2.value as any)
        if (r3.status === 'fulfilled' && hasList(r3.value)) setStrongSupply(r3.value as any)
        if (r4.status === 'fulfilled' && hasList(r4.value)) setWeeklyIncrease(r4.value as any)
        if (r5.status === 'fulfilled' && hasList(r5.value)) setCumulativeTrade(r5.value as any)
        if (r6.status === 'fulfilled' && hasList(r6.value)) setHalfYearOrder(r6.value as any)
        if (r7.status === 'fulfilled' && hasList(r7.value)) setHalfYearAmount(r7.value as any)
      })
      .catch(() => { /* 接口异常时保持使用页面初始的假数据 */ })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    if (!chartHeatRef.current || loading) return
    const x = commodityHeat.xlist || []
    const y = commodityHeat.ylist || []
    const chart = echarts.init(chartHeatRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 35 } },
      yAxis: { type: 'value', name: '热度' },
      series: [{ name: '商品热度', type: 'bar', data: y, itemStyle: { color: '#1890ff' } }]
    })
    return () => chart.dispose()
  }, [loading, commodityHeat])

  useEffect(() => {
    if (!chartGeoRef.current || loading) return
    const x = geoIntensive.xlist || []
    const y = geoIntensive.ylist || []
    const chart = echarts.init(chartGeoRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 35 } },
      yAxis: { type: 'value', name: '采购密度' },
      series: [{ name: '地域密度', type: 'bar', data: y, itemStyle: { color: '#52c41a' } }]
    })
    return () => chart.dispose()
  }, [loading, geoIntensive])

  useEffect(() => {
    if (!chartSupplyRef.current || loading) return
    const x = strongSupply.xlist || []
    const y = strongSupply.ylist || []
    const chart = echarts.init(chartSupplyRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 35 } },
      yAxis: { type: 'value', name: '供应量' },
      series: [{ name: '强势供应', type: 'bar', data: y, itemStyle: { color: '#fa8c16' } }]
    })
    return () => chart.dispose()
  }, [loading, strongSupply])

  useEffect(() => {
    if (!chartWeeklyRef.current || loading) return
    const x = weeklyIncrease.xlist || []
    const y = weeklyIncrease.ylist || []
    const chart = echarts.init(chartWeeklyRef.current)
    const colors = (y as number[]).map((v) => (v >= 0 ? '#f5222d' : '#52c41a'))
    chart.setOption({
      tooltip: { trigger: 'axis', formatter: (params: any) => `${params[0].name}: ${params[0].value}%` },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 35 } },
      yAxis: { type: 'value', name: '涨幅(%)' },
      series: [{ name: '周涨幅', type: 'bar', data: y, itemStyle: { color: (params: any) => colors[params.dataIndex] } }]
    })
    return () => chart.dispose()
  }, [loading, weeklyIncrease])

  useEffect(() => {
    if (!chartCumulativeRef.current || loading) return
    const x = cumulativeTrade.xlist || []
    const y = cumulativeTrade.ylist || []
    const chart = echarts.init(chartCumulativeRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 32 },
      xAxis: { type: 'category', data: x },
      yAxis: { type: 'value', name: '累计(万)' },
      series: [{ name: '累计交易额', type: 'line', smooth: true, data: y, areaStyle: { opacity: 0.3 } }]
    })
    return () => chart.dispose()
  }, [loading, cumulativeTrade])

  useEffect(() => {
    if (!chartOrderRef.current || loading) return
    const x = halfYearOrder.xlist || []
    const y = halfYearOrder.ylist || []
    const chart = echarts.init(chartOrderRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 32 },
      xAxis: { type: 'category', data: x },
      yAxis: { type: 'value', name: '订单数' },
      series: [{ name: '半年度订单数', type: 'line', smooth: true, data: y }]
    })
    return () => chart.dispose()
  }, [loading, halfYearOrder])

  useEffect(() => {
    if (!chartAmountRef.current || loading) return
    const x = halfYearAmount.xlist || []
    const y = halfYearAmount.ylist || []
    const chart = echarts.init(chartAmountRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 32 },
      xAxis: { type: 'category', data: x },
      yAxis: { type: 'value', name: '订单额(万)' },
      series: [{ name: '半年度订单额', type: 'line', smooth: true, data: y, areaStyle: { opacity: 0.2 } }]
    })
    return () => chart.dispose()
  }, [loading, halfYearAmount])

  if (loading) {
    return (
      <OverviewWrap>
        <div style={{ textAlign: 'center', padding: 80 }}>
          <Spin size="large" tip="加载数据中..." />
        </div>
      </OverviewWrap>
    )
  }

  return (
    <OverviewWrap>
      <h4 className="page-title">经营分析可视化</h4>
      <p className="page-desc">商品热度、地域分布、供应与涨幅、累计交易与半年度订单（当前为测试数据，接入接口后将自动切换为真实数据）</p>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="商品热度" className="chart-card">
            <div ref={chartHeatRef} className="chart-container" />
            {!commodityHeat.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="本月采购地域密度(省)" className="chart-card">
            <div ref={chartGeoRef} className="chart-container" />
            {!geoIntensive.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="本月强势供应" className="chart-card">
            <div ref={chartSupplyRef} className="chart-container" />
            {!strongSupply.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="周涨幅榜" className="chart-card">
            <div ref={chartWeeklyRef} className="chart-container" />
            {!weeklyIncrease.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="平台累计交易额增长曲线" className="chart-card">
            <div ref={chartCumulativeRef} className="chart-container" />
            {!cumulativeTrade.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="半年度订单数" className="chart-card">
            <div ref={chartOrderRef} className="chart-container" />
            {!halfYearOrder.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="半年度订单额" className="chart-card">
            <div ref={chartAmountRef} className="chart-container" />
            {!halfYearAmount.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
      </Row>
    </OverviewWrap>
  )
}

export default DataOverview
