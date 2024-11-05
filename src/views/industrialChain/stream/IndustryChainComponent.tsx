import React, { useEffect, useState } from 'react';
import { Button, Row, Col, Spin, Card, Pagination } from 'antd';
import CanvasLine from './canvasLine.tsx'; // Adjust the import based on your component structure
import { useNavigate } from 'react-router-dom'
interface IndustryChainComponentProps {
  pageData: any[];  // 产品数据
  totalSize: number; // 总数据量
  pageParams: { pageSize: number; pageNumber: number }; // 当前分页参数
  setPageParams: (params: { pageSize: number; pageNumber: number }) => void; // 设置分页函数
  loading: boolean; // 加载状态
  buttonList: { label: string; type: string }[]; // 按钮列表
}
const IndustryChainComponent: React.FC<IndustryChainComponentProps> = ({
  pageData,
  totalSize,
  pageParams,
  setPageParams,
  loading,
  buttonList,
}) => {
  const navigator = useNavigate();

  // 更新分页
  const handlePageChange = (page: number, pageSize: number) => {
    setPageParams({ pageNumber: page, pageSize }); // 更新父组件的分页参数
  };
  const updateFun = (page: number, pageSize: number) => {
    navigator('/addProduct')
  };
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
            {/* {buttonList.includes('getIndustryChainDetail') && (
             
            )} */}
            <Button size="small" type="primary" className="moreInformation" onClick={updateFun}>
              更多信息
            </Button>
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
            total={totalSize}
            showSizeChanger
            showQuickJumper
            current={pageParams.pageNumber}
            pageSize={pageParams.pageSize}
            showTotal={totalSize => `共 ${totalSize} 条`}
            onChange={(page, pageSize) => handlePageChange(page, pageSize)}
          />
        </div>
      </div>
    </div >
  );
};

export default IndustryChainComponent;