import React, { useState, useEffect, useMemo } from 'react';
import styles from './listView.module.css';
import { Container } from 'react-bootstrap';
import { Button, Form, Modal, Progress, Select, Input, Space, InputNumber } from 'antd';
import { MinusOutlined, PlusOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import { user as dummyUsers } from "../../utils/user.js";

const { TextArea } = Input;
const { Option } = Select;

function ListViewComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [value, setValue] = useState(0);
  const [filteredTask, setFilteredTask] = useState(null);
  const [form] = Form.useForm();

  const router = useRouter();
  const { week, date } = router.query;
  const { data: session } = useSession();

  useEffect(() => {
    if (session?.user?.email && date) {
      const matchedUser = dummyUsers.find(
        (user) => user.email === session.user.email
      );
      if (matchedUser) {
        const taskForDate = matchedUser.tasks.find(
          (task) => task.dateRange === date
        );
        setFilteredTask(taskForDate);
      }
    }
  }, [session, date]);

  const groupedTasks = useMemo(() => {
    if (!filteredTask?.dateTask) return {};
    return filteredTask.dateTask.reduce((acc, curr) => {
      if (!acc[curr.date]) acc[curr.date] = [];
      acc[curr.date].push(curr);
      return acc;
    }, {});
  }, [filteredTask]);

  const showModal = () => setIsModalOpen(true);
  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);
  const onFinish = (values) => console.log(values);
  const handleChange = (newValue) => {
    setValue(newValue);
  }

  const onGenderChange = (value) => {
    switch (value) {
      case 'male':
        form.setFieldsValue({ note: 'Hi, man!' });
        break;
      case 'female':
        form.setFieldsValue({ note: 'Hi, lady!' });
        break;
      case 'other':
        form.setFieldsValue({ note: 'Hi there!' });
        break;
      default:
    }
  };


  const filterHours = filteredTask?.dateTask.map(x => x.hours)


  const totalHours = filterHours
    ?.map(h => parseInt(h))
    .reduce((sum, val) => sum + val, 0);


  return (
    <section className={styles.listView}>
      <Container>
        <div className={styles.list_v}>
          <div className={styles.header}>
            <h4>This week's Timesheet</h4>

            <div className={styles.rank}>
              <div className={styles.para}>
                <p>{totalHours}/100 hrs</p>
              </div>
              <Progress percent={filteredTask?.percentage} />
            </div>
          </div>

          {filteredTask && (
            <div className={styles.timelines}>
              <p className={styles.time_date}>{filteredTask?.dateRange}</p>

              {Object.entries(groupedTasks).map(([date, tasks]) => (
                <div className={styles.timeline_flex} key={date}>
                  <p className={styles.times}>{date}</p>
                  <div className={styles.add_array}>
                    {tasks.map((task, index) => (
                      <div className={styles.task} key={index}>
                        <p>Homepage Development</p>
                        <div className={styles.time_task}>
                          <p className={styles.hours}>{task.hours}</p>
                          <p className={styles.pro_new}>{task.projectName}</p>
                          <div className={styles.icon_style}>
                            <i className="fa fa-ellipsis"></i>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div>
                      <Button onClick={showModal} className={styles.add_new}>
                        <i className="fa fa-plus"></i> Add new task
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </Container>

      <Modal
        title="Add New Entry"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        closable
      >
        <Form form={form} name="control-hooks" onFinish={onFinish}>
          <Form.Item name="project" label="Select Project" rules={[{ required: true }]}>
            <Select placeholder="Project 1" onChange={onGenderChange} allowClear>
              <Option value="project1">Project 1</Option>
              <Option value="project2">Project 2</Option>
            </Select>
          </Form.Item>

          <Form.Item name="work" label="Type of Work" rules={[{ required: true }]}>
            <Select placeholder="Work 1" onChange={onGenderChange} allowClear>
              <Option value="work1">Work 1</Option>
              <Option value="work2">Work 2</Option>
            </Select>
          </Form.Item>

          <Form.Item name="description" label="Task Description" rules={[{ required: true }]}>
            <TextArea rows={4} placeholder="Write Text here" />
          </Form.Item>

          <Form.Item label="Hours" name="hours" rules={[{ required: true, message: 'No of hours' }]}>
            <Space>
              <Button icon={<MinusOutlined />} onClick={() => setValue((prev) => Math.max(prev - 1, 0))} />
              <InputNumber min={0} max={100} value={value} onChange={handleChange} style={{ width: 80 }} />
              <Button icon={<PlusOutlined />} onClick={() => setValue((prev) => prev + 1)} />
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </section>
  );
}

export default ListViewComponent;
