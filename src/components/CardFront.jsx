import React from "react";

const CardFront = ({ cardNumber, cardName, expiry }) => {
  return (
    
<div className="absolute top-60 left-50 transform -translate-x-1/2 z-999 md:top-58 md:right-[32rem] md:left-auto md:-translate-x-1/2 md:-translate-y-1/2">

<div className="w-[360px] h-[230px] sm:w-[360px] sm:h-[210px] md:w-[447px] md:h-[245px] rounded-xl bg-gradient-to-br from-[#494EEA] via-[#C340E2] to-[#FF8B62] relative overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#54A9F7]/40 to-[#4D2D8D]/60 mix-blend-screen" />
         
         <div className="flex flex-row items-center space-x-4">
      <div className="bg-white m-8 rounded-full w-12 h-12"></div>
      <div className="rounded-full border border-white p-2 bg-[#494EEA] w-6 h-6"></div>
      </div>

        <div className="absolute inset-0 p-6 text-white font-semibold text-xl">
         <div className="flex flex-col justify-between mt-32 text-sm">
            
            <p className="tracking-widest text-lg md:text-xl">{cardNumber || "0000 0000 0000 0000 0000"}</p>

            <div className="flex flex-row justify-between mt-4 text-sm uppercase tracking-wide">
              <p>{cardName || "Funmilola Akanbi"}</p>
              <p>{expiry || "00/00"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardFront;
















