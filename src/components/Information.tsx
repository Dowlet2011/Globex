import {
  bestSeller,
  cargoTruck,
  flag,
  headphones,
  package as package_,
} from "../assets/images";
import InformationCard from "./InformationCard";

function Information() {
  return (
    <div className="grid grid-cols-5 gap-10 mx-10 mb-10 mt-20">
      <InformationCard
        image={flag}
        label="Locally Owned"
        description="We have local business and sell best quality clothes"
      />
      <InformationCard
        image={cargoTruck}
        label="Fast Delivery"
        description="We provide fast delivery to our customers"
      />
      <InformationCard
        image={package_}
        label="Easy Return"
        description="We provide easy return policy."
      />
      <InformationCard
        image={headphones}
        label="Online Support"
        description="We give 24/7 online support"
      />
      <InformationCard
        image={bestSeller}
        label="Best Offers"
        description="We give best offers to our customers"
      />
    </div>
  );
}

export default Information;
