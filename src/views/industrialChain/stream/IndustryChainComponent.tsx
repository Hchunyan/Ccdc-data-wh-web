import React, { useEffect, useState } from 'react';
import { Button, Row, Col, Spin, Card, Pagination } from 'antd';
import CanvasLine from './canvasLine.tsx'; // Adjust the import based on your component structure
import { useNavigate } from 'react-router-dom'
import { log } from 'console';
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
  updateMolName,
  loading,
  buttonList,
}) => {
  const navigator = useNavigate();
  const handleClick = (molName: string) => {
    // 调用父组件传递过来的 handleSubmit 方法，并传递name参数
    updateMolName(molName);
  };
  // 更新分页
  const handlePageChange = (page: number, pageSize: number) => {
    setPageParams({ pageNumber: page, pageSize }); // 更新父组件的分页参数
  };
  const updateFun = (id: string, casNo: string, molName: string, pageNumber: number, pageSize: number) => {
    console.log(casNo, 'casNo');

    navigator('/addProduct', { state: { id, casNo, molName, pageNumber, pageSize, } });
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
                  {item.precursorProduct?.map((UpIitem, indexUp) => (
                    <div className="item" key={indexUp} onClick={() => handleClick(UpIitem.molName)}>
                      <span className="productVOName">{UpIitem.molName}</span>
                    </div>
                  ))}
                </div>
                <div className="col mid">
                  <div className="item" onClick={() => handleClick(item.molName)}>
                    <span className="productVOName">{item.molName}</span>
                  </div>
                  <CanvasLine className="line-box" canvasId={`canvas${item.id}`} leftNum={item.precursorProduct.length} rightNum={item.downstreamProduct.length} />
                </div>
                <div className="col right">
                  {item.downstreamProduct?.map((DowIitem, indexDow) => (
                    <div className="item" key={indexDow} onClick={() => handleClick(DowIitem.molName)}>
                      <span className="productVOName">{DowIitem.molName}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* {buttonList.includes('getIndustryChainDetail') && (
             
            )} */}

            <Row gutter={24}>
              <Col span={24} offset={22}>
                < Button size="small" type="primary" onClick={() => updateFun(item.id, item.casNo, item.molName)} >
                  更多信息
                </Button>
              </Col>
            </Row>
          </Card >

        ))
      ) : (
        <Row gutter={24}>
          <Col span={24} offset={12}>
            <div className="grid-content bg-purple">暂无数据</div>
          </Col>
        </Row>
      )}

      {!loading && <div>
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
      }
    </div >
  );
};

export default IndustryChainComponent;