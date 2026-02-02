import { Link } from "react-router-dom";
import { aboutUs } from "../assets/images";

function AboutUs() {
  return (
    <div className="my-12 px-10">
      <Link
        to={"/goBack"}
        className="text-[32px] font-serif text-custom-gray-200 mb-5 block"
      >
        About Us
      </Link>
      <div className="grid grid-cols-2 gap-10">
        <div className="col-span-1 font-serif text-custom-gray-200">
          <h1 className="font-[550] text-3xl">Businnes Name</h1>
          <p className="text-lg my-5">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus
            omnis, ab, possimus, animi est ratione voluptates aperiam nulla
            itaque quae atque illum beatae aliquam doloribus quaerat? Assumenda
            adipisci similique vel, doloribus maiores aliquid voluptates iusto
            nostrum maxime recusandae? Vitae, qui omnis! Accusamus, ab minima
            quam tempore velit distinctio sit iure quae quasi. Ipsum iusto vero
            officia nisi provident, ex, quos maxime nihil fugit excepturi alias
            explicabo, facere consequatur! Harum quo dolor excepturi
            necessitatibus veniam quaerat esse? Voluptatum, adipisci ipsam
            fugiat soluta nemo tempore officiis rem repudiandae officia. Sint
            necessitatibus aliquid tenetur. Dolorum commodi unde aperiam.
            Voluptas est odit quam delectus aliquam dolor commodi iusto ratione
            corporis voluptatum explicabo magni obcaecati perferendis
            exercitationem impedit dolorem officiis vitae distinctio quis ut,
            similique ullam aspernatur. Saepe quas dignissimos blanditiis
            dolore, sapiente eius aliquid alias, totam excepturi sed amet
            reprehenderit vel quos, fugit repudiandae explicabo eaque fugiat
            dolor id. Magnam velit optio aperiam ullam?
          </p>
          <h1 className="text-xl font-semibold mb-1">Contact Information</h1>
          <p>+993 65 699453</p>
          <p className="mt-1 mb-4">Something@random.com</p>
          <Link to={'goBack'} className="py-1 px-6 border-[1.5px] border-custom-gray-200 rounded">Directions</Link>
        </div>
        <div className="col-span-1">
          <img className="w-full h-full" src={aboutUs} alt="" />
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
