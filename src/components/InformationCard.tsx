function InformationCard({
  image,
  label,
  description,
}: {
  image: string;
  label: string;
  description: string;
}) {
  return (
    <div className="bg-[#F0F0F0] col-span-1 flex flex-col items-center justify-center py-5 px-5 font-serif rounded-lg">
      <img src={image} alt="" />
      <h1 className="text-custom-gray-200 text-xl my-2 font-[550]">
        {label}
      </h1>
      <p className="text-center">
        {description}
      </p>
    </div>
  );
}

export default InformationCard;
