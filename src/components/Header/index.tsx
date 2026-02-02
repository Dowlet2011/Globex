import Navbar from "./Navbar";
import RightBar from "./RightBar";

function Header() {
  return (
    <>
      <div className="bg-white shadow shadow-5xl flex justify-center items-center sticky top-0 z-10">
        <div className="container flex items-center justify-between py-2">
          <Navbar />
          <RightBar />
        </div>
      </div>
    </>
  );
}

export default Header;
