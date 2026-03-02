import { Layout } from 'antd'
import styled from 'styled-components'

const { Sider } = Layout;

export const MenuStyle = styled(Sider)`
  background: #fff;
  height: 100%;
  border-right: 1px solid #eee;
  overflow: hidden;
  width: 4rem!important;
  max-width: 4rem!important;
  
  .ant-menu-vertical .ant-menu-item::after, .ant-menu-vertical-left .ant-menu-item::after, .ant-menu-vertical-right .ant-menu-item::after, .ant-menu-inline .ant-menu-item::after{
    right: 1px;
  }
  .ant-layout-sider{
    width: 4rem!important;
    max-width: 4rem!important;
  }
`
export const MenuStyleNew = styled.div`
  .editionbottom{
    color: #fff;
    border-color: #1890ff;
    background: #1890ff;
    height: 32px;
    width: 100%;
    text-align: center;
    position: relative;
    .edition{
      line-height: 32px;
      height: 32px;
      text-align: center;
    }
    .MenuBtn{
      position: absolute;
      right: 0;
    }
  }

`