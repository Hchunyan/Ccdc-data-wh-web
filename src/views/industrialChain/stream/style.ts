import styled from 'styled-components'
export const OrderManagementStyle = styled.div`
  .TeamManagementOverview{
    padding:0 0px;
    padding-bottom: 20px;
    position: relative;
    background: #fff;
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
    .ant-card-head-title {
    padding: 9px 0;
    font-size: 22px;
    }
    .product{
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    -webkit-line-clamp: 2;
    text-overflow: ellipsis;
    }
}
`
export const DesignatedStyle = styled.div`
  .designatedBox{
    margin-top: 24px;
    display: flex;
  }
  .CheckboxLeft{
    margin-top: 16px;
    height:300px;
    max-height:300px;
    overflow-y: auto;
    overflow-x: hidden;
  }
  .designatedCheckboxAll{
    min-height: 350px;
    height:350px;
    max-height:350px;
    overflow-y: auto;
  }
  .Checkboxbig{
    display: flex;
    line-height: 40px;
    height: 40px;
    position: relative;
  }
  .LabRight img{
    margin-right: 8px;
    margin-bottom: 3px;
  }
  .LabRight span{
    line-height: 16px;
    color: #333;
  }
  .LabRight{
    position: absolute;
    right: 0;
    cursor: pointer;
    /* display: none; */
  }
  .CheckboxDowCheck{
    position: absolute;
    right: 0;
    top: 38px;
    background: #FFFFFF;
    box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.1);
    padding:0 16px;
    display: none;
    z-index: 9;
  }
  .Checkboxbig:active .CheckboxDowCheck{
    display: block;
  }
  .Checkboxbig:hover .LabRight{
    display: inline-block;
    margin-left: auto;
  }
  .ant-checkbox-group-item {
      width: 100%;
      line-height: 40px;
      height: 40px;
    }
  .designatedLeft{
    /* border-right: 1px solid #E9E9E9; */
    margin-right: 24px;
  }
  .ant-divider-horizontal{
    margin-bottom: 0px;
  }
  .designatedPersonnel{
    padding: 8px;
    font-family: "Microsoft YaHei";
    font-size: 12px;
    font-weight: normal;
    line-height: normal;
    letter-spacing: 0em;
    color: #333333;
    background: #F1F6FF;
    border-radius: 4px;
    width: 100%;
    span{
      color:#0055FF;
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
export const AddProductStyle = styled.div`
 .box {
    display: flex;
    justify-content: space-between;
  }
  background: #fff;
  padding: 20px;
  position: relative;
  .ant-card-head-title{
  padding-bottom:9px;
  }
  .ant-card-body{
  padding:14px;
  }
  .productName  {
    font-weight: 700;
    font-size: 26px;
    color: #303133;
    line-height: 32px;
    text-align: left;
    font-style: normal;
    cursor: pointer;
    margin-bottom: 20px;
    margin-top:10px;
}
  .ant-typography .labLeft{
    
    line-height: 14px;
    text-align: left;
    font-style: normal;
    display: inline-block;
    }
    .productName :hover {
    color: #246df4;
    }
  .ant-form-item-label > label {
    width: 80px;
    text-align: right;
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
    .bigboxheight{
    /* max-height: 300px;
    overflow-y: auto; */
     width: 500px; 
    flex: 1;
  }
  .displayFlex{
    display: flex
  }
.col {
    position: relative;
    width: 120px;
  }

.item {
    display: inline-block;
    width: 120px;
    padding: 5px;
    box-sizing: border-box;
    background: #a2defa;
    margin-bottom: 5px;
    text-align: left;
    font-size: 12px;
    height: 28px;
    position: relative;
    color: #fff;
    cursor: default ;
    z-index: 2;
     cursor: pointer;
  }
.buleBack{
    /* background: #81d3f8; */
    background: #fff;
    font-size: 12px;
    /* color: #fff; */
    position: absolute;
    right: 0;
    bottom: 0;
    height: 28px;
    width: 32px;
    text-align: center;
    line-height: 28px;
    border: 1px solid #a2defa;
    color: #a2defa;
  }
  .specsDescColor{
    color: #333;
  }
.mid {
    flex: 1;
    text-align: center;
  }

.line-box {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 10;
  }
.productVOName{
    overflow: hidden; //超出的文本隐藏
    text-overflow: ellipsis; //溢出用省略号显示
    white-space: nowrap;  // 默认不换行；
    display: inline-block;
    width: 80px;
  }
.leftSide{
    position: relative;
    /* left: -190px; */
  }
.CanpositionBox{
    display: flex;
  }
`
export const CanvasLineStyle = styled.div`
  .box {
    display: flex;
    justify-content: space-between;
  }
    .ant-card-body{
    padding-top:5px;
    }
    .productitle{
    margin-bottom:5px;
    }
  .ProductBox{
    border:1px solid #d9d9d9;
    margin-left: 20px;
    margin-bottom: 10px;
    padding: 20px;
    width: 97%;
  }
  .titleProduct span{
    display: inline-block;
    width: 60px;
    font-size: 14px;
    color: #666;
    margin-bottom: 10px;
  }
  .ProductBox h2{
    margin-bottom: 10px;
    cursor: pointer;
    width: 70%;
    white-space: nowrap; 
    overflow: hidden; 
    text-overflow: ellipsis;
  }

  .titleProduct p{
    margin-bottom: 10px;
    cursor: pointer;
    white-space: nowrap; 
    overflow: hidden; 
    text-overflow: ellipsis;
  }
  .BtnRightPro{
    margin-left: auto;
    Button{
      margin-left: 20px;
      cursor: pointer;
    }
  }
  /* 外部CSS类 */
.custom-checkbox-size {
  margin-top: -3px;
  .ant-checkbox-inner {
    width: 20px; /* 调整选框的宽度 */
    height: 20px; /* 调整选框的高度 */
  }
  
  .ant-checkbox-checkmark {
    width: 20px; /* 调整选中标记的宽度 */
    height: 20px; /* 调整选中标记的高度 */
  }
  .ant-checkbox-inner::after{
    width: 8px; /* 调整选中标记的宽度 */
    height: 14px; /* 调整选中标记的高度 */
  }
}

.bigboxheight{
    /* max-height: 300px;
    overflow-y: auto; */
     width: 500px; 
    flex: 1;
  }
  .displayFlex{
    display: flex
  }
.col {
    position: relative;
    width: 120px;
  }

.item {
    display: inline-block;
    width: 120px;
    padding: 5px;
    box-sizing: border-box;
    background: #a2defa;
    margin-bottom: 5px;
    text-align: left;
    font-size: 12px;
    height: 28px;
    position: relative;
    color: #fff;
    cursor: default ;
    z-index: 2;
     cursor: pointer;
  }
.buleBack{
    /* background: #81d3f8; */
    background: #fff;
    font-size: 12px;
    /* color: #fff; */
    position: absolute;
    right: 0;
    bottom: 0;
    height: 28px;
    width: 32px;
    text-align: center;
    line-height: 28px;
    border: 1px solid #a2defa;
    color: #a2defa;
  }
  .specsDescColor{
    color: #333;
  }
.mid {
    flex: 1;
    text-align: center;
  }

.line-box {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 10;
  }
.productVOName{
    overflow: hidden; //超出的文本隐藏
    text-overflow: ellipsis; //溢出用省略号显示
    white-space: nowrap;  // 默认不换行；
    display: inline-block;
    width: 80px;
  }
.leftSide{
    position: relative;
    /* left: -190px; */
  }
.CanpositionBox{
    display: flex;
  }
`
export const OrderManagementTableStyle = styled.div`
  margin-top: 5px;
  .RealTimeListqueryFromTable{
    padding: 20px;
    background: #fff;
  }
  .RealTimeListqueryFrom{
      background: #fff;
      padding: 0 0px 10px 20px;
  }
    .choxSeleBox{
    display: flex;
    width: 100%;
    line-height: 32px;
    padding: 10px 18px;
    background: #f2f2f2;
    margin-bottom: 20px;
  }
  .eleExport{
    line-height: 32px;
    position: relative;
    display: inline-block;
    font-weight: 400;
    height: 32px;
    white-space: nowrap;
    text-align: center;
    background-image: none;
    border: 1px solid #1890ff;
    box-shadow: 0 2px 0 rgba(0, 0, 0, 0.015);
    color: #1890ff;
    width: 80px;
    cursor: pointer;
    border-radius: 4px;
    margin-left: 50px;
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
