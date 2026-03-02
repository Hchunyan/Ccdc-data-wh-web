import styled from 'styled-components'

export const OverviewWrap = styled.div`
  background: #fafafa;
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

  .chart-card {
    margin-bottom: 20px;
    border-radius: 8px;
    box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    background: #fff;
    .ant-card-head {
      font-weight: 600;
      color: #1a1a2e;
    }
    .chart-container {
      width: 100%;
      height: 300px;
    }
  }
`
