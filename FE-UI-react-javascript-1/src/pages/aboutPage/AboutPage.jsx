import HeadTitle from "../../components/headTitle/HeadTitle";

const AboutPage = () => {
  const name = "nitesh khatri";
  return (
    <div className="aboutPage spacingContent">
      <div className="container mx-auto">
        <HeadTitle>About</HeadTitle>
        {name}
      </div>
    </div>
  );
};

export default AboutPage;
