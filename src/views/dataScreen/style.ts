import styled from 'styled-components'

export const ScreenWrap = styled.div`
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #0a1628 0%, #0d2137 50%, #0a1628 100%);
  padding: 0;
  overflow-x: hidden;
  font-family: 'PingFang SC', 'Microsoft YaHei', sans-serif;

  /* 头部 */
  .screen-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 24px;
    background: linear-gradient(180deg, rgba(0, 212, 255, 0.1) 0%, transparent 100%);
    border-bottom: 1px solid rgba(0, 212, 255, 0.2);
    position: relative;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 1px;
      background: linear-gradient(90deg, transparent, #00d4ff, transparent);
    }

    .header-left {
      display: flex;
      align-items: baseline;
      gap: 12px;
      
      .logo {
        font-size: 22px;
        font-weight: 700;
        background: linear-gradient(90deg, #00d4ff, #00ff88);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        letter-spacing: 2px;
      }
      
      .subtitle {
        font-size: 13px;
        color: #7ec8ff;
        padding-left: 12px;
        border-left: 2px solid #00d4ff;
      }
    }

    .header-center {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      
      h1 {
        font-size: 26px;
        font-weight: 600;
        color: #fff;
        margin: 0;
        letter-spacing: 6px;
        text-shadow: 0 0 20px rgba(0, 212, 255, 0.5);
        
        &::before, &::after {
          content: '';
          display: inline-block;
          width: 40px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00d4ff);
          vertical-align: middle;
          margin: 0 16px;
        }
        
        &::after {
          background: linear-gradient(90deg, #00d4ff, transparent);
        }
      }
    }

    .header-right {
      .time {
        font-size: 16px;
        color: #00d4ff;
        font-family: 'Orbitron', 'Consolas', monospace;
        letter-spacing: 1px;
      }
    }
  }

  /* KPI 指标 */
  .kpi-row {
    display: flex;
    justify-content: center;
    gap: 40px;
    padding: 24px;
    
    .kpi-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 20px 32px;
      background: linear-gradient(135deg, rgba(0, 212, 255, 0.08) 0%, rgba(0, 255, 136, 0.04) 100%);
      border: 1px solid rgba(0, 212, 255, 0.2);
      border-radius: 12px;
      min-width: 240px;
      position: relative;
      overflow: hidden;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, #00d4ff, #00ff88);
      }
      
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at top left, rgba(0, 212, 255, 0.1), transparent 50%);
        pointer-events: none;
      }

      .kpi-icon {
        width: 56px;
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        border-radius: 12px;
        background: rgba(0, 212, 255, 0.1);
        border: 1px solid rgba(0, 212, 255, 0.3);
      }

      .kpi-content {
        .kpi-value {
          font-size: 28px;
          font-weight: 700;
          color: #00d4ff;
          line-height: 1.2;
          text-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
        }
        
        .kpi-label {
          font-size: 13px;
          color: #7ec8ff;
          margin-top: 4px;
        }
      }

      &:nth-child(2) {
        &::before {
          background: linear-gradient(90deg, #00ff88, #00d4ff);
        }
        .kpi-icon {
          background: rgba(0, 255, 136, 0.1);
          border-color: rgba(0, 255, 136, 0.3);
        }
        .kpi-value { color: #00ff88; text-shadow: 0 0 10px rgba(0, 255, 136, 0.3); }
      }

      &:nth-child(3) {
        &::before {
          background: linear-gradient(90deg, #ffaa00, #ff6600);
        }
        .kpi-icon {
          background: rgba(255, 170, 0, 0.1);
          border-color: rgba(255, 170, 0, 0.3);
        }
        .kpi-value { color: #ffaa00; text-shadow: 0 0 10px rgba(255, 170, 0, 0.3); }
      }
    }
  }

  /* 图表容器 */
  .charts-container {
    display: flex;
    gap: 16px;
    padding: 0 16px 16px;
    min-height: calc(100vh - 180px);
  }

  .charts-left, .charts-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 320px;
  }

  .charts-center {
    flex: 1.5;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .chart-row {
    display: flex;
    gap: 16px;
  }

  /* 图表盒子 */
  .chart-box {
    flex: 1;
    background: linear-gradient(135deg, rgba(13, 33, 55, 0.9) 0%, rgba(10, 22, 40, 0.95) 100%);
    border: 1px solid rgba(0, 212, 255, 0.15);
    border-radius: 8px;
    overflow: hidden;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(0, 212, 255, 0.5), transparent);
    }

    .chart-title {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: rgba(0, 212, 255, 0.05);
      border-bottom: 1px solid rgba(0, 212, 255, 0.1);
      font-size: 14px;
      font-weight: 500;
      color: #fff;

      .title-icon {
        font-size: 16px;
      }
    }

    .chart-content {
      width: 100%;
      height: 220px;
      padding: 8px;
    }

    &.box-large {
      .chart-content {
        height: 280px;
      }
    }

    &.box-half {
      flex: 1;
      .chart-content {
        height: 200px;
      }
    }
  }

  /* 响应式 */
  @media (max-width: 1400px) {
    .charts-container {
      flex-direction: column;
    }
    
    .charts-left, .charts-center, .charts-right {
      flex: none;
      width: 100%;
    }
    
    .kpi-row {
      flex-wrap: wrap;
      gap: 16px;
      
      .kpi-item {
        min-width: 200px;
        flex: 1;
      }
    }
  }

  @media (max-width: 768px) {
    .screen-header {
      flex-direction: column;
      gap: 12px;
      
      .header-center {
        position: relative;
        left: 0;
        transform: none;
        
        h1 {
          font-size: 20px;
          letter-spacing: 4px;
          
          &::before, &::after {
            display: none;
          }
        }
      }
    }
    
    .kpi-row {
      flex-direction: column;
      align-items: center;
      
      .kpi-item {
        width: 100%;
        max-width: 300px;
      }
    }
    
    .chart-row {
      flex-direction: column;
    }
  }
`