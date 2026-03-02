import { Layout } from 'antd'
import styled from 'styled-components'
const { Header } = Layout

export const HeaderStyle = styled(Header)`
  background: #fff;
  height: 1rem;
  line-height: 1rem;
  padding: 0 20px;
  .ant-menu-dark.ant-menu-horizontal > .ant-menu-item:hover{
    color: #fff;
  }
  .ant-menu.ant-menu-dark .ant-menu-item-selected, .ant-menu-submenu-popup.ant-menu-dark .ant-menu-item-selected{
    background-color: #fff;
    font-weight: bold;
    color: #1890ff!important;
    border-bottom: 1px solid #1890ff;
  }
  .ant-menu.ant-menu-dark, .ant-menu-dark .ant-menu-sub, .ant-menu.ant-menu-dark .ant-menu-sub{
    color:#333;
    background: #fff;
  }
  .ant-menu-dark .ant-menu-item, .ant-menu-dark .ant-menu-item-group-title, .ant-menu-dark .ant-menu-item > a, .ant-menu-dark .ant-menu-item > span > a{
    color: rgba(0, 0, 0, 0.65);
  }
  .headerMain {
  display: flex;
  align-items: center;
  position: relative;
  justify-content: flex-end;
}

.dropdownMain {
  display: flex;
  align-items: center; /* Center the items vertically */
}

.bgimg {
  width: 20px; /* Adjust size as needed */
  margin-right: 18px; /* Space between icon and username */
  margin-bottom:2px;
}

.userName {
  white-space: nowrap; /* Prevent wrapping of the username */
  overflow: hidden; /* Hide overflow */
  text-overflow: ellipsis; /* Add ellipsis for long names */
}

.headerCenterRight {
  display: flex;
  align-items: center; /* Center items in this dropdown */
  cursor: pointer;
   margin-right: 10px;
}
  }
   
`