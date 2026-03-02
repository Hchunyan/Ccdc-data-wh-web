import styled from 'styled-components'
import logo from './../../assets/logo.png';

export const LayoutStyle = styled('div')`
  width: 100vw;
  min-height: 100vh;
  display: flex;
  .menu{
      /* width: 200px; */
    /* overflow-y: hidden; */
    .logo{
      height: 1rem;
      font-size: 24px;
      line-height: 1rem;
      text-align: center;
      border-bottom: 0.01rem solid #eee;
      background-position: center center;
      background-size: 50%;
      img{
       width:40px;
      }
    }
    .ant-menu-inline{
      width: 200px;
    }
  }
  .content{
    background: #F0F2F5;
    flex: 1;
    display: flex;
    flex-direction: column;
    width:calc(100% - 200px);
    .header{
      height: 1rem;
      border-bottom: 0.01rem solid #eee;
    }
    .main{
      padding: 0.15rem;
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      .ant-breadcrumb{
        padding: 0 20px;
        background: #fff;
        height: 1rem;
        line-height: 1rem;
      }
      .ant-layout-content{
        margin-top: 0.1rem;
        flex-grow: 1;
      }
    }
  }
`