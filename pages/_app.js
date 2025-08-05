import 'bootstrap/dist/css/bootstrap.min.css';
import 'antd/dist/antd.css';
import '/public/style/global.css';
import '/public/fontawesome/css/all.min.css';
import Head from 'next/head';
import MainLayout from '../components/layout/MainLayout';
import NavbarComponent from '../components/nav/NavbarComponent';
import { SessionProvider } from 'next-auth/react';
import { useRouter } from 'next/router';

function MyApp({ Component, pageProps }) {
  const { session, ...rest } = pageProps;
  const router = useRouter();

  const noNavbarRoutes = ['/login', '/'];

  return (
    <SessionProvider session={session}>
      <MainLayout>
        <Head>
          <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
          <title>Timesheet</title>
          <meta charSet="UTF-8" />
          <meta name="keywords" content="Tiktock" />
          <meta name="author" content="Ticktock" />
          <meta name="viewport" content="initial-scale=1.0, width=device-width" />
          <meta name="title" content="Ticktock" />
          <meta name="description" content="Ticktock" />
          <meta name="robots" content="index, follow" />
          <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
          <meta name="language" content="English" />
          <meta name="revisit-after" content="15 days" />
        </Head>

        {!noNavbarRoutes.includes(router.pathname) && <NavbarComponent />}

        <Component {...rest} />
      </MainLayout>
    </SessionProvider>
  );
}

MyApp.getInitialProps = async ({ Component, ctx }) => {
  const pageProps = Component.getInitialProps ? await Component.getInitialProps(ctx) : {};
  return { pageProps: pageProps };
};

export default MyApp;
