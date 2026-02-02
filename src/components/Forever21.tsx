import { Link } from "react-router-dom";
import { forever21 } from "../assets/images";

function Forever21() {
  return (
    <div className="relative">
      <img src={forever21} alt="" />
      <div className="absolute top-40 left-150 font-serif text-white text-center">
        <h1 className="font-mono font-bold text-8xl mb-10">FOREVER 21</h1>
        <h1 className="font-medium text-5xl my-15">Big Fashion Festival</h1>
        <h1 className="font-medium text-5xl mb-20">70% - 80% off</h1>
        <Link
          to={"goBack"}
          className="border border-white rounded-lg py-1 px-6 text-xl font-light transition-all hover:border-black hover:text-black hover:bg-white"
        >
          Explore
        </Link>
      </div>
    </div>
  );
}

export default Forever21;
