import React, { useEffect, useRef, useState } from 'react'
import * as echarts from 'echarts'
import {
  apiDataveiw002,
  apiDataveiw005,
  apiDataveiw004,
  apiQuantityDistribution,
  apiDataveiw025,
  apiDataveiw027,
  apiDataveiw003,
  apiDataveiw001,
  apiCommodityHeat,
  apiDataveiw006,
  apiDataveiw007,
  apiDataveiw031
} from 'api'
import { ScreenWrap } from './style'

// ========== 假数据 ==========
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
const MOCK_CUST_DIST = {
  xlist: ['化工企业', '贸易商', '终端用户', '物流企业', '其他'],
  ylist: [4520, 3280, 2150, 1280, 890]
}
const MOCK_CUMULATIVE = {
  xlist: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  ylist: [1200, 2500, 4200, 6200, 8500, 11200, 14200, 17500, 21000, 24800, 28900, 33200]
}

// 图表主题色
const COLORS = {
  primary: '#00d4ff',
  secondary: '#00ff88',
  warning: '#ffaa00',
  danger: '#ff4757',
  purple: '#a855f7',
  gradient1: ['#00d4ff', '#0099ff'],
  gradient2: ['#00ff88', '#00cc66'],
  gradient3: ['#ffaa00', '#ff6600'],
}

