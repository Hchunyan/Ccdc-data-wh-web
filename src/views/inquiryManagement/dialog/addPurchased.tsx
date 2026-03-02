import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Col, Row } from "antd";
import { message } from "antd";
import { apiAuditInquiry, apiselectInquiryComboxList, selectWeightComboxList } from "api";
import { IQuotationReportItem, IAddEditTeammembersRequest } from "model";
import { BASE_URLS } from "config/const";
import { XhhyBaseVO } from "Xhhy-common/common";
const { TextArea } = Input;
type LayoutType = Parameters<typeof Form>[0]["layout"];
const cityData = {};
interface FormProps {
  visible?: boolean;
  detailsData?: IQuotationReportItem;
  onCreate?: () => void;
  onCancel?: () => void;
  companyId: string;
  teamId: string;
  handleOnCreate?: () => void;
}
const contactsName: React.CSSProperties = {
  position: "relative",
  top: "5px",
  display: "inline-block",
  marginRight: "10px",
  width: "4px",
  height: "20px",
  background: "#408ae2",
  fontSize: "16px",
};
const stylecontacts: React.CSSProperties = {
  textAlign: "left",

};
const AddPurchased: React.FC<FormProps> = (props: FormProps) => {
  const {
    visible,
    onCancel,
    onCreate,
    handleOnCreate,
    detailsData,
    companyId,
    teamId,
  } = props;
  const [isAdd, setIsAdd] = useState(true);
  const [loadings, setLoadings] = useState<boolean>(false);
  const [purchaseIntentionList, setpurchaseIntentionList] = useState<
    Array<XhhyBaseVO>
  >([]); // 采购意向
  const [unitsList, setunitsList] = useState<
    Array<XhhyBaseVO>
  >([]); // 采购单位

  const url = BASE_URLS[process.env.REACT_APP_ENV];
  const token = localStorage.getItem("token");
  const [visibleQuery, setVisibleQuery] = useState(false);
  const [teamdata, setTeamdata] = useState<any>({});
  const [accountItem, setAccountItem] = useState<IQuotationReportItem>(
    {} as IQuotationReportItem
  );
  const [form] = Form.useForm();
  const onTeamSelect = (data: any) => {
    setTeamdata(data);
    detailsData.teamName = data.companyName;
    detailsData.createdBy = data.realName;
    detailsData.followPersonId = data.teamUserId;
    detailsData.followPersonName = data.realName;
    form.setFieldsValue({
      teamId: data.companyId,
      teamUserId: data.teamUserId,
      teamName: data.companyName,
      followPersonName: data.realName,
    });
  };
  const onChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    console.log("Change:", e.target.value);
  };
  // 查询下拉字典
  const fetchData = () => {
    try {
      apiselectInquiryComboxList({}).then((res) => {
        setpurchaseIntentionList(res.purchaseIntentionList); // 采购意向字典
      });
      selectWeightComboxList({}).then((res) => {
        console.log(res, 'res');

        setunitsList(res); // 采购意向字典
      });
    } catch (error) { }
  };
  useEffect(() => {
    fetchData();
    if (visible) {
      if (detailsData.id) {
        setIsAdd(false);
        console.log(detailsData);
        form.setFieldsValue({
          teamName: "",
          productName: detailsData.productNameDetail,
          auditRemarks: detailsData.auditRemarks,
          auditResult: "通过",
          followPersonId: detailsData.followPersonId,
          followPersonName: "",
          id: detailsData.id,
          quotaIntegral: 88,
          teamId: detailsData.teamId,
          teamUserId: detailsData.teamUserId,
        });
      } else {
        //form初始化
        form.resetFields();
        setIsAdd(true);
      }
    }
  }, [detailsData, visible, teamId]);
  const onSubmit = async () => {
    try {
      const values = await form.validateFields();
      // 调用父组件的回调函数
      onCreate(values);
      setLoadings(false);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };
  const onSearch = (value: any, info: any) => {
    console.log(info, value);
    setVisibleQuery(true);
  };
  const [formLayout, setFormLayout] = useState<LayoutType>("horizontal");
  const formItemLayout =
    formLayout === "horizontal"
      ? { labelCol: { span: 7 }, wrapperCol: { span: 15 } }
      : null;
  return (
    <Modal
      destroyOnClose
      open={visible}
      title="添加"
      confirmLoading={loadings}
      okText="确定"
      cancelText="取消"
      onCancel={onCancel}
      width={950}
      onOk={() => {
        form
          .validateFields()
          .then((values) => {
            // antd bug
            setLoadings(true);
            onSubmit(values);
          })
          .catch((info) => {
            console.log("Validate Failed:", info);
          });
      }}
    >
      <Form autoComplete="off" form={form} {...formItemLayout} name="addTean" initialValues={{ units: 'ton' }}>
        <Row gutter={24}>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="productName"
                label="产品名称"
                rules={[{ required: true, message: "请输入产品名称" }]}
              >
                <Input autoComplete="off" placeholder="请输入产品名称" />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <Form.Item
              name="purchaseIntention"
              label="采购意向"
              rules={[{ required: true, message: "请选择采购意向" }]}
            >
              {/* purchaseIntentionList */}
              <Select
                placeholder="请选择采购意向"
                getPopupContainer={(triggerNode) => triggerNode.parentNode}
              >
                {purchaseIntentionList && purchaseIntentionList.length
                  ? purchaseIntentionList.map((item) => {
                    return (
                      <Select.Option value={item.code} key={item.code}>
                        {item.name}
                      </Select.Option>
                    );
                  })
                  : ""}
              </Select>
            </Form.Item>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="historySupplier"
                label="历史供应商"
                rules={[{ required: true, message: "请填写历史供应商" }]}
              >
                <TextArea
                  showCount
                  maxLength={100}
                  style={{ height: 100, width: "565px", marginBottom: 24 }}
                  onChange={onChange}
                  placeholder="请输入历史供应商"
                />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="specRequirements"
                label="规格要求"
                rules={[{ required: true, message: "请输入规格要求" }]}
              >
                <Input autoComplete="off" placeholder="请输入规格要求" />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item name="packing" label="包装要求">
                <Input autoComplete="off" placeholder="请输入包装要求" />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item
                name="purchaseQty"
                label="采购量"
                rules={[{ required: true, message: "请输入数字或小数" }]}
                getValueFromEvent={(e: any) => {
                  // 只保留数字和小数点
                  return e.target.value.replace(/[^0-9.]/g, '');
                }}
              >
                <Row gutter={16}>
                  <Col span={17}> {/* 输入框占 17 分 */}
                    <Input
                      autoComplete="off"
                      placeholder="请输入采购量"
                      onChange={(e) => {
                        // 替换非数字和小数点的字符
                        e.target.value = e.target.value.replace(/[^0-9.]/g, "");
                      }}
                    />
                  </Col>
                  <Col span={7}> {/* 选择框占 7 分 */}
                    <Form.Item
                      name="units" // 选择框的名称
                      noStyle // 不显示标签
                      rules={[{ required: true, message: "请选择数量单位" }]}
                    >
                      <Select defaultValue="ton" getPopupContainer={(triggerNode) => triggerNode.parentNode} >
                        {unitsList && unitsList.length
                          ? unitsList.map((item) => {
                            return (
                              <Select.Option value={item.code} key={item.code}>
                                {item.name}
                              </Select.Option>
                            );
                          })
                          : ""}
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item name="procurementCycle" label="采购周期">
                <Input autoComplete="off" placeholder="请输入采购周期" />
              </Form.Item>
            </div>
          </Col>
          <Col className="gutter-row" span={24}>
            <div style={stylecontacts}>
              <Form.Item name="targetPrice" label="目标价格">
                <Input autoComplete="off" placeholder="请输入目标价格" />
              </Form.Item>
            </div>
          </Col>
        </Row>
      </Form>
    </Modal >
  );
};

export default AddPurchased;
