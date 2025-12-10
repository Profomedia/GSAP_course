import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
const GsapScrollTrigger = () => {
    gsap.registerPlugin(ScrollTrigger);
    const scrollRef = useRef();

    useGSAP(() => {
      const boxes = gsap.utils.toArray(scrollRef.current.children);

      boxes.forEach(box =>{
        gsap.to(box,{
          x:150,
          rotation: 360,
          borderRadius:'100%',
          scale:1.5,
          scrollTrigger:{
            trigger:box,
            start: 'bottom bottom',
            end: 'top 10%',
            scrub:true,
          },
          ease: 'power1.inOut'
        })
      })
    }, []);
    return (
        <main>
            <h1>Gsap Scroll Trigger</h1>
            <p className="mt-5 text-gray-200">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Laboriosam nulla amet assumenda voluptatum officia officiis
                molestias culpa temporibus possimus, ad quisquam magnam
                quibusdam autem iste laudantium quis consectetur tempore omnis?
            </p>
            <p className="mt-5 text-gray-100">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia,
                architecto voluptatibus? Labore sint fugiat eius ducimus debitis
                blanditiis veritatis dolorum expedita libero quas officiis
                sapiente qui explicabo recusandae accusamus et placeat, minima
                magni quos, velit cumque? Nisi est vero illo dicta et non ex
                dolore eius. Error veritatis nesciunt id!
            </p>
            <p className="mt-5 text-gray-200">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Laboriosam nulla amet assumenda voluptatum officia officiis
                molestias culpa temporibus possimus, ad quisquam magnam
                quibusdam autem iste laudantium quis consectetur tempore omnis?
            </p>
            <p className="mt-5 text-gray-100">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia,
                architecto voluptatibus? Labore sint fugiat eius ducimus debitis
                blanditiis veritatis dolorum expedita libero quas officiis
                sapiente qui explicabo recusandae accusamus et placeat, minima
                magni quos, velit cumque? Nisi est vero illo dicta et non ex
                dolore eius. Error veritatis nesciunt id!
            </p>
            <div className="mt-5 w-full" ref={scrollRef}>
                <div className="box h-20 w-20 mt-10 bg-blue-200"></div>
                <div className="box h-20 w-20 mt-10 bg-blue-300"></div>
                <div className="box h-20 w-20 mt-10 bg-blue-500"></div>
            </div>
        </main>
    );
};

export default GsapScrollTrigger;
