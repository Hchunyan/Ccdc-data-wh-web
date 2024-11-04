import React, { useState, useEffect } from 'react'
import { Tabs, Form, Input, InputNumber, DatePicker, Select, Layout, Space, Col, Upload, Row } from 'antd'
import { message } from 'antd'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { useSelector } from 'react-redux';
import { RootState } from 'store';
import { AddProductStyle } from './style';
import { setBreadcrumbState } from 'store/slice/title';
const { RangePicker } = DatePicker;
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
type CityName = keyof typeof cityData;
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};

const stylecontacts: React.CSSProperties = {
  textAlign: "left",
};
const labelStyle: any = {
  width: '30%',

};
const contactsName: React.CSSProperties = {
  position: 'relative',
  top: '5px',
  display: 'inline-block',
  marginRight: '10px',
  width: '4px',
  height: '20px',
  background: '#408ae2',
  fontSize: '16px'
};
const AddProduct: React.FC = () => {
  // const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const buttonList = useSelector((state: RootState) => state.buttonListSlice.buttonList)
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const location: any = useLocation();
  const [isAdd, setIsAdd] = useState(true);
  const [loadings, setLoadings] = useState<boolean>(false);
  const [form] = Form.useForm();
  const [searchParams] = useSearchParams();
  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem('token');
  const [id, setId] = useState<string>('');
  const [skuList, setSkuList] = useState([]);
  let navigator = useNavigate()
  let idCode = searchParams && searchParams.get('id') ? searchParams.get('id').toString() : '';
  let path = searchParams && searchParams.get('path') ? searchParams.get('path').toString() : '';
  const breadcrumb = useSelector((state: RootState) => state.breadcrumbSlice)
  let timeout: ReturnType<typeof setTimeout> | null;
  const setItems = [
    {
      label: (
        <span>
          <a href="#information1">概况</a>
        </span>
      ),
      key: '1',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information2">简介</a>
        </span>
      ),
      key: '2',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information3">基础信息</a>
        </span>
      ),
      key: '3',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information4">物化性质</a>
        </span>
      ),
      key: '4',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information5">安全信息</a>
        </span>
      ),
      key: '5',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information6">MSDS</a>
        </span>
      ),
      key: '6',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information7">合成路线</a>
        </span>
      ),
      key: '7',
      children: '',
    },
    {
      label: (
        <span>
          <a href="#information8">上下游产品</a>
        </span>
      ),
      key: '8',
      children: '',
    }
  ];
  const options: any = [];
  const onChangeTabs = (key, e) => {
    e.preventDefault();
    // 其他逻辑...
  };
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 5 }, wrapperCol: { span: 8 } } : null;
  return (
    <AddProductStyle className='TeamManagementOverview'>
      <Form
        autoComplete="off"
        form={form}
        {...formItemLayout}
        name="addAccount"
        style={{ width: '100%' }}
      >
        <Tabs
          defaultActiveKey="1"
          onChange={onChangeTabs}
          items={setItems}
        />
        <div style={{ height: 'auto', display: 'inline-block', overflowY: 'auto', overflowX: 'hidden' }}>
          <div id="information2" style={{ lineHeight: '40px', fontSize: '16px' }}>
            <span style={contactsName}></span>
            简介
          </div>
          <Row gutter={24}>
            <span>
              2-Butanol, or sec-butanol, is an organic compound with formula CH3CH(OH)CH2CH3. This secondary alcohol is a flammable, colorless liquid that is soluble in 3 parts water and completely miscible with polar organic solvents such as ethers and other alcohols. It is produced on a large scale, primarily as a precursor to the industrial solvent methyl ethyl ketone. 2-Butanol is chiral and thus can be obtained as either of two stereoisomers designated as (R)-(−)-2-butanol and (S)-(+)-2-butanol. It is normally found as an equal mixture of the two stereoisomers — a racemic mixture.
            </span>
          </Row>
          <div id="information1" style={{ lineHeight: '40px', fontSize: '16px' }}>
            <span style={contactsName}></span>
            基础信息
          </div>
          <Row gutter={24}>
            <Col className="gutter-row" span={24}>
              <div style={stylecontacts}>
                <Form.Item
                  name="inquiryNo"
                  label="化合物中文名称"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text"></span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={24}>
              <div style={stylecontacts}>
                <Form.Item
                  name="inquiryTitle"
                  label="中文别名"
                  labelCol={{
                    style: { width: 140 }
                  }}
                  wrapperCol={{
                    style: { width: 'calc(100% - 140px)' }
                  }}
                >
                  <span className="ant-form-text"></span>
                </Form.Item>
              </div>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="teamName"
                label="英文名称"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="quotaIntegral"
                label="英文别名"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="quotaIntegral"
                label="CAS No."
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="quotaIntegral"
                label="分子式"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="quotaIntegral"
                label="分子量"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="quotaIntegral"
                label="PSA"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <Col className="gutter-row" span={24}>
              <Form.Item
                name="quotaIntegral"
                label="LogP"
                labelCol={{
                  style: { width: 140 }
                }}
                wrapperCol={{
                  style: { width: 'calc(100% - 140px)' }
                }}
              >
                <span className="ant-form-text"></span>
              </Form.Item>
            </Col>
            <div id="information1" style={{ lineHeight: '40px', fontSize: '16px' }}>
              <span style={contactsName}></span>
              物化性质
            </div>
          </Row>
        </div>
      </Form>
    </AddProductStyle>
  )
}

export default AddProduct