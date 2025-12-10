import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { use } from "react";

const GsapTo = () => {
  useGSAP(() => {
  gsap.to('#blue-box',{
    x:250,
    repeat:-1,
    yoyo:true,
    rotation:360,
    duration:2,
    ease: "elastic"
  })
  },[]);
    return (
        <main>
            <h1>Gsap To</h1>
            <div className="mt-5 text-gray-200">
                <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Similique perferendis quibusdam laboriosam suscipit totam
                    magnam delectus alias sit, fugiat doloribus animi molestiae
                  
                </p>
                <div className="mt-2">
                  <div id="blue-box" className="w-20 h-20 bg-blue-500 rounded-lg"></div>
                </div>
            </div>
        </main>
    );
};

export default GsapTo;
