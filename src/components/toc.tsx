import React, {useEffect, useRef, useState} from 'react'

export type TocItem = {
    url?: string
    title?: string
    items?: TocItem[]
}

const LINK_CLASS = 'block py-1 hover:text-gray-900 dark:hover:text-white'
const ACTIVE_CLASS = 'block py-1 font-medium text-cyan-600 dark:text-primary-100'

const targetOf = (url?: string) => url ? document.getElementById(decodeURIComponent(url.slice(1))) : null

// The section being read is the last one whose heading has reached the navigation bar
const useActiveSection = (sections: TocItem[]) => {
    const [active, setActive] = useState<string>()

    useEffect(() => {
        const update = () => {
            // The last headings cannot reach the bar when little text follows them
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
            const reached = sections.filter(s => (targetOf(s.url)?.getBoundingClientRect().top ?? Infinity) < 200)
            setActive((atEnd ? sections : reached).slice(-1)[0]?.url)
        }
        update()
        window.addEventListener('scroll', update, {passive: true})
        return () => window.removeEventListener('scroll', update)
    }, [sections])

    return active
}

const Sections = ({items, active, listClass}: { items: TocItem[], active?: string, listClass?: string }) =>
    <>
        {items.map(part =>
            <div key={part.url} className='mb-4 last:mb-0'>
                <a href={part.url} className='block py-1 font-semibold text-gray-900 dark:text-white'>{part.title}</a>
                <ul className={listClass}>
                    {part.items?.map(section =>
                        <li key={section.url}>
                            <a href={section.url}
                               aria-current={section.url === active ? 'true' : undefined}
                               className={section.url === active ? ACTIVE_CLASS : LINK_CLASS}>{section.title}</a>
                            {section.url === active && section.items &&
                                <ul className='mb-1 ml-1 border-l border-gray-200 pl-3 text-xs dark:border-gray-700'>
                                    {section.items.map(topic =>
                                        <li key={topic.url}><a href={topic.url} className={LINK_CLASS}>{topic.title}</a></li>
                                    )}
                                </ul>
                            }
                        </li>
                    )}
                </ul>
            </div>
        )}
    </>

// A box that opens above the text. Used where there is no room beside the text.
export const TocBox = ({items}: { items: TocItem[] }) =>
    <details className='mb-6 rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-500 min-[1400px]:hidden dark:border-gray-700 dark:text-gray-400'>
        <summary className='cursor-pointer font-semibold text-gray-900 dark:text-white'>Contents</summary>
        <nav aria-label='Contents' className='mt-3'>
            <Sections items={items} listClass='sm:grid sm:grid-cols-3 sm:gap-x-6'/>
        </nav>
    </details>

// A list that follows the reader beside the text. The parent has to be positioned.
export const TocSidebar = ({items, sections}: { items: TocItem[], sections: TocItem[] }) => {
    const active = useActiveSection(sections)
    const nav = useRef<HTMLElement>(null)

    useEffect(() => {
        const link = nav.current?.querySelector<HTMLElement>('[aria-current]')
        if (nav.current && link) {
            nav.current.scrollTop = link.offsetTop - nav.current.clientHeight / 2
        }
    }, [active])

    return (
        <aside className='absolute left-full top-0 ml-6 hidden h-full w-56 min-[1400px]:block'>
            <nav ref={nav} aria-label='Contents'
                 className='sticky top-44 max-h-[calc(100vh-13rem)] overflow-y-auto text-sm text-gray-500 [scrollbar-width:thin] dark:[color-scheme:dark] dark:text-gray-400'>
                <Sections items={items} active={active}/>
            </nav>
        </aside>
    )
}
