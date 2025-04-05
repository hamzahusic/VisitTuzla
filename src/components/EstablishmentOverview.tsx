"use client"

import useEmblaCarousel from "embla-carousel-react";
import Arrow from '@/assets/icons/arrow-white.png'
import NavigationIcon from '@/assets/icons/Navigation.png'
import { useCallback } from "react";
import Image from "next/image";
import { useEstablishmentContext } from "./EstablishmentsContext";

const   EstablishmentOverview = () => {

    const [emblaRef, emblaApi] = useEmblaCarousel({ skipSnaps: true })
    const { establishmentOverview, setCurrentEstablishment, setEstablishmentsOverview } = useEstablishmentContext()

    const scrollPrev = useCallback(() => {
        if (emblaApi) {
          emblaApi.scrollPrev()
        }
      }, [emblaApi])
    
      const scrollNext = useCallback(() => {
        if (emblaApi) {
          emblaApi.scrollNext()
        }
      }, [emblaApi])

    const handleGetDirection = () => {
        setCurrentEstablishment(establishmentOverview)
        setEstablishmentsOverview(undefined)
    }

    return (
        <div className="pt-[20px]">
            <div>
                {/* Embla, description and review*/}
                <div className="md:flex justify-between md:gap-[32px] items-center">
                    {establishmentOverview ?
                        <div className="relative">
                                <div className="embla max-w-[422px] max-h-[247px] object-cover rounded-[10px]" ref={emblaRef}>
                                    <div className="embla__container">
                                        {
                                        establishmentOverview.images.map((establishment) => (
                                                <div className="embla__slide" key={establishment + new Date().getMilliseconds()}>
                                                    <img src={establishment} alt="establishment image" />
                                                </div>
                                            ))
                                        }
                                    </div>
                                </div> 
                            <button
                                className="embla__prev absolute left-[-10px] top-[40%] rounded-full border border-black/20 bg-black/25 p-[12px_14px_12px_12px]"
                                onClick={scrollPrev}
                            >
                                <Image src={Arrow} width={30} height={30} alt="Arrow icon left" />
                            </button>
                            <button
                                className="embla__next absolute right-[-10px] top-[40%] rounded-full border border-black/20 bg-black/25 p-[12px_12px_12px_14px]"
                                onClick={scrollNext}
                            >
                                <Image
                                    src={Arrow}
                                    width={30}
                                    height={30}
                                    alt="Arrow icon right"
                                    className="rotate-180"
                                />
                            </button>
                        </div>
                    : 
                        <img src="/no-image-available.jpg" alt="No image available" className="max-w-[422px] max-h-[247px] object-cover rounded-[10px]"/>
                    }
                    <div className="max-w-[330px]">
                        <div>
                            <p className=" font-semibold mb-[14px]">Description</p>
                            <p>{establishmentOverview ? establishmentOverview.description : "No description for this establishment"}</p>
                        </div>
                        <div className="mt-[12px]">
                            <p>Leave star review : ⭐ ⭐ ⭐ ⭐ ⭐</p>
                        </div>
                    </div>
                </div>
                {/* Comments*/}
                <div className="pt-[32px] max-w-[422px]">
                    <p>Comment 1</p>
                    <p>Comment 2</p>
                    <p>Comment 3</p>
                    <p>Comment 4</p>
                    <p>Comment 5</p>
                </div>
            </div>
            <div className="flex justify-end">
                <button className="bg-[#118FF0] text-white rounded-[10px] pl-[30px] pr-[23px] py-[10px] text-[15px] flex items-center justify-center gap-[10px]" onClick={handleGetDirection}>
                    Get directions
                    <Image
                        src={NavigationIcon}
                        width={18}
                        height={18}
                        alt="Navigation icon"
                    />
                </button>
            </div>
        </div>
     );
}
 
export default EstablishmentOverview;