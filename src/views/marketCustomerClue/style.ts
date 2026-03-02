import styled from 'styled-components'
export const MemberManagementStyle = styled.div`
  .TeamManagementOverview{
    padding:0 0px;
    padding-bottom: 20px;
    position: relative;
    .header-btn{
      position: absolute;
      right: 20px;
      top: -53px;
    }
    .RealTimeH4{
      font-size:18px;
      line-height: 30px;
      margin-bottom: 0;
      padding-top: 20px;
    }
    .RealTimeP{
      width: 100%;
      border-bottom: 1px solid #eee;
      padding-bottom: 10px;
    }
  }
`

export const TeamManagementQueryStyle = styled.div`
  .realTimequeryFrom {
    display: flex;
    padding-top: 20px;
  }
  .timeRight{
    margin-right: 20px;
  }

`
export const MemberManagementTableStyle = styled.div`
  margin-top: 5px;
  .RealTimeListqueryFromTable{
    padding: 20px;
    background: #fff;
  }
    /* 表头样式 */
.custom-table .ant-table-thead > tr > th {
  height: 5px; /* 设置表头高度 */
  line-height: 10px; /* 确保文字垂直居中 */
  text-align: center; /* 可选：文字居中 */
}

/* 防止文字溢出，显示省略号 */
.custom-table .ant-table-thead > tr > th .ant-table-column-title {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 表格内容的可选样式（可根据需求调整） */
.custom-table .ant-table-tbody > tr > td {
  text-align: center; /* 单元格文字居中 */
  padding: 16px; /* 内容内边距 */
}

  .RealTimeListqueryFrom{
      background: #fff;
      padding: 0 0px 10px 20px;
  }
  .RealTimeListqueryFrom .ant-form .ant-form-item{
    padding-left: 0px;
    margin-bottom: 10px;
  }
  .RealTimeListqueryFrom .ant-form{
    width: 100%;
  }
  .queryBtnRight{
    margin-right: 10px;
  } 
  .RealTimeListqueryFrom {
    display: flex;
    padding-top: 20px;
    margin-bottom: 10px;
  }
  .ListBigback{
    margin-bottom: 10px;
  }
  .timeRight{
    margin-right: 20px;
  }
  .ListBigback{
    margin-bottom: 10px;
  }
  .iconBox{
    text-align: center;
    background: #81d3f8;
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    .imgbig{
      width: 40px;
      height: 40px;
      display: inline-block;
      margin-bottom: 10px;
    }
  }
  .colorBack2{
    background: #70b603;
  }
  .colorBack3{
    background: #02a7f0;
  }
  .colorBack4{
    background: #8080ff;
  }
  .colorBack5{
    background: #facd91;
  }
  .itemBox{
      text-align: left;
      background-color: rgb(236 246 251);
      div{
        margin: 40px 20px;
        h6{
          font-size: 14px;
          color: #333333;
          font-weight: 700;
        }
      }
    }
`
