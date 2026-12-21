import * as React from 'react'
import { renderToString } from 'react-dom/server'
import inter from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'
import sourceSerif from '@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2'

// Gatsby's default streaming renderer (React 18) leaves null characters inside Korean text,
// which corrupts words and heading ids.
export const replaceRenderer = ({ bodyComponent, replaceBodyHTMLString }) => {
    replaceBodyHTMLString(renderToString(bodyComponent))
}

export const onRenderBody = ({ setHtmlAttributes, setHeadComponents }) => {
    setHtmlAttributes({ lang: 'en' })
    // Both fonts are visible as soon as any page opens
    setHeadComponents([inter, sourceSerif].map(href =>
        React.createElement('link', {
            key: href, rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous', href
        })
    ))
}
