import styled from 'styled-components'

export const DashboardWrap = styled.div`
  background: linear-gradient(180deg, #f0f5ff 0%, #fff 24%);
  min-height: 100%;
  padding: 16px;

  .page-title {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a2e;
    margin-bottom: 4px;
  }
  .page-desc {
    color: #666;
    font-size: 13px;
    margin-bottom: 20px;
  }

  .kpi-row {
    margin-bottom: 20px;
    .ant-card {
      border-radius: 8px;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    .kpi-value {
      font-size: 26px;
      font-weight: 600;
      color: #1890ff;
    }
    .kpi-label {
      color: #666;
      font-size: 13px;
      margin-top: 4px;
    }
  }

  .chart-card {
    margin-bottom: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    .ant-card-head {
      font-weight: 600;
      color: #1a1a2e;
    }
    .chart-container {
      width: 100%;
      height: 320px;
    }
  }
`
