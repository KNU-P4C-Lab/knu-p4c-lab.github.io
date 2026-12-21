import { graphql, useStaticQuery } from "gatsby";
import * as React from "react";


const Seo = ({title, description, pathname, image} : {title?: string, description?: string, pathname: string, image?: string}) => {
    const { site } = useStaticQuery(graphql`
        query {
            site {
                siteMetadata {
                    title
                    keywords
                    description
                    siteUrl
                }
            }
        }
    `)
    const metaDescription = (description || site.siteMetadata.description).replace(/\s+/g, ' ').trim()
    const pageUrl = `${site.siteMetadata.siteUrl}${pathname.replace(/\/*$/, '/')}`
    // Generated from the site icon by gatsby-plugin-manifest
    const imageUrl = image || `${site.siteMetadata.siteUrl}/icons/icon-512x512.png`

    return (
        <>
                <meta charSet='UTF-8'/>
                <meta property="og:site_name" content={site.siteMetadata.title}/>
                <meta property="og:type" content='website'/>
                <meta name='keywords' content={site.siteMetadata.keywords}/>
                <meta name='robots' content='index, follow'/>
                <meta name='viewport' content='width=device-width, initial-scale=1.0'/>

                <title>{title ? `${title} | ${site.siteMetadata.title}` : `${site.siteMetadata.title}`}</title>
                <meta property='og:title' content={`${title} | ${site.siteMetadata.title}`}/>
                <meta property="og:locale" content="en_US"/>

                <meta name='description' content={metaDescription}/>
                <meta property='og:description' content={metaDescription}/>

                <link rel='canonical' href={pageUrl}/>
                <meta property='og:url' content={pageUrl}/>

                <meta name='image' content={imageUrl}/>
                <meta property='og:image' content={imageUrl}/>
        </>
    )
}
export default Seo;