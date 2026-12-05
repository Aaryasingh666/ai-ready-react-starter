import Layout from "@/components/layout/Layout";
import UserTabs from "@/components/user/UserTabs";

const Home = () => {
  return (
    <>
      {/* title, meta tags for SEO */}
      <title>home page here</title>
      <meta name="description" content="" />
      <meta name="keywords" content="" />
      <meta name="author" content="" />

      <Layout>
        <h1>home page</h1>
        <UserTabs />
      </Layout>
    </>
  );
};

export default Home;
