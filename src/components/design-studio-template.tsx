import React, {useEffect, useRef, useState} from 'react'
import {FaFigma} from 'react-icons/fa'
import {PiSlideshow} from "react-icons/pi";
import {FaAward} from "react-icons/fa6";
import {H6, Span} from "./typography";

// The Google Drive player is never shorter than 300px, so a smaller frame cuts off its bottom, controls included.
// A frame narrower than this is therefore laid out at this width (315px tall) and scaled down to fit.
const MIN_PLAYER_WIDTH = 560

const Video = ({src, title}: {src: string, title: string}) => {
    const box = useRef<HTMLDivElement>(null)
    const [width, setWidth] = useState<number>()

    useEffect(() => {
        if (!box.current) return
        const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
        observer.observe(box.current)
        return () => observer.disconnect()
    }, [])

    const scale = width ? Math.min(1, width / MIN_PLAYER_WIDTH) : 1

    return (
        <div ref={box} className='relative aspect-video w-full overflow-hidden rounded-lg'>
            <iframe
                src={src}
                title={title}
                loading='lazy'
                allowFullScreen
                className='absolute left-0 top-0 origin-top-left'
                style={{width: `${100 / scale}%`, height: `${100 / scale}%`, transform: `scale(${scale})`}}
            />
        </div>
    )
}

const DesignStudioItem = ({team, name, figma, video, slide, award}: {team: string, name: string, figma: string, video: string, slide: string, award?: string | null}) => {
    return (
        <div className="flex flex-col p-4 bg-white space-y-4 border border-gray-200 rounded-lg dark:bg-gray-800 dark:border-gray-700">
            <Video src={video} title={`${name} video`}/>
            <div>
                <Span>Team {team}</Span>
                <H6>{name}</H6>
            </div>
            {
                /** Every card has this row, so an award does not move the video or the text **/
            }
            <div className='flex grow items-end justify-between gap-3'>
                <div className='flex shrink-0 space-x-3'>
                    <a target='_blank'
                       href={figma}
                       aria-label={`Figma prototype of ${name}`}
                       className='text-gray-500 hover:text-gray-900 dark:hover:text-white'>
                        <FaFigma className='h-5 w-5'/>
                    </a>
                    <a target='_blank'
                       href={slide}
                       aria-label={`Slides of ${name}`}
                       className='text-gray-500 hover:text-gray-900 dark:hover:text-white'>
                        <PiSlideshow className='h-5 w-5'/>
                    </a>
                </div>
                {
                    award &&
                    <span className='-my-0.5 inline-flex items-center rounded-full bg-amber-100 px-2 py-1 text-[11px] font-medium leading-4 text-amber-800 md:px-2.5 md:text-xs dark:bg-amber-900 dark:text-amber-200'>
                        <FaAward className='mr-1 h-3.5 w-3.5 shrink-0'/>
                        {award}
                    </span>
                }
            </div>
        </div>
    )
}

export {DesignStudioItem}