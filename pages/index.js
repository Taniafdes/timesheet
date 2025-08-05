import { getSession } from 'next-auth/react';
import LoginComponent from '../components/login/LoginComponent';

export default function Home() {
  return <LoginComponent />;
}

export async function getServerSideProps(context) {
  const session = await getSession(context);

  if (session) {
    return {
      redirect: {
        destination: '/dashboard',
        permanent: false,
      },
    };
  }

  return {
    props: {},
  };
}
