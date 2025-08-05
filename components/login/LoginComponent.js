import React, { useState } from 'react';
import styles from './login.module.css';
import { Container } from 'react-bootstrap';
import { Button, Checkbox, Form, Input } from 'antd';
import { signIn } from "next-auth/react";
import { useRouter } from 'next/router';


function LoginComponent() {
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (values) => {
    const { email, password } = values;

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.ok && !res.error) {
      router.push("/dashboard");
    } else {
      setError(res?.error || "Invalid email or password");
    }
  };

  return (
    <div className={styles.login_com}>
      <div className={styles.login_flex}>
        <div className={styles.form_comp}>
          <h3>Welcome Back</h3>
          {error && <p className="text-red-500 mb-2">{error}</p>}

          <Form
            name="basic"
            initialValues={{ remember: true }}
            onFinish={handleLogin}
            autoComplete="off"
          >
            <p className='mb-2 font-bold'>Email</p>
            <Form.Item
              name="email"
              rules={[{ required: true, message: 'Please input your email!' }]}
            >
              <Input placeholder={'name@example.com'} />
            </Form.Item>

            <p className='mb-2 font-bold'>Password</p>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please input your password!' }]}
            >
              <Input.Password placeholder={'Your Password'} />
            </Form.Item>

            <Form.Item name="remember">
              <Checkbox>Remember me</Checkbox>
            </Form.Item>

            <Form.Item>
              <Button className={styles.form_button} type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </div>

        <div className={styles.tiktok}>
          <h2>ticktock</h2>
          <p>
            Introducing ticktock, our cutting-edge timesheet web application designed
            to revolutionize how you manage employee work hours. With tiktock, you
            can effortlessly track and monitor employee attendance and productivity
            from anywhere, anytime, using any internet-connected device.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginComponent;
