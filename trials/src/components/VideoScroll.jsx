// import React, { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import loopVideo from "../assets/video/loopVideo.mp4";

// gsap.registerPlugin(ScrollTrigger);

// export default function VideoScrollPin() {
//   const videoRef = useRef(null);
//   const cardRef=useRef(null);
//   const scrollTriggerInstance = useRef(null);

//   useEffect(() => {
//     const video = videoRef.current;
//     const card=cardRef.current;
//     const cardsArray=card.querySelectorAll(".card")

//     // Create and store the ScrollTrigger instance
//     scrollTriggerInstance.current = ScrollTrigger.create({
//       trigger: video,
//       start: "top top",
//       end: "+=200%", // how long video stays fixed
//       pin: true,
//       pinSpacing: false, // don't create extra space
//       scrub: true,
//     });


//     cardsArray.map((card,i)=>{
//    gsap.to(card,{
        
//     })
//     })
    



//     return () => {
//       // Kill the ScrollTrigger instance on cleanup
//       if (scrollTriggerInstance.current) {
//         scrollTriggerInstance.current.kill();
//         scrollTriggerInstance.current = null;
//       }
//     };
//   }, []);

//   return (
//     <div>
//       {/* Section Before Video */}
//       <section className="h-screen flex items-center justify-center bg-blue-200 text-3xl font-bold">
//         Intro Section
//       </section>

//       {/* Video Layer */}
//       <div ref={videoRef} className="relative min-h-screen">
//         <video
//           src={loopVideo}
//           autoPlay
//           muted
//           loop
//           className="w-full h-full object-cover"
//         />
//       </div>

//       {/* Cards that scroll on top of the pinned video */}
//     <div
//         ref={cardRef}
//         className="relative z-10 -mt-screen min-h-[300vh] flex flex-col items-center space-y-24 pt-[20vh]"
//       >
//         <div className="card h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
//           Card 1
//         </div>
//         <div className="card h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
//           Card 2
//         </div>
//         <div className="card h-64 w-96 flex items-center justify-center text-xl font-bold bg-gray-100 shadow-lg rounded-lg">
//           Card 3
//         </div>
//       </div>

//       {/* Section After Video */}
//       <section className="h-screen flex items-center justify-center bg-green-200 text-3xl font-bold">
//         Outro Section
//       </section>
//     </div>
//   );
// }


