import React, { useEffect, useState } from 'react'
import { Layout, Menu, Button } from 'antd'
import { MenuStyleNew } from './style';
import {
  PropertySafetyOutlined,
  PayCircleOutlined,
  FileUnknownOutlined,
  UserOutlined,
  DotChartOutlined,
  AppstoreOutlined,
  ContainerOutlined,
  DesktopOutlined,
  MailOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  PieChartOutlined,
  SettingOutlined,
  BarChartOutlined,
  ShopOutlined
} from '@ant-design/icons';
import { IMenuItem } from 'model';
import { useDispatch, useSelector } from 'react-redux';
import { setBreadcrumbState } from 'store/slice/title';
import { RootState } from 'store';
import { useNavigate } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { keyframes } from 'styled-components';
// type MenuItem = Required<MenuProps>['items'][number];
interface Props {
  menuList: Array<IMenuItem>
}

// function getItem(
//   label: React.ReactNode,
//   key: React.Key,
//   icon?: React.ReactNode,
//   children?: MenuItem[],
//   type?: 'group',
// ): MenuItem {
//   return {
//     key,
//     icon,
//     children,
//     label,
//     type,
//   } as MenuItem;
// }
// const items = [
//   {
//     label: '报表',
//     key: 'SubMenu',
//     icon: <BarChartOutlined />,
//     children: [
//       {
//         type: 'group',
//         label: '经营概览',
//         children: [
//           {
//             label: '实时概况',
//             key: 'realTimeOverview',
//             url: "/realTimeOverview"
//           },
//           {
//             label: '客户分析',
//             key: 'customerAnalysis',
//             url: "/customerAnalysis"
//           },
//           {
//             label: '收入分析',
//             key: 'incomeAnalysis',
//             url: "/incomeAnalysis"
//           }
//         ],
//       },
//       // {
//       //   type: 'group',
//       //   label: 'Item 2',
//       //   children: [
//       //     {
//       //       label: 'Option 3',
//       //       key: 'setting:3',
//       //     },
//       //     {
//       //       label: 'Option 4',
//       //       key: 'setting:4',
//       //     },
//       //   ],
//       // },
//     ],
//   },
// ];

