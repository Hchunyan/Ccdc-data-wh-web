import React, { useEffect, useRef, useState } from 'react'
import { Card, Row, Col, Spin, Empty } from 'antd'
import * as echarts from 'echarts'
import {
  apiDataveiw002,
  apiDataveiw005,
  apiDataveiw004,
  apiQuantityDistribution,
  apiDataveiw025,
  apiDataveiw027,
  apiDataveiw003
} from 'api'
import { DashboardWrap } from './style'

// ========== 假数据（测试用）==========
const MOCK_CORE = { enterTotal: '12,580', gmvTotal: '3.26亿', tradeTotal: '2.18亿' }
const MOCK_MONTH_GMV = {
  xlist: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  monthGmvList: [3200, 4100, 3800, 5200, 4800, 6100, 5500, 7200, 6800, 8100, 7900, 9200]
}
const MOCK_MONTH_CUST = {
  xlist: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  allCustList: [1250, 1380, 1520, 1680, 1820, 1950, 2100, 2280, 2450, 2620, 2780, 2950]
}
const MOCK_QUANTITY_DIST = {
  xlist: ['广东', '江苏', '浙江', '山东', '河南', '四川', '福建', '湖北', '湖南', '安徽'],
  ylist: [1250, 980, 876, 654, 532, 420, 380, 290, 265, 240]
}
const MOCK_TRADE_TOP10 = {
  xlist: ['工业甲醇', '乙二醇', '纯苯', 'PTA', '聚乙烯', '聚丙烯', 'PVC', '烧碱', '纯碱', '钛白粉'],
  ylist: [1280, 1160, 980, 870, 760, 650, 540, 480, 420, 380]
}
const MOCK_ORDER_REGION = {
  xlist: ['华东', '华南', '华北', '华中', '西南', '西北', '东北'],
  ylist: [3520, 2840, 2180, 1650, 1320, 980, 720]
}
const MOCK_ORDER_DIST = {
  xlist: ['已完成', '待发货', '待确认', '已取消', '退款中'],
  ylist: [12500, 3200, 1800, 650, 120]
}

