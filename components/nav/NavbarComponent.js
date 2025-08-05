import React from 'react';
import styles from './navbar.module.css';
import { Button, Tooltip } from 'antd';
import { signOut, useSession } from 'next-auth/react';
import { user as users } from '../../utils/user.js'

function NavbarComponent() {
  const { data: session } = useSession();

  const loggedInUser = users.find(u => u.email === session?.user?.email);

  const text = (
    <a onClick={() => signOut({ callbackUrl: "/login" })}>Logout</a>
  );

  const [arrow, setArrow] = React.useState('Show');
  const mergedArrow = React.useMemo(() => {
    if (arrow === 'Hide') {
      return false;
    }
    if (arrow === 'Show') {
      return true;
    }
    return {
      pointAtCenter: true,
    };
  }, [arrow]);

  return (
    <div className={styles.navbar}>
      <div className={styles.navbar_1}>
        <h3 className="mb-0">ticktock</h3>
        <h5>Timesheets</h5>
      </div>
      <div className={styles.login_button}>
        <Tooltip
          color="#fff"
          overlayClassName={'tool_tip'}
          placement="bottom"
          title={text}
          arrow={mergedArrow}
        >
          <Button>
            {loggedInUser?.name || "No Uer"} <span className={styles.span_icon}><i className=" fa fa-angle-down"></i></span>
          </Button>
        </Tooltip>
      </div>
    </div>
  );
}

export default NavbarComponent;