const { SubMenu } = Menu;
const { Sider } = Layout
const MenuPage = (props: Props) => {
  const [collapsed, setCollapsed] = useState(false);
  const toggleCollapsed = () => {
    setCollapsed(!collapsed);
  };
  const dispatch = useDispatch()
  // const { menuList } = props
  const menuList = JSON.parse(localStorage.getItem('menuList'))
  const [defaultOpenKeys, setDefaultOpenKeys] = useState<string>('');
  const [defaultKeys, setDefaultKeys] = useState<string>('');
  const [openKeys, setOpenKeys] = useState<string>('');
  // const [collapsed, setCollapsed] = useState(false);
  const [selectedKeys, setSelectedKeys] = useState<any>();
  const iconfont = [<PropertySafetyOutlined />, <UserOutlined />, <DotChartOutlined />, <FileUnknownOutlined />, <PayCircleOutlined />, <BarChartOutlined />, <ShopOutlined />, <SettingOutlined />];
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  let navigator = useNavigate()
  useEffect(() => {
    const sessionSelectedKeys = localStorage.getItem('selectedKeys')
    console.log(localStorage.getItem('selectedKeys'), 'ARWREYT', menuList)
    setSelectedKeys(sessionSelectedKeys)
    // const sessionSelectedKeys = sessionStorage.getItem('selectedKeys')
    const sessionOpenKeys = sessionStorage.getItem('openKeys')
    if (menuList && !menuList.length) return
    if (sessionSelectedKeys) {
      setSelectedKeys(sessionSelectedKeys)
      setDefaultKeys(sessionSelectedKeys)
    } else {
      // setDefaultKeys(menuList[0].menuVOS[0].id)
      // setSelectedKeys(menuList[0].menuVOS[0].id)
    }
    if (sessionOpenKeys) {
      setOpenKeys(sessionOpenKeys)
      setDefaultOpenKeys(sessionOpenKeys)
    } else {
      // setOpenKeys(menuList[0].id)
      // setDefaultOpenKeys(menuList[0].id)
    }
    console.log(888, menuList);
    // }, [menuList]) 
  }, [])
  const onClick: MenuProps['onClick'] = (e) => {
    console.log('click', e);
    // localStorage.setItem('selectedKeys',e.key);
    // if(e.key){
    //   setSelectedKeys(e.key)
    // }
    // let lableTitle = ''
    // let lableTitle2 = ''
    // let lableTitle3 = ''
    // for (let i in items) {
    //   let list = items[i];
    //   lableTitle = list.label;
    //   // console.log(list,453456)
    //   for (let j in list.children) {
    //     let list2 = list.children[j];
    //     lableTitle2 = list2.label;
    //     for (let y in list2.children) {
    //       let list3 = list2.children[y];
    //       lableTitle3 = list3.label;
    //       if (list3.key === e.key) {
    //         navigator(list3.url);
    //         // console.log(list3.key,453456)
    //         dispatch(setBreadcrumbState({ title: lableTitle, menuName:lableTitle2+'/'+lableTitle3 }))
    //         break;
    //       }
    //     }

    //   }
    // }
  };
  const onMenuClick = (menu, child, name) => {
    console.log(menu, child);
    navigator(child.url);
    let txt: string = '';
    txt = menu.name + ' / ' + child.name
    setSelectedKeys(child.id)
    sessionStorage.setItem('selectedKeys', child.id);
    localStorage.setItem('selectedKeys', child.id);
    // dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: txt})) // 面包屑导航
    dispatch(setBreadcrumbState({ title: name, menuName: txt }))
  }

  const onTitleClick = (val) => {
    if (val.key === openKeys) {
      setOpenKeys('')
      sessionStorage.setItem('openKeys', '');
    } else {
      for (const iterator of menuList) {
        if (val.key === iterator.id) {
          setOpenKeys(val.key)
          sessionStorage.setItem('openKeys', val.key);
        }
      }
    }
  }
  return (
    <MenuStyleNew>
      <div>
        <div className='editionbottom'>
          <Button type="primary" className='MenuBtn' onClick={toggleCollapsed}>
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </Button>
        </div>
        {/* openKeys	当前展开的 SubMenu 菜单项 key 数组 */}
        {/* defaultOpenKeys	初始展开的 SubMenu 菜单项 key 数组 */}
        {/* defaultSelectedKeys	初始选中的菜单项 key 数组 */}
        {/* selectedKeys	当前选中的菜单项 key 数组 */}
        {/* <Menu
              defaultSelectedKeys={['realTimeOverview']}
              defaultOpenKeys={['SubMenu']}
              openKeys={['SubMenu']}
              selectedKeys={[selectedKeys]}
              mode="inline"
              inlineCollapsed={collapsed}
              items={items}
              onClick={onClick}
              className='MenuBox'
            >
            </Menu> */}
        {
          // defaultOpenKeys && defaultKeys ? (
          <Menu
            mode="inline"
            theme="light"
            inlineCollapsed={collapsed}
            defaultSelectedKeys={[defaultKeys]}
            defaultOpenKeys={[defaultOpenKeys]}
            openKeys={[openKeys]}
            selectedKeys={[selectedKeys]}
            style={{ height: '100%', borderRight: 0 }}
            className='MenuBox'
          >
            {menuList?.map((menu, index) =>
              menu.menuVOS ? (
                <SubMenu key={menu.id} icon={iconfont[index]} title={menu.name} onTitleClick={onTitleClick}>
                  {menu.menuVOS.map(child => (
                    child.menuVOS && child.menuVOS.length ? (
                      <Menu.ItemGroup key={child.id} title={child.name}>
                        {child.menuVOS?.map((menuchild, indexs) =>
                          (<Menu.Item key={menuchild.id} onClick={() => onMenuClick(child, menuchild, menu.name)}>{menuchild.name}</Menu.Item>))
                        }
                      </Menu.ItemGroup>
                    ) : (
                      <SubMenu key={child.id} title={child.name}>
                        {child.menuVOS?.map((menuchild, indexs) =>
                          (<Menu.Item key={menuchild.id} onClick={() => onMenuClick(child, menuchild, menu.name)}>{menuchild.name}</Menu.Item>))
                        }
                      </SubMenu>
                      //   <Menu.Item key={child.id} onClick={() => onMenuClick(menu, child)}>
                      //   {child.name}
                      // </Menu.Item>
                    )

                  ))}
                </SubMenu>
              ) : (
                <Menu.Item key={menu.id} onClick={() => onMenuClick(menu, menu, '')}>
                  {menu.name}
                </Menu.Item>
              )
            )}
          </Menu>
          // ): ''
        }
      </div>
    </MenuStyleNew>
  )
}

export default MenuPage;
