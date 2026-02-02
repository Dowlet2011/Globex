import AboutUs from "../components/AboutUs";
import Banner from "../components/Banner";
import DealsOfTheDay from "../components/DealsOfTheDay";
import FeaturedBlogs from "../components/FeaturedBlogs";
import Footer from "../components/Footer/Footer";
import Forever21 from "../components/Forever21";
import Information from "../components/Information";
import Invite from "../components/Invite";
import Reviews from "../components/Reviews";
import ShopByCategories from "../components/ShopByCategories";
import TrendingNow from "../components/TrendingNow";
import TrendingOffers from "../components/TrendingOffers";

function Main() {
  return (
    <>
      <Invite />
      <Banner />
      <TrendingNow />
      <DealsOfTheDay />
      <TrendingOffers />
      <Forever21 />
      <ShopByCategories />
      <Reviews />
      <FeaturedBlogs />
      <Information />
      <AboutUs />
      <Footer />
    </>
  );
}

export default Main;
