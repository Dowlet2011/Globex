import { Link } from "react-router-dom";

function Links({label} : {label:string}) {
  return (
    <div className=" flex flex-col gap-2">
      <Link to={"/goBack"} className="text-2xl mb-2">
        {label}
      </Link>
      <Link to={"/goBack"} className="text-sm">
        All Women
      </Link>
      <Link to={"/goBack"} className="text-sm">
        Skirts
      </Link>
      <Link to={"/goBack"} className="text-sm">
        T-shirts
      </Link>
      <Link to={"/goBack"} className="text-sm">
        Compared items
      </Link>
      <Link to={"/goBack"} className="text-sm">
        Jackets
      </Link>
    </div>
  );
}

export default Links;
