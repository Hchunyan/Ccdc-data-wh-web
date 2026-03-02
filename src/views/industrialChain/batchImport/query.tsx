import React, { useEffect, useState } from 'react';
import { Table, Space, Tooltip, Button, message, Modal, Col, Row, Form, DatePicker, Select } from 'antd'
import { TeamManagementQueryStyle } from './style';
import { apiSelectStatCycleComboBox } from 'api'
import { XhhyBaseVO } from 'Xhhy-common/common';
import { IReportQuery } from 'model';
import { clearTimeout } from 'timers';
import { clearInterval } from 'timers';
interface ComponentProps {
  onSubmit: (value: IReportQuery) => void
  statDate: any
}

const TeamManagementQueryFrom: React.FC<ComponentProps> = ({ onSubmit, statDate }: ComponentProps) => {
  const [form] = Form.useForm()
  const [dataGranularityList, setDataGranularityList] = useState<Array<XhhyBaseVO>>([])
  const [cycleTimelList, setCycleTimelList] = useState<Array<XhhyBaseVO>>([])
  const [useTime, setTime] = useState<any>('')
  const [year, setYear] = useState(0); // 年份
  const [month, setMonth] = useState(0); // 月份
  const [week, setWeek] = useState(""); // 星期几
  const [day, setDay] = useState(0); // 天数
  const [hour, setHour] = useState<number | string>(0); // 小时
  const [minute, setMinute] = useState<number | string>(0); // 分钟
  const [second, setSecond] = useState<number | string>(0); // 秒
  const [nowTime, setNowTime] = useState<string>(""); // 当前时间
  const [isShow, setIsShow] = useState<boolean>(false);
  const { RangePicker } = DatePicker;
  const handleSubmit = () => {
    // let params = form.getFieldsValue();
    // if (params.rangePicker) {
    //   params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
    // }
    // console.log(params)
    let params = form.getFieldsValue();
    if (params.rangePicker) {
      params.rangePicker = [params.rangePicker[0].format('YYYY-MM-DD'), params.rangePicker[1].format('YYYY-MM-DD')]
      params.beginDate = params.rangePicker[0];
      params.endDate = params.rangePicker[1];
    }
    if (!params.statCycle) {
      params.statCycle = '1';
    }
    console.log(params);
    onSubmit(params)
  };
  /** 查询数据粒度 */
  const selectDataGranularityList = () => {
    // apiSelectDataGranularity({})
    //   .then(res => {
    //     setDataGranularityList(res);
    //   })
    //   .catch(err => {
    //     console.log(`错误代码:${err.code}, ${err.message}`)
    //   })
  }

  /** 查询时间周期 */
  const selectCycleTimelList = () => {
    apiSelectStatCycleComboBox({}).then(res => {
      setCycleTimelList(res)
    })
    // apiSelectCycleTimel({})
    //   .then(res => {
    //     setCycleTimelList(res);
    //   })
    //   .catch(err => {
    //     console.log(`错误代码:${err.code}, ${err.message}`)
    //   })
  }
  const doTime = (d) => {
    if (d < 10) {
      d = '0' + d;
    }
    return d;
  }
  const resetForm = () => {
    form.resetFields()
  }
  // 选择统计时间
  const selectChange = (val) => {
    console.log(val)
    if (val === '99') {
      setIsShow(true)
    } else {
      setIsShow(false)
    }
  }
  // let timer:any = setTimeout(()=> {updateTime()}, 1000)
  useEffect(() => {
    selectDataGranularityList();
    selectCycleTimelList();
    return function cleanup() {
      // clearTimeout(timer)
    }
  }, [])

  return (
    <TeamManagementQueryStyle>
      <div className="realTimequeryFrom">
        <Form autoComplete="off" form={form} name="horizontal_login" layout="inline" initialValues={{ statCycle: '1' }}>
          <Form.Item label="统计时间" name="statCycle">
            <Select placeholder="请选择统计时间" onChange={selectChange} getPopupContainer={triggerNode => triggerNode.parentNode}>
              {cycleTimelList && cycleTimelList.length ? (cycleTimelList.map((item) => {
                return (
                  <Select.Option value={item.code} key={item.code} > {item.name}</Select.Option>
                )
              })) : ''}
            </Select>
          </Form.Item>
          {
            isShow ? (<Form.Item label="选择时间" name="rangePicker">
              <RangePicker />
            </Form.Item>) : ''
          }
        </Form>
        <Form.Item>
          <span className='timeRight'>{statDate}</span>
        </Form.Item>
        <div className="queryBtn">
          <Button type="primary" onClick={handleSubmit}>刷新</Button>
        </div>
      </div>
    </TeamManagementQueryStyle >
  )
}

export default TeamManagementQueryFrom

