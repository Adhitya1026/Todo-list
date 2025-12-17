function Card() {

  const cardData = [
    { top: "23", bottom: "Chennai", bg: { backgroundColor: "purple" } },
    { top: "December 20", bottom: "14:52:35", bg: { backgroundColor: "orange" } },
    { top: "Built Using", bottom: "React", bg: { backgroundColor: "skyblue" } }
  ];

  return (
    <div className="flex justify-between flex-wrap">
      {cardData.map((data, index) => (
        <div
          key={index}
          style={data.bg}
          className="px-12 py-8 rounded-2xl mt-6 text-center mx-3 text-white grow"
        >
          <h1 className="text-xl font-semibold">{data.top}</h1>
          <p>{data.bottom}</p>
        </div>
      ))}
    </div>
  );
}

export default Card;
