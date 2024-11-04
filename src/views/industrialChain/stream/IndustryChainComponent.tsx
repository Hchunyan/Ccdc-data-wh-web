import React, { useEffect, useState } from 'react';
import { Button, Row, Col, Spin, Card, Pagination } from 'antd';
import CanvasLine from './canvasLine.tsx'; // Adjust the import based on your component structure
import { useNavigate } from 'react-router-dom'
const IndustryChainComponent: React.FC = () => {
  const [pageData, setPageData] = useState<any[]>([
    {
      "id": "291669206717000046",
      "productName": "PX",
      "description": "\n对二甲苯（Paraxylene），是一种有机化合物，化学式为C8H10，是重要的芳烃化合物之一，常温下是具有芳香味的无色透明液体，不溶于水，可混溶于乙醇、乙醚、氯仿等多数有机溶剂，主要用作生产聚酯纤维和树脂、涂料、染料及农药的原料，也用作色谱分析标准物质和溶剂，也用于有机合成。2017年10月27日，世界卫生组织国际癌症研究机构公布的致癌物清单初步整理参考，二甲苯在3类致癌物清单中。\n[2] \n\n",
      "appearance": "无色透明液体",
      "purpose": "用于生产绦纶纤维、聚酯容器、涂料、染料等",
      "contactsVO": {
        "upList": [
          {
            "id": "291323958034200029",
            "name": "甲醇",
            "provideNum": 4288
          },
          {
            "id": "294979215127500186",
            "name": "二甲苯",
            "provideNum": 1430
          },
          {
            "id": "295161583516800193",
            "name": "甲苯",
            "provideNum": 1448
          },
          {
            "id": "304875182754000664",
            "name": "石脑油",
            "provideNum": 1182
          }
        ],
        "productVO": {
          "id": "291669206717000046",
          "name": "PX",
          "provideNum": 2
        },
        "downList": [
          {
            "id": "293378623554500119",
            "name": "PTA",
            "provideNum": 70
          }
        ]
      }
    },
    {
      "id": "293162032457800111",
      "productName": "PA",
      "description": "尼龙是美国杰出的科学家卡罗瑟斯（Carothers）及其领导下的一个科研小组研制出来的，是世界上出现的第一种合成纤维，尼龙是聚酰胺纤维（锦纶）的一种说法。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "291249260784300024",
            "name": "己二酸",
            "provideNum": 337
          },
          {
            "id": "297635412540100288",
            "name": "己内酰胺",
            "provideNum": 157
          }
        ],
        "productVO": {
          "id": "293162032457800111",
          "name": "PA",
          "provideNum": 568
        },
        "downList": [
          {
            "id": "298809218180100333",
            "name": "BOPA复合膜",
            "provideNum": 0
          },
          {
            "id": "298835857075100335",
            "name": "BOPA印刷膜",
            "provideNum": 0
          },
          {
            "id": "298822118587200334",
            "name": "BOPA同步膜",
            "provideNum": 0
          },
          {
            "id": "298848932560600336",
            "name": "涤锦复合丝",
            "provideNum": 0
          },
          {
            "id": "298876801138300338",
            "name": "锦纶长丝",
            "provideNum": 11
          },
          {
            "id": "298862984113100337",
            "name": "锦纶短纤",
            "provideNum": 0
          }
        ]
      }
    },
    {
      "id": "294835544834000179",
      "productName": "PS",
      "description": "聚苯乙烯（Polystyrene，缩写PS），是指由苯乙烯单体经自由基加聚反应合成的聚合物，化学式是(C8H8)n。它是一种无色透明的热塑性塑料，具有高于100℃的玻璃转化温度，因此经常被用来制作各种需要承受开水的温度的一次性容器，以及一次性泡沫饭盒等。2017年10月27日，世界卫生组织国际癌症研究机构公布的致癌物清单初步整理参考，聚苯乙烯在3类致癌物清单中。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "291185904701000022",
            "name": "苯乙烯",
            "provideNum": 493
          },
          {
            "id": "296045127748100228",
            "name": "丁二烯",
            "provideNum": 406
          }
        ],
        "productVO": {
          "id": "294835544834000179",
          "name": "PS",
          "provideNum": 83
        },
        "downList": []
      }
    },
    {
      "id": "294863041321200181",
      "productName": "AS",
      "description": "苯乙烯-丙烯腈共聚物（acrylonitrile-styrene copolymer，英文简称SAN），又称AS树脂，是无色透明的热塑性树脂，具有耐高温性、出色的光泽度和耐化学介质性，还有优良的硬度、刚性、尺寸稳定性和较高的承载能力，是以丙烯腈和苯乙烯为原料用悬浮法聚合而得到的，使用热引发剂引发亦可，也可采用乳液聚合法制得，由于该树脂固有的透明性，故用于制造透明塑料制品。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "291185904701000022",
            "name": "苯乙烯",
            "provideNum": 493
          },
          {
            "id": "296045127748100228",
            "name": "丁二烯",
            "provideNum": 406
          },
          {
            "id": "295836803475700219",
            "name": "丙烯腈",
            "provideNum": 163
          }
        ],
        "productVO": {
          "id": "294863041321200181",
          "name": "AS",
          "provideNum": 11
        },
        "downList": []
      }
    },
    {
      "id": "296193143345600234",
      "productName": "C5",
      "description": "碳五石油树脂，C5 petroleum resin，也称为C5石油树脂，是一种增粘树脂。作为增粘树脂已经占据重要地位，",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "304875182754000664",
            "name": "石脑油",
            "provideNum": 1182
          }
        ],
        "productVO": {
          "id": "296193143345600234",
          "name": "C5",
          "provideNum": 9
        },
        "downList": [
          {
            "id": "296203433077500235",
            "name": "异戊二烯",
            "provideNum": 33
          },
          {
            "id": "296231300162100236",
            "name": "间戊二烯",
            "provideNum": 5
          },
          {
            "id": "296248571253800237",
            "name": "双环戊二烯",
            "provideNum": 99
          },
          {
            "id": "296281027425500238",
            "name": "C5石油树脂",
            "provideNum": 9
          },
          {
            "id": "296293537183300239",
            "name": "戊二烯",
            "provideNum": 86
          },
          {
            "id": "295060970118200189",
            "name": "贸易汽油",
            "provideNum": 0
          }
        ]
      }
    },
    {
      "id": "296396474470400243",
      "productName": "C9",
      "description": "C9石油树脂是以裂解制乙烯装置的副产物C9馏分为主要原料，在催化剂存在下聚合，或将其与醛类、 芳烃、萜烯类化合物进行共聚合而制得的热塑性树脂。 它的分子质量一般小于 2 000，软化点小于 150 ℃，呈热塑性粘稠液体或固体。由于其软化点低、分子量比较小，一般不作为材料单独使用。由于 C9 石油树脂的结构中不含极性基团，具有良好的耐水性、 耐酸碱性、 耐候性和耐光老化性，在有机溶剂中的溶解性好，与其他树脂的相容性好，还具有脆性、 增粘性、 粘结性和可塑性，主要用于涂料、 橡胶助剂、 纸张添加剂、油墨和胶粘剂等领域，市场需求量大。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "304875182754000664",
            "name": "石脑油",
            "provideNum": 1182
          }
        ],
        "productVO": {
          "id": "296396474470400243",
          "name": "C9",
          "provideNum": 5
        },
        "downList": [
          {
            "id": "296404515750200244",
            "name": "混合芳烃",
            "provideNum": 70
          },
          {
            "id": "296419155524600245",
            "name": "C9石油树脂",
            "provideNum": 4
          },
          {
            "id": "292119183202700062",
            "name": "汽油调和原料",
            "provideNum": 0
          }
        ]
      }
    },
    {
      "id": "296621843413700253",
      "productName": "PE",
      "description": "聚乙烯（polyethylene ，简称PE）是乙烯经聚合制得的一种热塑性树脂。在工业上，也包括乙烯与少量α-烯烃的共聚物。聚乙烯无臭，无毒，手感似蜡，具有优良的耐低温性能（最低使用温度可达-100~-70°C），化学稳定性好，能耐大多数酸碱的侵蚀（不耐具有氧化性质的酸）。常温下不溶于一般溶剂，吸水性小，电绝缘性优良。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "291497648065600038",
            "name": "乙烯",
            "provideNum": 1250
          }
        ],
        "productVO": {
          "id": "296621843413700253",
          "name": "PE",
          "provideNum": 0
        },
        "downList": [
          {
            "id": "304035476150600622",
            "name": "PE手用缠绕膜",
            "provideNum": 0
          },
          {
            "id": "303964754241000617",
            "name": "双防膜",
            "provideNum": 0
          },
          {
            "id": "304003322783000620",
            "name": "地膜",
            "provideNum": 152
          },
          {
            "id": "294479525367400165",
            "name": "CPE",
            "provideNum": 54
          }
        ]
      }
    },
    {
      "id": "296635564241400254",
      "productName": "PP",
      "description": "聚丙烯（Polypropylene，简称PP）是一种半结晶的热塑性塑料。具有较高的耐冲击性，机械性质强韧，抗多种有机溶剂和酸碱腐蚀。在工业界有广泛的应用，包括包装材料和标签，纺织品（例如，绳，保暖内衣和地毯），文具，塑料部件和各种类型的可重复使用的容器，实验室中使用的热塑性聚合物设备，扬声器，汽车部件，和聚合物纸币，是平常常见的高分子材料之一。在2013年，聚丙烯全球市场约55万吨。 澳大利亚和加拿大的塑料钱币也使用聚丙烯制作。 ",
      "appearance": "无色、无臭、无毒、半透明固体物质",
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "291497648065600038",
            "name": "乙烯",
            "provideNum": 1250
          },
          {
            "id": "295800950663000218",
            "name": "均聚PP粒",
            "provideNum": 0
          },
          {
            "id": "319108445607401289",
            "name": "二氧化硅",
            "provideNum": 3412
          },
          {
            "id": "311726565516800940",
            "name": "抗氧剂1076",
            "provideNum": 34
          },
          {
            "id": "335411067066801882",
            "name": "亚甲基丙烯酸酯",
            "provideNum": 0
          },
          {
            "id": "291343748553500030",
            "name": "丙烯",
            "provideNum": 1380
          }
        ],
        "productVO": {
          "id": "296635564241400254",
          "name": "PP",
          "provideNum": 964
        },
        "downList": [
          {
            "id": "298760521058200329",
            "name": "BOPP光膜",
            "provideNum": 0
          },
          {
            "id": "304130256172600628",
            "name": "BOPP消光膜",
            "provideNum": 0
          },
          {
            "id": "304144972225800629",
            "name": "BOPP珠光膜",
            "provideNum": 0
          },
          {
            "id": "304116852770500627",
            "name": "BOPP热封膜",
            "provideNum": 0
          },
          {
            "id": "304084105738300625",
            "name": "CPP复合膜",
            "provideNum": 0
          },
          {
            "id": "304071102676200624",
            "name": "CPP蒸煮膜",
            "provideNum": 0
          },
          {
            "id": "304097062587100626",
            "name": "CPP镀铝基材",
            "provideNum": 0
          },
          {
            "id": "323715638364401525",
            "name": "电缆",
            "provideNum": 2553
          },
          {
            "id": "323840743416401530",
            "name": "电线",
            "provideNum": 2529
          }
        ]
      }
    },
    {
      "id": "297032363738600265",
      "productName": "PC",
      "description": "聚碳酸酯（英文简称PC），又称PC塑料；是分子链中含有碳酸酯基的高分子聚合物，根据酯基的结构可分为脂肪族、芳香族、脂肪族-芳香族等多种类型。其中由于脂肪族和脂肪族-芳香族聚碳酸酯的机械性能较低，从而限制了其在工程塑料方面的应用。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [
          {
            "id": "296970181365000263",
            "name": "双酚A",
            "provideNum": 257
          }
        ],
        "productVO": {
          "id": "297032363738600265",
          "name": "PC",
          "provideNum": 107
        },
        "downList": []
      }
    },
    {
      "id": "304861562778600663",
      "productName": "C8",
      "description": "石油炼制或石油化工生产中获得的碳数为8的烃类混合物。碳八馏分是石油化工中重要的原料之一，可以用于生产苯乙烯等产品。",
      "appearance": null,
      "purpose": null,
      "contactsVO": {
        "upList": [],
        "productVO": {
          "id": "304861562778600663",
          "name": "C8",
          "provideNum": 1
        },
        "downList": [
          {
            "id": "291185904701000022",
            "name": "苯乙烯",
            "provideNum": 493
          }
        ]
      }
    }
  ]);
  let navigator = useNavigate();
  const [pagination, setPagination] = useState<Pagination>({ totalSize: 0 });
  const [pageParams, setPageParams] = useState<PageParams>({ pageSize: 10, pageNumber: 1 });
  const [loading, setLoading] = useState<boolean>(false);
  const [totalSize, setTotalSize] = useState<number>(0);
  const buttonList = ['getIndustryChainDetail']; // Example button list
  useEffect(() => {
    // refresh();
  }, []);
  const updateFun = () => {
    navigator(`/addProduct`);
  }
  return (
    <div>
      {loading ? (
        <Spin size="large" />
      ) : pageData.length > 0 ? (
        pageData.map((item, index) => (
          <Card key={index} title={item.productName} className="cardBox">
            <p className="productContent descriptionSize">{item.description}</p>
            {item.appearance && (
              <p className="productContent">
                <span className="appearanceName">
                  <span className="spanSize">外观：</span>
                  {item.appearance}
                </span>
              </p>
            )}
            {item.purpose && (
              <p className="productContent">
                <span className="appearanceName">
                  <span className="spanSize">应用：</span>
                  {item.purpose}
                </span>
              </p>
            )}
            <div className="bigboxheight">
              <div className={`box ${item.contactsVO && item.contactsVO.upList && item.contactsVO.upList.length === 0 ? 'leftSide' : ''}`}>
                <div className="col left">
                  {item.contactsVO?.upList?.map((UpIitem, indexUp) => (
                    <div className="item" key={indexUp}>
                      <span className="productVOName">{UpIitem.name}</span>
                      <span className="buleBack">{UpIitem.provideNum}</span>
                    </div>
                  ))}
                </div>
                <div className="col mid">
                  {item.contactsVO?.productVO && (
                    <div className="item">
                      <span className="productVOName">{item.contactsVO.productVO.name}</span>
                      <span className="buleBack">{item.contactsVO.productVO.provideNum}</span>
                    </div>
                  )}
                  <CanvasLine className="line-box" canvasId={`canvas${item.id}`} leftNum={item.contactsVO?.upList.length} rightNum={item.contactsVO?.downList.length} />
                </div>
                <div className="col right">
                  {item.contactsVO?.downList?.map((DowIitem, indexDow) => (
                    <div className="item" key={indexDow}>
                      <span className="productVOName">{DowIitem.name}</span>
                      <span className="buleBack">{DowIitem.provideNum}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {buttonList.includes('getIndustryChainDetail') && (
              <Button size="small" type="primary" className="moreInformation" onClick={updateFun}>
                更多信息
              </Button>
            )}
          </Card>
        ))
      ) : (
        <Row gutter={24}>
          <Col span={24} offset={12}>
            <div className="grid-content bg-purple">暂无数据</div>
          </Col>
        </Row>
      )}
      <div>
        <div style={{ textAlign: 'right' }}>
          <Pagination
            size="small"
            total={pagination.totalSize}
            showSizeChanger
            showQuickJumper
            current={pageParams.pageNumber}
            pageSize={pageParams.pageSize}
            showTotal={total => `共 ${total} 条`}
            onChange={(page, pageSize) => handlePageChange(page, pageSize)}
          />
        </div>

      </div>
    </div >
  );
};

export default IndustryChainComponent;