import { review, star, starFill } from "../assets/images";

function ReviewMessages() {
  return (
      <div className="shadow-md rounded p-6 flex flex-col items-center justify-center text-center text-custom-gray-200">
        <img className="rounded-full" src={review} alt="" />
        <div className="flex gap-0.5 my-5">
          <img className="w-5" src={starFill} alt="" />
          <img className="w-5" src={starFill} alt="" />
          <img className="w-5" src={starFill} alt="" />
          <img className="w-5" src={starFill} alt="" />
          <img className="w-4.5" src={star} alt="" />
        </div>
        <p className="font-serif">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
          rem temporibus necessitatibus nostrum? Accusantium est, aperiam quam
          in nam maxime numquam nemo molestiae doloremque! Aspernatur
          consequatur, iste atque inventore ut est fugiat adipisci
          reprehenderit. Accusantium, esse dolore hic harum quas soluta.
          Consequatur ipsum ab error, dolorum repudiandae unde officiis
          reprehenderit.
        </p>
      </div>
  );
}

export default ReviewMessages;
