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
    padding: 20px 0;
    background: #fff;
    max-width: 100%;
    width: 100%; 
    .mt-10{
      margin: 0 20px;
    }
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
export const AddInquiryStyle = styled.div`
   background: #fff;
  padding: 20px;
  position: relative;
  .ant-form-item-label > label {
    text-align: right;
  }
  .labelRadio{
  .ant-form-item-label  {
      white-space: normal;
    line-height: 1.5; 
  }
  }
  .ant-form-item{
    margin-bottom: 10px;
    line-height: 24px;
  }
  .detailsProductBox .ant-form-item{
    margin-bottom: 0px;
  }
  .BottomFooter{
    text-align: center;
    Button{
      margin:0 10px ;
    }
  }
  .specificationsBox{
    display: flex;
    margin-bottom: 10px;
  }
  .AddGuige{
    border: 1px solid #d9d9d9;
    padding:4px 10px;
    cursor: pointer;
    width: 130px;
  }
  .displayFlex{
    display: flex;
  }
  .CloseStyle{
    position: absolute;
    top:-5px;
    right: 5px;
    cursor: pointer;
  }
  .CloseStylename{
    position: absolute;
    top:-10px;
    right: 5px;
    cursor: pointer;
  }
  .TableBIg{
    border-top:1px solid #d9d9d9;
    border-left:1px solid #d9d9d9;
  }
  .ListItem{
    line-height: 40px;
    width: 50%;
    padding-left: 10px;
    border-right:1px solid #d9d9d9;
    border-bottom:1px solid #d9d9d9;
  }
`
