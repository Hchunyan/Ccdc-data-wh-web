import React, { useState, useEffect } from 'react'
import { AutoComplete, Modal, Form, Input, Radio, Cascader, Select, Layout, Space, Col, Divider, Row } from 'antd'
import { message } from 'antd'
import { apiSelectChainCodeName, apiSelectChainStructure, apiAddChainCode, apiUpdateMember, apiSelectMemberComboBox, apiSelectAreaComboxList } from 'api';
import { ChainCodeName, SelectStructure, SelectMember, SelectIndustry } from 'Xhhy-common/common';
import { ITeammembersItem, IAddEditTeammembersRequest } from 'model';
import type { SelectProps } from 'antd';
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
  companyId: string,
  teamId: string,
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
const AddChainCode: React.FC<FormProps> = (props: FormProps) => {
  const { visible, onCancel, onCreate, detailsData, companyId, teamId } = props
  const [isAdd, setIsAdd] = useState(true)
  const [loadings, setLoadings] = useState<boolean>(false)
  const [form] = Form.useForm()
  const [userSelect, setUserSelect] = useState([]);
  const [userSelect2, setUserSelect2] = useState([]);
  const [userSelectList, setUserSelectList] = useState([]);
  const [classifyName, setClassifyName] = useState('');
  let timeout: ReturnType<typeof setTimeout> | null;
  let timeout2: ReturnType<typeof setTimeout> | null;
  let currentValue: string;
  const handleSearch = (newValue: string) => {
    if (newValue) {
      fetch(newValue, setUserSelect);
    } else {
      // setUserSelect([]);
    }
  };
  const fetch = (value: string, callback: Function) => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
    // currentValue = value;
    // console.log(value, 'qqqqqqqq')
    const fake = () => {
      apiSelectChainStructure({ keyword: value }).then(res => {
        // let item = [{
        //   constantCode: "",
        //   fullName: "全部"
        // }]
        // _this.labelData = [...item, ...datas.data];
        setUserSelect(res)
      })
    };
    timeout = setTimeout(fake, 100);
  }
  const handleSearch2 = (newValue: string) => {
    if (newValue) {
      setClassifyName(newValue)
      fetch2(newValue, setUserSelect2);
    } else {
      // setUserSelect([]);
    }
  };
  const fetch2 = (value: string, callback: Function) => {
    if (timeout2) {
      clearTimeout(timeout2);
      timeout2 = null;
    }
    // currentValue = value;
    // console.log(value, 'qqqqqqqq')
    const fake = () => {
      apiSelectChainCodeName({ keyword: value }).then(res => {
        // let item = [{
        //   id: '1',
        //   classifyName: value
        // }]
        let labelData = [...res];
        setUserSelect2(labelData)
      })
    };
    timeout2 = setTimeout(fake, 100);
  }
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log('Change:', e.target.value);
  };
  const onChangeIndustry = (value: string, data: any) => {
    // console.log(value, data);
    setUserSelectList(data)
  };
  const onChangeIndustry2 = (value: string, data: any) => {
    // console.log(value, data);
    setClassifyName(data.classifyName)
  };

  useEffect(() => {
    if (visible) {
      //form初始化
      form.resetFields();
      setIsAdd(true);
      setUserSelectList([]);
    }
  }, [visible])
  const onSubmit = (values: any) => {
    // values.teamId = teamId
    console.log(777, values);
    values.classifyName = classifyName;
    values.parentList = userSelectList;
    try {
      apiAddChainCode(values).then(res => {
        onCancel();
        setIsAdd(false);
        setLoadings(false);
        setUserSelectList([])
        message.success('节点添加成功！')
      }).catch(err => {
        setLoadings(false)
        console.log(`错误代码:${err.code}, ${err.message}`)
      })
    } catch (error) {
      setLoadings(false)
    }
    // if (detailsData.id) {
    //   values.id = detailsData.id
    //   try {
    //     apiUpdateMember(values).then(res => {
    //       onCreate()
    //       setIsAdd(false)
    //       setLoadings(false)
    //       message.success('编辑成功！')
    //     }).catch(err => {
    //       setLoadings(false)
    //       console.log(`错误代码:${err.code}, ${err.message}`)
    //     })
    //   } catch (error) {
    //     setLoadings(false)
    //   }
    // } else {
    //   try {
    //     apiAddMember(values).then(res => {
    //       console.log('apiAddMember', res);
    //       onCreate()
    //       setIsAdd(false)
    //       setLoadings(false)
    //       message.success('新增成功！')
    //     }).catch(err => {
    //       setLoadings(false)
    //       console.log(`错误代码:${err.code}, ${err.message}`)
    //     })
    //   } catch (error) {
    //     setLoadings(false)
    //   }
    // }
  }
  const [formLayout, setFormLayout] = useState<LayoutType>('horizontal');
  let title = '添加节点1';
  const formItemLayout =
    formLayout === 'horizontal' ? { labelCol: { span: 6 }, wrapperCol: { span: 18 } } : null;
  return (
    <Modal
      destroyOnClose
      open={visible}
      title={title}
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
      width={500}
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
        initialValues={{ classifyName: classifyName }}
        name="addTean"
      >
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <Form.Item label="上级名称" name="parentList">
              <Select placeholder="请选择上级名称"
                onSearch={handleSearch}
                showSearch
                mode="multiple"
                maxTagCount='responsive'
                // defaultValue={['a10', 'c12']}
                defaultActiveFirstOption={false}
                showArrow={false}
                filterOption={false}
                notFoundContent={null}
                fieldNames={{ label: 'fullName', value: 'id' }}
                options={userSelect}
                // optionFilterProp="children"
                // disabled={teamId ? true : false}
                style={{ width: '100%' }}
                onChange={onChangeIndustry}>
              </Select>
              {userSelectList.length ?
                <div>
                  <span>已添加：</span>
                  {userSelectList.map((item: SelectStructure) => {
                    return (
                      <span key={item.id}>{item.fullName}、</span>
                    )
                  })}
                </div> : ''
              }

            </Form.Item>
            <Form.Item label="22节点名称" name="classifyName" rules={[
              { required: true, message: '请选择节点名称' },
            ]}>
              <AutoComplete placeholder="请选择节点名称"
                onSearch={handleSearch2}
                showSearch
                // defaultValue={classifyName}
                defaultActiveFirstOption={false}
                showArrow={false}
                filterOption={false}
                notFoundContent={null}
                fieldNames={{ label: 'classifyName', value: 'classifyName' }}
                style={{ width: '100%' }}
                options={userSelect2}
                onChange={onChangeIndustry2}>
                {/* {userSelect.map((item: SelectStructure) => {
                  return (
                    <Select.Option value={item.id} key={item.id}>{item.fullName}</Select.Option>
                  )
                })} */}
              </AutoComplete>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="classifyProfile"
                label="简介"
              >
                <TextArea rows={4} placeholder="请输入简介" />
              </Form.Item>
            </div>
          </Col>
        </Row>

      </Form>
    </Modal >
  )
}
export default AddChainCode