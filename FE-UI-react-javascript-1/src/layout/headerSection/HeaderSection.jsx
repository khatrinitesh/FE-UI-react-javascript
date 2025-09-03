import TopNavigation from "../../components/topNavigation/TopNavigation";

const HeaderSection = () => {
  return (
    <header className="header py-[10px] bg-black">
      <div className="container mx-auto">
        <div className="innerHeader flex items-center justify-between">
          <div className="logoBlock text-white">Logo</div>
          <TopNavigation />
        </div>
      </div>
    </header>
  );
};

export default HeaderSection;
