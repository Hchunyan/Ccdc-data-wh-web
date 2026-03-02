import React, { useEffect, useState } from 'react';
import { Button, Row, Col, Spin, Card, Tooltip, Pagination } from 'antd';
import CanvasLine from './canvasLine.tsx'; // Adjust the import based on your component structure
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux';
import { setBreadcrumbState } from 'store/slice/title';
import { RootState } from 'store';
import { log } from 'console';
import { useDispatch } from 'react-redux';
interface IndustryChainComponentProps {
  pageData: any[];  // 产品数据
  totalSize: number; // 总数据量
  pageParams: { pageSize: number; pageNumber: number }; // 当前分页参数
  loading: boolean; // 加载状态
  buttonList: { label: string; type: string }[]; // 按钮列表
}
const IndustryChainComponent: React.FC<IndustryChainComponentProps> = ({
  pageData,
  totalSize,
  pageParams,
  setPageParams,
  updateMolName,
  updatePageParams,
  loading,
  buttonList,
}) => {
  const navigator = useNavigate();
  const dispatch = useDispatch()
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  const handleClick = (molName: string) => {
    // 调用父组件传递过来的 handleSubmit 方法，并传递name参数
    updateMolName(molName);
  };
  const handlePageChange = (pageNumber: number, pageSize: number) => {
    console.log('-----');

    updatePageParams(pageNumber, pageSize);
  };

  const updateFun = (id: string, casNo: string, molName: string, pageNumber: number, pageSize: number) => {
    console.log(casNo, 'casNo');

    navigator('/addProduct', { state: { id, casNo, molName, pageNumber, pageSize, } });
    dispatch(setBreadcrumbState({ title: breadcrumb.title, menuName: `产业数据 / 百科 / ${molName}` }))
  };
  return (
    <div>
      {loading ? (
        <Spin size="large" />
      ) : pageData.length > 0 ? (
        pageData.map((item, index) => (
          <Card key={index}>
            <h1 className='productitle'>{item.molName}</h1>
            <p className="product" dangerouslySetInnerHTML={{ __html: item.description }} />
            {item.appearanceState && (
              <p className="productContent">
                <span >
                  <span className="spanSize">外观：</span>
                  {item.appearanceState}
                </span>
              </p>
            )}
            {item.content && (
              <p className="productContent" style={{ marginBottom: 20 }}>
                <span className="product " >
                  <span className="spanSize">应用：</span>
                  {item.content}
                </span>
              </p>
            )}
            <div className="bigboxheight">
              <div className={`box ${item.precursorProduct && item.precursorProduct.length === 0 ? 'leftSide' : ''}`}>
                {/* 左列：precursorProduct */}
                <div className="col left">
                  {item.precursorProduct?.map((UpIitem, indexUp) => (
                    <div className="item" key={indexUp} onClick={() => handleClick(UpIitem.molName)}>
                      <span className="productVOName">{UpIitem.molName}</span>
                    </div>
                  ))}
                </div>

                {/* 中列：当前项 */}
                {/* 中列：当前项 */}
                {(item.precursorProduct?.length > 0 || item.downstreamProduct?.length > 0) && (
                  <div className="col mid">
                    <div className="item" onClick={() => handleClick(item.molName)}>
                      <span className="productVOName">{item.molName}</span>
                    </div>
                    <CanvasLine
                      canvasId={`canvas${item.id}`}
                      leftNum={item.precursorProduct.length}
                      rightNum={item.downstreamProduct.length}
                    />
                  </div>
                )}

                {/* 右列：downstreamProduct */}
                <div className="col right">
                  {item.downstreamProduct?.map((DowIitem, indexDow) => (
                    <div className="item" key={indexDow} onClick={() => handleClick(DowIitem.molName)}>
                      <span className="productVOName">{DowIitem.molName}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
            onChange={handlePageChange}
          />
        </div>
      </div>
      }
    </div >
  );
};

export default IndustryChainComponent;