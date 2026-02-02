import { Link } from "react-router-dom";
import Links from "./Links.tsx";
import { logoWhite, mail } from "../../assets/images";
import Bottom from "./Bottom.tsx";

function Footer() {
  return (
    <>
      <div className="bg-[#00071B] py-8 font-serif">
        <div className="px-10">
          <div className="flex items-center gap-5 mb-15">
            <img src={logoWhite} alt="" />
            <h1 className="text-6xl text-white">Globex</h1>
          </div>
          <div className="grid grid-cols-7 text-white mx-30">
            <Links label="Women" />
            <Links label="Men" />
            <Links label="Kids" />
            <Links label="Shopping" />
            <Links label="More Links" />
            <div className="col-span-2">
              <h1 className="text-2xl mb-2">Stay In Touch</h1>
              <Link to={"/goBack"} className="text-sm">
                Stay in touch to get special offers, free giveaways and once in
                a lifetime deals
              </Link>
              <div className="relative mt-3">
                <div className="absolute inset-y-0 left-0 flex items-center pl-4">
                  <img src={mail} alt="" />
                </div>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-transparent border pl-16 py-2 text-white text-lg focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[0.1px] bg-white mt-15"></div>
        <Bottom />
      </div>
    </>
  );
}

export default Footer;