const DataScreen: React.FC = () => {
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  
  // 数据状态
  const [coreData, setCoreData] = useState<any>(MOCK_CORE)
  const [monthGmv, setMonthGmv] = useState<any>(MOCK_MONTH_GMV)
  const [monthCust, setMonthCust] = useState<any>(MOCK_MONTH_CUST)
  const [quantityDist, setQuantityDist] = useState<any>(MOCK_QUANTITY_DIST)
  const [tradeTop10, setTradeTop10] = useState<any>(MOCK_TRADE_TOP10)
  const [orderRegion, setOrderRegion] = useState<any>(MOCK_ORDER_REGION)
  const [orderDist, setOrderDist] = useState<any>(MOCK_ORDER_DIST)
  const [custDist, setCustDist] = useState<any>(MOCK_CUST_DIST)
  const [cumulative, setCumulative] = useState<any>(MOCK_CUMULATIVE)

  // 图表 ref
  const chartGmvRef = useRef<HTMLDivElement>(null)
  const chartCustRef = useRef<HTMLDivElement>(null)
  const chartQuantityRef = useRef<HTMLDivElement>(null)
  const chartTradeTopRef = useRef<HTMLDivElement>(null)
  const chartRegionRef = useRef<HTMLDivElement>(null)
  const chartOrderRef = useRef<HTMLDivElement>(null)
  const chartCustDistRef = useRef<HTMLDivElement>(null)
  const chartCumulativeRef = useRef<HTMLDivElement>(null)
  const chartPieRef = useRef<HTMLDivElement>(null)

  // 更新时间
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  // 获取数据
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const empty = {}
        const results = await Promise.allSettled([
          apiDataveiw002(empty as any),
          apiDataveiw005(empty as any),
          apiDataveiw004(empty as any),
          apiQuantityDistribution(empty as any),
          apiDataveiw025(empty as any),
          apiDataveiw027(empty as any),
          apiDataveiw003(empty as any),
          apiDataveiw001(empty as any),
          apiDataveiw031(empty as any),
        ])
        
        const hasData = (v: any, key = 'xlist') => v && v[key] && v[key].length
        if (results[0].status === 'fulfilled' && results[0].value) setCoreData(results[0].value as any)
        if (results[1].status === 'fulfilled' && hasData(results[1].value, 'xlist')) setMonthGmv(results[1].value as any)
        if (results[2].status === 'fulfilled' && hasData(results[2].value, 'xlist')) setMonthCust(results[2].value as any)
        if (results[3].status === 'fulfilled' && hasData(results[3].value)) setQuantityDist(results[3].value as any)
        if (results[4].status === 'fulfilled' && hasData(results[4].value)) setTradeTop10(results[4].value as any)
        if (results[5].status === 'fulfilled' && hasData(results[5].value)) setOrderRegion(results[5].value as any)
        if (results[6].status === 'fulfilled' && hasData(results[6].value)) setOrderDist(results[6].value as any)
        if (results[7].status === 'fulfilled' && hasData(results[7].value)) setCustDist(results[7].value as any)
        if (results[8].status === 'fulfilled' && hasData(results[8].value)) setCumulative(results[8].value as any)
      } catch (e) {
        // 使用默认数据
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // GMV 折线图
  useEffect(() => {
    if (!chartGmvRef.current || loading) return
    const chart = echarts.init(chartGmvRef.current)
    const x = monthGmv.xlist || []
    const y = monthGmv.monthGmvList || monthGmv.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#00d4ff', textStyle: { color: '#fff' } },
      grid: { left: 50, right: 20, top: 30, bottom: 30 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10 } },
      yAxis: { type: 'value', name: 'GMV(万)', nameTextStyle: { color: '#7ec8ff' }, axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '月度GMV',
        type: 'line',
        smooth: true,
        data: y,
        lineStyle: { color: COLORS.primary, width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0,212,255,0.4)' },
            { offset: 1, color: 'rgba(0,212,255,0.05)' }
          ])
        },
        itemStyle: { color: COLORS.primary }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, monthGmv])

  // 客户数折线图
  useEffect(() => {
    if (!chartCustRef.current || loading) return
    const chart = echarts.init(chartCustRef.current)
    const x = monthCust.xlist || []
    const y = monthCust.allCustList || monthCust.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#00ff88', textStyle: { color: '#fff' } },
      grid: { left: 50, right: 20, top: 30, bottom: 30 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10 } },
      yAxis: { type: 'value', name: '客户数', nameTextStyle: { color: '#7ec8ff' }, axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '月度客户数',
        type: 'line',
        smooth: true,
        data: y,
        lineStyle: { color: COLORS.secondary, width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(0,255,136,0.4)' },
            { offset: 1, color: 'rgba(0,255,136,0.05)' }
          ])
        },
        itemStyle: { color: COLORS.secondary }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, monthCust])

  // 省份分布柱状图
  useEffect(() => {
    if (!chartQuantityRef.current || loading) return
    const chart = echarts.init(chartQuantityRef.current)
    const x = quantityDist.xlist || []
    const y = quantityDist.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#00d4ff', textStyle: { color: '#fff' } },
      grid: { left: 50, right: 20, top: 20, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10, rotate: 30 } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '用户行为数',
        type: 'bar',
        data: y,
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: COLORS.primary },
            { offset: 1, color: '#0066cc' }
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, quantityDist])

  // 商品交易额 Top10
  useEffect(() => {
    if (!chartTradeTopRef.current || loading) return
    const chart = echarts.init(chartTradeTopRef.current)
    const x = tradeTop10.xlist || []
    const y = tradeTop10.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#00ff88', textStyle: { color: '#fff' } },
      grid: { left: 60, right: 20, top: 20, bottom: 50 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10, rotate: 35 } },
      yAxis: { type: 'value', name: '交易额(万)', nameTextStyle: { color: '#7ec8ff' }, axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '交易额',
        type: 'bar',
        data: y,
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: COLORS.secondary },
            { offset: 1, color: '#009944' }
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, tradeTop10])

  // 订单区域分布
  useEffect(() => {
    if (!chartRegionRef.current || loading) return
    const chart = echarts.init(chartRegionRef.current)
    const x = orderRegion.xlist || []
    const y = orderRegion.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#a855f7', textStyle: { color: '#fff' } },
      grid: { left: 50, right: 20, top: 20, bottom: 30 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10 } },
      yAxis: { type: 'value', name: '订单数', nameTextStyle: { color: '#7ec8ff' }, axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '订单数',
        type: 'bar',
        data: y,
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: COLORS.purple },
            { offset: 1, color: '#6b21a8' }
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, orderRegion])

  // 累计交易额
  useEffect(() => {
    if (!chartCumulativeRef.current || loading) return
    const chart = echarts.init(chartCumulativeRef.current)
    const x = cumulative.xlist || []
    const y = cumulative.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#ffaa00', textStyle: { color: '#fff' } },
      grid: { left: 55, right: 20, top: 25, bottom: 30 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10 } },
      yAxis: { type: 'value', name: '累计(万)', nameTextStyle: { color: '#7ec8ff' }, axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '累计交易额',
        type: 'line',
        smooth: true,
        data: y,
        lineStyle: { color: COLORS.warning, width: 2 },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(255,170,0,0.4)' },
            { offset: 1, color: 'rgba(255,170,0,0.05)' }
          ])
        },
        itemStyle: { color: COLORS.warning }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, cumulative])

  // 订单分布饼图
  useEffect(() => {
    if (!chartPieRef.current || loading) return
    const chart = echarts.init(chartPieRef.current)
    const x = orderDist.xlist || []
    const y = orderDist.ylist || []
    const pieData = x.map((name: string, i: number) => ({ name, value: y[i] }))
    chart.setOption({
      tooltip: { trigger: 'item', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#00d4ff', textStyle: { color: '#fff' } },
      legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#7ec8ff', fontSize: 11 } },
      series: [{
        name: '订单分布',
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 6, borderColor: '#0a1628', borderWidth: 2 },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#fff' } },
        labelLine: { show: false },
        data: pieData,
        color: [COLORS.primary, COLORS.secondary, COLORS.warning, COLORS.danger, COLORS.purple]
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, orderDist])

  // 客户分布环形图
  useEffect(() => {
    if (!chartCustDistRef.current || loading) return
    const chart = echarts.init(chartCustDistRef.current)
    const x = custDist.xlist || []
    const y = custDist.ylist || []
    const pieData = x.map((name: string, i: number) => ({ name, value: y[i] }))
    chart.setOption({
      tooltip: { trigger: 'item', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#00ff88', textStyle: { color: '#fff' } },
      legend: { orient: 'vertical', right: 10, top: 'center', textStyle: { color: '#7ec8ff', fontSize: 11 } },
      series: [{
        name: '客户分布',
        type: 'pie',
        radius: ['50%', '75%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: { borderRadius: 8, borderColor: '#0a1628', borderWidth: 2 },
        label: { show: false },
        emphasis: { label: { show: true, fontSize: 14, fontWeight: 'bold', color: '#fff' } },
        labelLine: { show: false },
        data: pieData,
        color: ['#00d4ff', '#00ff88', '#ffaa00', '#a855f7', '#ff4757']
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, custDist])

  // 订单分布柱状图
  useEffect(() => {
    if (!chartOrderRef.current || loading) return
    const chart = echarts.init(chartOrderRef.current)
    const x = orderDist.xlist || []
    const y = orderDist.ylist || []
    chart.setOption({
      tooltip: { trigger: 'axis', backgroundColor: 'rgba(0,0,0,0.8)', borderColor: '#ffaa00', textStyle: { color: '#fff' } },
      grid: { left: 50, right: 20, top: 20, bottom: 40 },
      xAxis: { type: 'category', data: x, axisLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff', fontSize: 10, rotate: 20 } },
      yAxis: { type: 'value', axisLine: { lineStyle: { color: '#1e3a5f' } }, splitLine: { lineStyle: { color: '#1e3a5f' } }, axisLabel: { color: '#7ec8ff' } },
      series: [{
        name: '订单分布',
        type: 'bar',
        data: y,
        barWidth: '50%',
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: COLORS.warning },
            { offset: 1, color: '#cc7700' }
          ]),
          borderRadius: [4, 4, 0, 0]
        }
      }]
    })
    const resize = () => chart.resize()
    window.addEventListener('resize', resize)
    return () => { window.removeEventListener('resize', resize); chart.dispose() }
  }, [loading, orderDist])

  const formatTime = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  return (
    <ScreenWrap>
      {/* 头部 */}
      <header className="screen-header">
        <div className="header-left">
          <span className="logo">芯化和云</span>
          <span className="subtitle">数据可视化大屏</span>
        </div>
        <div className="header-center">
          <h1>企业经营数据大屏</h1>
        </div>
        <div className="header-right">
          <span className="time">{formatTime(currentTime)}</span>
        </div>
      </header>

      {/* 核心指标 */}
      <div className="kpi-row">
        <div className="kpi-item">
          <div className="kpi-icon icon-1">🏢</div>
          <div className="kpi-content">
            <div className="kpi-value">{coreData.enterTotal || '-'}</div>
            <div className="kpi-label">平台企业总数</div>
          </div>
        </div>
        <div className="kpi-item">
          <div className="kpi-icon icon-2">💰</div>
          <div className="kpi-content">
            <div className="kpi-value">{coreData.gmvTotal || '-'}</div>
            <div className="kpi-label">平台 GMV 总量</div>
          </div>
        </div>
        <div className="kpi-item">
          <div className="kpi-icon icon-3">📊</div>
          <div className="kpi-content">
            <div className="kpi-value">{coreData.tradeTotal || '-'}</div>
            <div className="kpi-label">平台交易额总量</div>
          </div>
        </div>
      </div>

      {/* 图表区域 */}
      <div className="charts-container">
        {/* 左侧 */}
        <div className="charts-left">
          <div className="chart-box">
            <div className="chart-title">
              <span className="title-icon">📈</span>
              月度 GMV 曲线
            </div>
            <div ref={chartGmvRef} className="chart-content" />
          </div>
          <div className="chart-box">
            <div className="chart-title">
              <span className="title-icon">👥</span>
              月度客户数
            </div>
            <div ref={chartCustRef} className="chart-content" />
          </div>
          <div className="chart-box">
            <div className="chart-title">
              <span className="title-icon">🗺️</span>
              各省用户行为分布
            </div>
            <div ref={chartQuantityRef} className="chart-content" />
          </div>
        </div>

        {/* 中间 */}
        <div className="charts-center">
          <div className="chart-box box-large">
            <div className="chart-title">
              <span className="title-icon">🏆</span>
              商品交易额 Top10
            </div>
            <div ref={chartTradeTopRef} className="chart-content" />
          </div>
          <div className="chart-row">
            <div className="chart-box box-half">
              <div className="chart-title">
                <span className="title-icon">📦</span>
                订单区域分布
              </div>
              <div ref={chartRegionRef} className="chart-content" />
            </div>
            <div className="chart-box box-half">
              <div className="chart-title">
                <span className="title-icon">📈</span>
                累计交易额增长
              </div>
              <div ref={chartCumulativeRef} className="chart-content" />
            </div>
          </div>
        </div>

        {/* 右侧 */}
        <div className="charts-right">
          <div className="chart-box">
            <div className="chart-title">
              <span className="title-icon">🥧</span>
              订单状态分布
            </div>
            <div ref={chartPieRef} className="chart-content" />
          </div>
          <div className="chart-box">
            <div className="chart-title">
              <span className="title-icon">🎯</span>
              客户类型分布
            </div>
            <div ref={chartCustDistRef} className="chart-content" />
          </div>
          <div className="chart-box">
            <div className="chart-title">
              <span className="title-icon">📋</span>
              订单分布
            </div>
            <div ref={chartOrderRef} className="chart-content" />
          </div>
        </div>
      </div>
    </ScreenWrap>
  )
}

export default DataScreen