const DataDashboard: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [coreData, setCoreData] = useState<{ enterTotal?: string | number; gmvTotal?: string | number; tradeTotal?: string | number }>(MOCK_CORE)
  const [monthGmv, setMonthGmv] = useState<{ xlist?: string[]; monthGmvList?: number[] }>(MOCK_MONTH_GMV)
  const [monthCust, setMonthCust] = useState<{ xlist?: string[]; allCustList?: number[] }>(MOCK_MONTH_CUST)
  const [quantityDist, setQuantityDist] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_QUANTITY_DIST)
  const [tradeTop10, setTradeTop10] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_TRADE_TOP10)
  const [orderRegion, setOrderRegion] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_ORDER_REGION)
  const [orderDist, setOrderDist] = useState<{ xlist?: string[]; ylist?: number[] }>(MOCK_ORDER_DIST)

  const chartGmvRef = useRef<HTMLDivElement>(null)
  const chartCustRef = useRef<HTMLDivElement>(null)
  const chartQuantityRef = useRef<HTMLDivElement>(null)
  const chartTradeTopRef = useRef<HTMLDivElement>(null)
  const chartRegionRef = useRef<HTMLDivElement>(null)
  const chartOrderRef = useRef<HTMLDivElement>(null)

  const hasCore = (v: any) => v && (v.enterTotal != null || v.gmvTotal != null || v.tradeTotal != null)
  const hasList = (v: any, xKey = 'xlist', yKey = 'ylist') => v && ((v[xKey] && v[xKey].length) || (v[yKey] && v[yKey].length) || (v.monthGmvList && v.monthGmvList.length) || (v.allCustList && v.allCustList.length))

  const fetchAll = async () => {
    setLoading(true)
    const empty = {}
    try {
      const [r2, r5, r4, r36, r25, r27, r3] = await Promise.allSettled([
        apiDataveiw002(empty as any),
        apiDataveiw005(empty as any),
        apiDataveiw004(empty as any),
        apiQuantityDistribution(empty as any),
        apiDataveiw025(empty as any),
        apiDataveiw027(empty as any),
        apiDataveiw003(empty as any)
      ])
      if (r2.status === 'fulfilled' && hasCore(r2.value)) setCoreData(r2.value as any)
      if (r5.status === 'fulfilled' && hasList(r5.value, 'xlist', 'monthGmvList')) setMonthGmv(r5.value as any)
      if (r4.status === 'fulfilled' && hasList(r4.value, 'xlist', 'allCustList')) setMonthCust(r4.value as any)
      if (r36.status === 'fulfilled' && hasList(r36.value)) setQuantityDist(r36.value as any)
      if (r25.status === 'fulfilled' && hasList(r25.value)) setTradeTop10(r25.value as any)
      if (r27.status === 'fulfilled' && hasList(r27.value)) setOrderRegion(r27.value as any)
      if (r3.status === 'fulfilled' && hasList(r3.value)) setOrderDist(r3.value as any)
    } catch (e) {
      // 接口异常时保持使用页面初始的假数据
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAll()
  }, [])

  // 月度 GMV 折线图
  useEffect(() => {
    if (!chartGmvRef.current || loading) return
    const x = monthGmv.xlist || []
    const y = monthGmv.monthGmvList || (monthGmv as any).ylist || []
    const chart = echarts.init(chartGmvRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 48, right: 24, top: 24, bottom: 32 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: x.length > 8 ? 30 : 0 } },
      yAxis: { type: 'value', name: 'GMV(万)' },
      series: [{ name: '月度GMV', type: 'line', smooth: true, data: y, areaStyle: { opacity: 0.2 } }]
    })
    return () => chart.dispose()
  }, [loading, monthGmv])

  // 月度客户数折线图
  useEffect(() => {
    if (!chartCustRef.current || loading) return
    const x = monthCust.xlist || []
    const y = monthCust.allCustList || (monthCust as any).ylist || []
    const chart = echarts.init(chartCustRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 48, right: 24, top: 24, bottom: 32 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: x.length > 8 ? 30 : 0 } },
      yAxis: { type: 'value', name: '客户数' },
      series: [{ name: '月度客户数', type: 'line', smooth: true, data: y }]
    })
    return () => chart.dispose()
  }, [loading, monthCust])

  // 各省用户行为数量分布 柱状图
  useEffect(() => {
    if (!chartQuantityRef.current || loading) return
    const x = quantityDist.xlist || []
    const y = quantityDist.ylist || []
    const chart = echarts.init(chartQuantityRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 45 } },
      yAxis: { type: 'value', name: '数量' },
      series: [{ name: '用户行为数', type: 'bar', data: y, itemStyle: { color: '#1890ff' } }]
    })
    return () => chart.dispose()
  }, [loading, quantityDist])

  // 商品交易额 Top10
  useEffect(() => {
    if (!chartTradeTopRef.current || loading) return
    const x = tradeTop10.xlist || []
    const y = tradeTop10.ylist || []
    const chart = echarts.init(chartTradeTopRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 35 } },
      yAxis: { type: 'value', name: '交易额(万)' },
      series: [{ name: '交易额', type: 'bar', data: y, itemStyle: { color: '#52c41a' } }]
    })
    return () => chart.dispose()
  }, [loading, tradeTop10])

  // 订单区域分布
  useEffect(() => {
    if (!chartRegionRef.current || loading) return
    const x = orderRegion.xlist || []
    const y = orderRegion.ylist || []
    const chart = echarts.init(chartRegionRef.current)
    chart.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 56, right: 24, top: 24, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLabel: { rotate: 45 } },
      yAxis: { type: 'value', name: '订单数' },
      series: [{ name: '订单数', type: 'bar', data: y, itemStyle: { color: '#722ed1' } }]
    })
    return () => chart.dispose()
  }, [loading, orderRegion])

  // 订单分布（饼图或柱状）
  useEffect(() => {
    if (!chartOrderRef.current || loading) return
    const x = orderDist.xlist || []
    const y = orderDist.ylist || []
    const chart = echarts.init(chartOrderRef.current)
    if (x.length && y.length) {
      chart.setOption({
        tooltip: { trigger: 'axis' },
        grid: { left: 56, right: 24, top: 24, bottom: 40 },
        xAxis: { type: 'category', data: x, axisLabel: { rotate: 45 } },
        yAxis: { type: 'value' },
        series: [{ name: '订单分布', type: 'bar', data: y, itemStyle: { color: '#fa8c16' } }]
      })
    } else {
      chart.setOption({ title: { text: '暂无数据', left: 'center', top: 'center' } })
    }
    return () => chart.dispose()
  }, [loading, orderDist])

  if (loading) {
    return (
      <DashboardWrap>
        <div style={{ textAlign: 'center', padding: 80 }}>
          <Spin size="large" tip="加载数据中..." />
        </div>
      </DashboardWrap>
    )
  }

  return (
    <DashboardWrap>
      <h4 className="page-title">数据可视化大屏</h4>
      <p className="page-desc">平台核心指标与经营数据概览（当前为测试数据，接入接口后将自动切换为真实数据）</p>

      <Row gutter={[16, 16]} className="kpi-row">
        <Col xs={24} sm={8}>
          <Card>
            <div className="kpi-value">{coreData.enterTotal ?? '-'}</div>
            <div className="kpi-label">平台企业总数</div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div className="kpi-value">{coreData.gmvTotal ?? '-'}</div>
            <div className="kpi-label">平台 GMV 总量</div>
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <div className="kpi-value">{coreData.tradeTotal ?? '-'}</div>
            <div className="kpi-label">平台交易额总量</div>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="月度 GMV 曲线" className="chart-card">
            <div ref={chartGmvRef} className="chart-container" />
            {!(monthGmv.xlist?.length || (monthGmv as any).monthGmvList?.length) && (
              <Empty description="暂无数据" style={{ marginTop: 40 }} />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="月度客户数" className="chart-card">
            <div ref={chartCustRef} className="chart-container" />
            {!(monthCust.xlist?.length || monthCust.allCustList?.length) && (
              <Empty description="暂无数据" style={{ marginTop: 40 }} />
            )}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="各省用户行为数量分布" className="chart-card">
            <div ref={chartQuantityRef} className="chart-container" />
            {!quantityDist.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="商品交易额 Top10" className="chart-card">
            <div ref={chartTradeTopRef} className="chart-container" />
            {!tradeTop10.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="订单区域分布" className="chart-card">
            <div ref={chartRegionRef} className="chart-container" />
            {!orderRegion.xlist?.length && <Empty description="暂无数据" style={{ marginTop: 40 }} />}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="订单分布" className="chart-card">
            <div ref={chartOrderRef} className="chart-container" />
          </Card>
        </Col>
      </Row>
    </DashboardWrap>
  )
}

export default DataDashboard
