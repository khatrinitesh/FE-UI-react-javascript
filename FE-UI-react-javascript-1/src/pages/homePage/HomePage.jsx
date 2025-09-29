import ApiService1 from "../../components/apiservice/ApiService1";
import Navbar from "../../components/navbar/Navbar";
import HeadTitle from "./../../components/headTitle/HeadTitle";
const HomePage = () => {
  return (
    <div className="homePage spacingContent">
      <div className="container mx-auto">
        <HeadTitle>Home</HeadTitle>
        <Navbar />
        <ApiService1 />
      </div>
    </div>
  );
};

export default HomePage;
