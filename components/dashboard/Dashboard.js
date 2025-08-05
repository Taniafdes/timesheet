import React from 'react'
import styles from './dashboard.module.css'
import { Container } from 'react-bootstrap'
import { Space, Table, Tag } from 'antd';
import Footer from '../footer/Footer';
import { useSession } from 'next-auth/react';
import { user as dummyUsers } from "../../utils/user.js";
import { useRouter } from 'next/router.js';
import Link from 'next/link.js';

function Dashboard() {

  const { data: session } = useSession();
  const [userTasks, setUserTasks] = React.useState([]);
  const router = useRouter();
  // console.log('router', router)

  // console.log('dummy user', dummyUsers)
  React.useEffect(() => {
    if (session?.user?.email) {
      const matchedUser = dummyUsers.find(u => u.email === session.user.email);
      // console.log('matche',matchedUser)
      if (matchedUser) {
        const tableFormatted = matchedUser?.tasks?.map(task => ({
          key: `week-${task.week}`,
          week: task.week,
          date: task.dateRange,
          status: task.status,
          tasks: matchedUser?.tasks,
        }));
        setUserTasks(tableFormatted);
      }
    }
  }, [session]);

  const columns = [
    {
      title: 'WEEK #',
      dataIndex: 'week',
      key: 'week',
      className: styles.first_column_bg,
      render: text => <a>{text}</a>,
    },
    {
      title: 'DATE',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'STATUS',
      key: 'status',
      dataIndex: 'status',
      render: status => {
        let color = 'default';

        if (status === 'In Progress') color = 'geekblue';
        else if (status === 'Done') color = 'green';

        return <Tag color={color}>{status?.toUpperCase()}</Tag>;
      }
    },
    {
      title: 'ACTIONS',
      key: 'actions',
      render: (record) => (
        <Space size="middle">
          <Link href={`/listView?week=${record.week}&date=${encodeURIComponent(record.date)}`}>
            View
          </Link>
        </Space>
      ),
    }

  ];


  return (
    <section className={styles.dashboard}>
      <Container>
        <div className={styles.table_dash}>
          <h4>Your Timesheets</h4>
          <Table columns={columns} dataSource={userTasks} pagination={false} />
        </div>

        <Footer />

      </Container>
    </section>
  )
}

export default Dashboard