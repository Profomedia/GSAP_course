import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";

const GsapTimeline = () => {
    const timeline = gsap.timeline({
        repeat: -1,
        repeatDelay: 1,
        yoyo: true,
    });

    useGSAP(() => {
        timeline.to("#yellow-box", {
            x: 250,
            rotation: 360,
            duration: 2,
            ease: "back.inOut",
        });

        timeline.to("#yellow-box",{
            y:100,
            scale:2,
            rotation: 360,
            borderRadius:'100%',
            duration:2,
            ease: 'back.inOut'
        })
        timeline.to('#yellow-box',{
            y:0,
            scale:1,
            rotation:360, 
            borderRadius: '8px',
            duration:2,
            ease: 'back.inOut'
        })
        timeline.to('#yellow-box',{
            x:500,
            scale:1,
            rotation:360, 
            borderRadius: '8px',
            duration:2,
            ease: 'back.inOut'
        })
    });
    return (
        <main>
            <h1>Gsap timeline</h1>
            <div className="mt-5 text-gray-200">
                <div className="mt-5 space-y-10">
                    <button onClick={()=>{
                        timeline.paused() ? timeline.play() : timeline.pause()
                    }}>Play/Pause</button>
                </div>
                <div className="mt-2">
                    <div
                        id="yellow-box"
                        className="w-20 h-20 bg-yellow-500 rounded-lg"
                    ></div>
                </div>
            </div>
        </main>
    );
};

export default GsapTimeline;
