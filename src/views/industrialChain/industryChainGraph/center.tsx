import React, { useEffect, useRef, useState } from 'react'
import { Button, Cascader, Tooltip, Space, Carousel, Input, message } from 'antd';
import * as echarts from 'echarts';
// import {
//   init,
//   registerMap,
// } from 'echarts';
import {
  DownOutlined,
  CloseOutlined,
  SearchOutlined
} from '@ant-design/icons';
import { data } from 'browserslist';
import { IndustryChainGraphStyle } from './style'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from 'store'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { apiSelectChainTree } from 'api'
import { setBreadcrumbState } from 'store/slice/title';
import { FallbackLoadingStyle } from 'components/loading/style';
import { } from 'api'
const PageChainGraph = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice);
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList);
  const [searchParams] = useSearchParams();
  let myChart: any = null;
  let typeListMap: any = [];
  const [chainList, setChainList] = useState([]);
  const [selectHotChainList, setSelectHotChainList] = useState([]);
  const [productList1, setProductList1] = useState([]);
  const [productList2, setProductList2] = useState([]);
  const echartsRef = useRef<HTMLDivElement>(null);
  const userInfoData = JSON.parse(localStorage.getItem('userInfoData'));
  const [selectChainMapList, setSelectChainMapList] = useState<any>([]);
  const [selectChainMapNameList, setSelectChainMapNameList] = useState([]);
  const [searchchainModel, setSearchchainModel] = useState(false);
  const [queryChain, setQueryChain] = useState('');
  const [searchChainList, setSearchChainList] = useState([]);
  const [primaryqueryChain, setPrimaryqueryChain] = useState('');
  const [chainId, setChainId] = useState('');
  let id = searchParams && searchParams.get('id') ? searchParams.get('id').toString() : '';
  // const [queryChaincode, setQueryChaincode] = useState(code);
  const [planetRotation, setPlanetRotation] = useState<any>(true);
  const [searchData, setSearchData] = useState<any>();

  let colors = ["#9C27B0", "#FF4081"];
  const DetailsMember = (record) => {
    navigate(`/industry?id=${record.id}&classifyName=${record.classifyName}`);
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: ' 产业链 / 产业链图谱' }))
  }
  let bgColor = '#fffcf9'
  let canDraggable = false;
  // myChart.setOption(option)
  const [publicIp, setPublicIp] = useState('');
  const token = localStorage.getItem('token');
  let data: any = [];
  let option: any = {
    // backgroundColor: "#02246d",
    tooltip: {
      trigger: "item",
      triggerOn: "mousemove",
    },
    textStyle: {
      fontSize: 18
    },
    series: [
      {
        type: "tree",
        data: data,
        top: "1%",
        left: "14%",
        bottom: "1%",
        right: "20%",
        symbolSize: 14,
        fontSize: 18,
        roam: true, // 开始鼠标缩放和平移漫游
        label: {
          position: "left",
          verticalAlign: "middle",
          align: "right",
          fontSize: 18,
          normal: {
            formatter: function (params) {
              // 假设我们设置最大宽度为50，超过则截取并添加省略号
              var maxWidth = 50;
              var text = params.name;
              if (params.name.length * 10 > maxWidth) {
                text = params.name.slice(0, Math.floor(maxWidth / 10)) + '...';
              }
              return text;
            }
          }
        },
        leaves: {
          label: {
            position: "right",
            verticalAlign: "middle",
            align: "left",
            fontSize: 18,
          },
        },
        emphasis: {
          // focus: "descendant",
        },
        expandAndCollapse: true,
        animationDuration: 550,
        animationDurationUpdate: 750,
      },
    ],
  }
  // let option: any = {
  //   // backgroundColor: "#02246d",
  //   tooltip: {
  //     trigger: "item",
  //     formatter: "{b}",
  //   },
  //   series: [
  //     {
  //       type: "tree",
  //       name: "产业链分类",
  //       data: data,
  //       top: "1%",
  //       right: "50%",
  //       symbolSize: 1,
  //       initialTreeDepth: 10,
  //       roam: true, // 开始鼠标缩放和平移漫游
  //       label: {
  //         normal: {
  //           position: "center",
  //           verticalAlign: "middle",
  //           align: "left",
  //           backgroundColor: "#7049f0",
  //           color: "#fff",
  //           padding: 3,
  //           formatter: ["{box|{b}}"].join("\n"),
  //           rich: {
  //             box: {
  //               height: 30,
  //               color: "#fff",
  //               padding: [0, 5],
  //               align: "center",
  //             },
  //           },
  //         },
  //       },
  //       leaves: {
  //         label: {
  //           normal: {
  //             position: "center",
  //             verticalAlign: "middle",
  //             align: "left",
  //             backgroundColor: "#c44eff",
  //             formatter: ["{box|{b}}"].join("\n"),
  //             rich: {
  //               box: {
  //                 height: 18,
  //                 color: "#fff",
  //                 padding: [0, 5],
  //                 align: "center",
  //               },
  //             },
  //           },
  //         },
  //       },
  //       expandAndCollapse: true,
  //       animationDuration: 550,
  //       animationDurationUpdate: 750,
  //     },
  //   ],
  // };
  const getSelectChainMapFun = () => {
    var myChart = echarts.init(document.getElementById('main'));
    myChart.showLoading();

    myChart.hideLoading();
    try {
      apiSelectChainTree({ id: id }).then(res => {
        // data = res;
        option.series[0].data = res;
        let dataList = res;
        var toTreeCount = (dataList = [], countField = 'count') => dataList.reduce((total, cur) => (total + (cur[countField] = toTreeCount(cur.children || [], countField))), data.length);
        console.log(toTreeCount(dataList, 'childCount'), dataList);
        let dataNum = toTreeCount(dataList, 'childCount');
        if (dataNum > 20) {
          myChart.getDom().style.height = Number(20 * dataNum) + 'px';
        }
        myChart.resize();
        myChart.setOption(option);
      })
    } catch (error) {
    }

    // myChart.on("legendselectchanged", function (params) {
    //   // 获取点击图例的选中状态
    //   var isSelected = params.selected[params.name];
    //   // 在控制台中打印
    //   console.log((isSelected ? "选中了" : "取消选中了") + "图例" + params.name);
    //   // 打印所有图例的状态
    //   console.log(params.selected);
    // });
  }
  useEffect(() => {
    getSelectChainMapFun();
    // getSelectSaasEnterHotInfo();
  }, [])
  useEffect(() => {
    // numb();
  })
  return (
    <IndustryChainGraphStyle>
      <div id="main" style={{ width: '90%', height: '700px' }}></div>
    </IndustryChainGraphStyle >
  )
}

export default PageChainGraph;
