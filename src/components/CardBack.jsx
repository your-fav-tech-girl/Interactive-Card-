import back from "../../src/assets/back.png";

const CardBack = ({ cvc = "000" }) => {

  return (
    <div className="w-[360px] h-[230px] sm:w-[380px] sm:h-[230px] md:w-[447px] md:h-[245px] rounded-xl absolute top-26 left-1/2 transform -translate-x-1/2 z-0 md:top-99 md:right-[42rem] md:left-auto md:-translate-x-0">

      <img
        src={back}
        alt="Card back"
        className="w-full h-full object-cover rounded-xl"
      />
      <p className="absolute top-[105px] right-[50px] text-white font-semibold tracking-widest text-sm">
        {cvc || "000"}
      </p>
    </div>
  );
};

export default CardBack;