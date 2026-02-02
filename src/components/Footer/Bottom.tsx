import { facebook, instagram, twitter, whatsapp } from "../../assets/images"

function Bottom() {
  return (
    <div className="flex px-20 mt-8 item-center justify-evenly text-white font-serif">
        <h1>Terms & Conditions</h1>
        <h1>Privacy Policy</h1>
        <div className="flex gap-6">
            <img src={facebook} alt="" />
            <img src={instagram} alt="" />
            <img src={whatsapp} alt="" />
            <img src={twitter} alt="" />
        </div>
    </div>
  )
}

export default Bottom