import { MoveRight } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const SocialMedia = () => {
  const navigate=useNavigate();
  return (
    <div id="gallery" className="w-full min-h-screen ">
      <div className="flex flex-col justify-center items-center space-y-6 text-center">
        <h2 className="text-7xl">Your Mountain Oasis Awaits</h2>
        <p className="text-2xl max-w-4xl">
          At Qelli, we invite you to experience the harmonious blend of luxury
          and nature. Book your escape today and embark on a journey to
          rejuvenate your senses amidst Indonesia's picturesque mountains.
        </p>
        <button
        onClick={()=>navigate('/gallery')}
        className="shrink-0 px-8 py-3 text-4xl  font-semibold inline-flex items-center gap-2 mt-10">
          See More On Instagram
          <MoveRight size={45} />
        </button>
      </div>
      <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-10">
        <div className="col-span-1">
          <img
            src="https://images.pexels.com/photos/6965316/pexels-photo-6965316.jpeg"
            alt=""
            className="w-full object-cover h-[15rem] md:h-[40rem]"
          />
        </div>
        <div className="col-span-1 md:col-span-2">
          <img
            src="https://images.pexels.com/photos/2097855/pexels-photo-2097855.jpeg"
            alt=""
            className="w-full object-cover h-[15rem] md:h-[40rem]"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://images.pexels.com/photos/31266645/pexels-photo-31266645.jpeg"
            alt=""
            className="w-full object-cover h-[15rem] md:h-[40rem]"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-10">
        <div className="col-span-1">
          <img
            src="https://images.pexels.com/photos/7120751/pexels-photo-7120751.jpeg"
            alt=""
            className="w-full object-cover h-[15rem] md:h-[40rem]"
          />
        </div>
        <div className="col-span-1">
          <img
            src="https://images.pexels.com/photos/4825222/pexels-photo-4825222.jpeg"
            alt=""
            className="w-full object-cover h-[15rem] md:h-[40rem]"
          />
        </div>
        <div className=" col-span-1 md:col-span-2 ">
          <img
            src="https://images.pexels.com/photos/5547270/pexels-photo-5547270.jpeg"
            alt=""
            className="w-full object-cover h-[15rem] md:h-[40rem]"
          />
        </div>
      </div>
    </div>
    </div>
  );
};

export default SocialMedia;
