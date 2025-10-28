import React from "react";
import Wrapper from "../Components/Wrapper";
import { Search } from "lucide-react";

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      title: "Mobile App",
      width: 400,
      height: 450,
      bg: "bg-blue-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 2,
      title: "Template Project",
      width: 400,
      height: 400,
      bg: "bg-green-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 3,
      title: "Wordpress Development",
      width: 400,
      height: 650,
      bg: "bg-purple-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 4,
      title: "Magento Project",
      width: 350,
      height: 300,
      bg: "bg-red-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 5,
      title: "Mobile App",
      width: 400,
      height: 700,
      bg: "bg-yellow-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 6,
      title: "Template Project",
      width: 400,
      height: 500,
      bg: "bg-pink-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 7,
      title: "Web Development",
      width: 400,
      height: 250,
      bg: "bg-indigo-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 8,
      title: "Shopify Project",
      width: 400,
      height: 620,
      bg: "bg-teal-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 9,
      title: "Prestashop site",
      width: 400,
      height: 630,
      bg: "bg-orange-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 10,
      title: "Python Development",
      width: 400,
      height: 450,
      bg: "bg-amber-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 11,
      title: "HTML Project",
      width: 400,
      height: 665,
      bg: "bg-lime-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
    {
      id: 12,
      title: "Web Development",
      width: 400,
      height: 390,
      bg: "bg-cyan-400",
      img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
    },
  ];

  const openLightbox = (title) => {
    alert(`Opening lightbox for: ${title}`);
    // In a real implementation, you would use a lightbox library here
  };
  return (
    <Wrapper>
      <div className="mt-25 px-10">
        <div
          className="h-[32rem] w-full bg-cover bg-center opacity-25 [clip-path:polygon(100%_0,100%_100%,50%_87%,0_100%,0_0)] "
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg')",
          }}></div>
        <div className="mt-15 px-8">
          <div className=" flex justify-center">
            <h2 className="text-7xl font-medium">Latest Gallery</h2>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 mt-10">
            {galleryItems.map((item) => (
              <div
                key={item.id}
                className={`break-inside-avoid   rounded-b-xl overflow-hidden relative group cursor-pointer ${item.bg} rounded-2xl`}
                onClick={() => openLightbox(item.title)}
                style={{ height: `${item.height}px` }}>
                    <div className="absolute w-full h-full flex justify-center items-center inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Search size={50} className="text-white"/>
                    </div>
                <img
                  src={item.img}
                  alt=""
                  className="h-full w-full object-cover rounded-2xl"
                />
                

                {/* <div className="w-full h-full flex items-center justify-center">
                  <span className="text-white text-lg font-medium p-4 text-center">
                    {item.title}
                    <br />
                    {item.width}×{item.height}px
                  </span>
                </div> */}
                {/* <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <span className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium text-lg">
                    View {item.id}
                  </span>
                </div> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default Gallery;

// import React from "react";

// const Gallery = () => {
//   const galleryItems = [
//     {
//       id: 1,
//       title: "Mobile App",
//       width: 400,
//       height: 600,
//       bg: "bg-blue-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 2,
//       title: "Template Project",
//       width: 400,
//       height: 400,
//       bg: "bg-green-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 3,
//       title: "Wordpress Development",
//       width: 400,
//       height: 500,
//       bg: "bg-purple-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 4,
//       title: "Magento Project",
//       width: 400,
//       height: 300,
//       bg: "bg-red-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 5,
//       title: "Mobile App",
//       width: 400,
//       height: 700,
//       bg: "bg-yellow-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 6,
//       title: "Template Project",
//       width: 400,
//       height: 450,
//       bg: "bg-pink-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 7,
//       title: "Web Development",
//       width: 400,
//       height: 550,
//       bg: "bg-indigo-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 8,
//       title: "Shopify Project",
//       width: 400,
//       height: 350,
//       bg: "bg-teal-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 9,
//       title: "Prestashop site",
//       width: 400,
//       height: 650,
//       bg: "bg-orange-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 10,
//       title: "Python Development",
//       width: 400,
//       height: 400,
//       bg: "bg-amber-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 11,
//       title: "HTML Project",
//       width: 400,
//       height: 500,
//       bg: "bg-lime-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//     {
//       id: 12,
//       title: "Web Development",
//       width: 400,
//       height: 600,
//       bg: "bg-cyan-400",
//       img: "https://images.pexels.com/photos/32296411/pexels-photo-32296411.jpeg",
//     },
//   ];

//   const openLightbox = (title) => {
//     alert(`Opening lightbox for: ${title}`);
//     // In a real implementation, you would use a lightbox library here
//   };

//   return (
//     <section className="py-16 md:py-20 lg:py-24 px-4 bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-medium text-gray-900">
//             Latest <span className="text-orange-600">Gallery</span>
//           </h2>
//         </div>

//         <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
//           {galleryItems.map((item) => (
//             <div
//               key={item.id}
//               className={`break-inside-avoid rounded-xl overflow-hidden relative group cursor-pointer ${item.bg}`}
//               onClick={() => openLightbox(item.title)}
//               style={{ height: `${item.height}px` }}>
//               <img
//                 src={item.img}
//                 alt=""
//                 className="h-full w-full object-cover"
//               />

//               {/* <div className="w-full h-full flex items-center justify-center">
//                 <span className="text-white text-lg font-medium p-4 text-center">
//                   {item.title}
//                   <br />
//                   {item.width}×{item.height}px
//                 </span>
//               </div> */}
//               <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
//                 <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-medium text-lg">
//                   View {item.title}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Gallery;
