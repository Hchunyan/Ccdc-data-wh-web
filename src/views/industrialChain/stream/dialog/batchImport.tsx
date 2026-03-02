import React, { useState, useEffect } from 'react'
import { Upload, Modal, Form, Input, Radio, Cascader, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { message } from 'antd'
import { apiDownLoadIndustryTemplate, apiProductStreamUpload, apiDownLoadProductStreamTemplate, apiUpdateTeam, apiSelectIndustryComboxList, apiSelectAreaComboxList } from 'api';
import { UserSelectItem, SelectIndustry } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditTeammembersRequest } from 'model';
import { UploadFile } from 'antd/lib/upload/interface';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { BASE_URLS } from 'config/const';
import { PlusOutlined } from '@ant-design/icons';
const url = BASE_URLS[process.env.REACT_APP_ENV];
const token = localStorage.getItem('token');
const { Header, Footer, Sider, Content } = Layout;
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]['layout'];
const cityData = {};
type CityName = keyof typeof cityData;
const layout = {
  labelCol: { span: 5 },
  wrapperCol: { span: 16 },
};
interface FormProps {
  visible?: boolean
  detailsData?: ITeammembersItem
  onCreate?: () => void
  onCancel?: () => void
  companyId?: string,
  teamId?: string,
}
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
const stylecontacts: React.CSSProperties = {
  textAlign: 'left',
  // minHeight: 120,
  // lineHeight: '120px',
  // color: '#fff',
  // backgroundColor: '#108ee9',
};
const labelStyle: any = {
  width: '30%',

};
const hideInput: any = {
  width: 0,
  height: 0,
  position: 'absolute',
  top: '-100000px',
  opacity: 0
}
const BatchImport: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([
    // {
    //   uid: '-1',
    //   name: 'image.png',
    //   status: 'done',
    //   url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    // },
  ]);
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  /** 下载模板 */
  const download = (e: any) => {
    try {
      apiDownLoadProductStreamTemplate({}).then(res => {
        window.location.href = res.filePath;
      })
    } catch (error) {
    }
  }
  useEffect(() => {
    if (visible) {
      form.resetFields()
    }
  }, [visible])
  const onSubmit = (values: IAddEditTeammembersRequest) => {
    console.log(777, values);
    if (fileList.length) {
      values.importFileName = fileList[0].name
      try {
        apiProductStreamUpload(values).then(res => {
          onCancel()
          setIsAdd(false);
          setLoadings(false);
          setFileList([]);
          message.success('导入成功！');
        }).catch(err => {
          setLoadings(false)
          console.log(`错误代码:${err.code}, ${err.message}`)
        })
      } catch (error) {
        setLoadings(false)
      }
    } else {
      setLoadings(false)
      message.warning('请上传需要导入的文件');
    }
  }
  /** 判断文件大小 */
  const beforeUpload = (file: File) => {
    const isLt5M = file.size / 1024 / 1024 < 10;
    console.log('isLt10M', isLt5M);
    if (!isLt5M) {
      message.error('上传图片的大小不能超过 10M!');
      return false;
    }
  }
  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>点击上传</div>
    </div>
  );
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  let title = '新建批量导入'
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 4 }, wrapperCol: { span: 20 } } : null;
  /** 文件上传事件 */
  const handFileUpload = (info) => {
    setFileList(info.fileList);
    if (info.file.status === 'done') {
      form.setFieldsValue({
        attaUrl: info.file.response.data.fileUrl
      })
      let image = new Image();
      image.src = info.file.response.data.fileUrl;
      image.onload = () => {
        let width = image.width;
        let height = image.height;
      };
    } else if (info.file.status === 'removed') {
      setFileList([]);
      form.setFieldsValue({
        attaUrl: ''
      })
    }
  };
  return (
    <Modal
      destroyOnClose
      open={visible}
      title={title}
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
      width={800}
      onOk={() => {
        form
          .validateFields()
          .then(values => {
            // antd bug
            setLoadings(true)
            onSubmit(values)
          })
          .catch(info => {
            console.log('Validate Failed:', info)
          })
      }}
    >
      <Form
        autoComplete="off"
        form={form}
        {...formItemLayout}
        initialValues={{ industry2List: [] }}
        // initialValues={{ layout: formLayout }}
        name="addTean"
      >
        {/* <div className='' style={{ lineHeight: '40px', fontSize: '16px', marginBottom: '10px' }}>
          <span style={contactsName}></span>
          上传支付凭证
        </div> */}
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="importFileName"
                label="导入识别方式"
              >
                <span>一级节点名称 + 二级节点名称 + 三级节点名称 + 四级节点名称【唯一识别】</span>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item label="导入识别方式" name="attaUrl">
                <Upload
                  action={url + '/fileUpload'}
                  accept='.xls, .xlsx'
                  headers={{ token: token }}
                  listType="picture-card"
                  fileList={fileList as UploadFile<any>[]}
                  onChange={handFileUpload}
                  beforeUpload={beforeUpload}
                  showUploadList={{ showPreviewIcon: false }}
                >
                  {fileList.length >= 1 ? null : uploadButton}
                </Upload>
                <span className="txt" onClick={download} style={{ color: '#0055ff', cursor: 'pointer' }}>1.下载模板【唯一识别：一级节点名称 + 二级节点名称 + 三级节点名称 +四级节点名称】</span>
                <div>
                  2.上传需要导入的文件
                  当前仅支持.xls格式或.xlsx格式文件（文件大小在20M以内且行数在10万以内，若超出限制，请分批导入），请使用Office 2010及以上版本，否则可能出现乱码 必须严格按照模板内容填入客户数据，否则可能会出现导入异常
                </div>
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form >
    </Modal >
  )
}

export default BatchImport