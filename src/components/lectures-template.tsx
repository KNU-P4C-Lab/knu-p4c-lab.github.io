import React, {useMemo} from 'react'
import {PageProps, graphql, HeadProps} from 'gatsby'
import Layout from "./layout";
import Seo from "./seo";
import {H2, PFirst, Span} from "./typography";
import MdxTemplate from "./mdx-template";
import {TocBox, TocItem, TocSidebar} from "./toc";

const LectureTemplate = ({data, children}: PageProps<Queries.LectureTemplateQuery>) => {
    const { lecture } = data
    const toc = (lecture?.tableOfContents?.items || []) as TocItem[]
    const sections = useMemo(() => toc.flatMap(part => part.items || []), [lecture])

    return (
        <Layout activeLink='lectures'>
            <div className='relative'>
                {sections.length > 0 && <TocSidebar items={toc} sections={sections}/>}
                <div className='flex flex-col text-base items-start font-serif space-y-2'>
                    <Span
                        className='capitalize'>{lecture?.frontmatter?.year || ''} {lecture?.frontmatter?.semester || ''}</Span>
                    <H2 className='font-sans'>{lecture?.frontmatter?.title || ''} {lecture?.frontmatter?.division && `(${lecture?.frontmatter?.division || ''})`}</H2>
                    <PFirst>{lecture?.frontmatter?.description}</PFirst>
                </div>
                <hr className='my-6'/>
                {sections.length > 0 && <TocBox items={toc}/>}
                <MdxTemplate>
                    {children}
                </MdxTemplate>
            </div>
        </Layout>
    )
}

export const pageQuery = graphql`
    query LectureTemplate($id: String) {
        lecture: mdx(id: { eq: $id }) {
            frontmatter {
                code
                title
                year
                semester
                division
                description
            }
            tableOfContents
        }
    }
`

export const Head = ({data, location}: HeadProps<Queries.LectureTemplateQuery>) =>
    <Seo
        pathname={location.pathname}
        title={`Lecture - ${[data.lecture?.frontmatter?.year, data.lecture?.frontmatter?.title].filter(Boolean).join(' ')}`}
        description={data.lecture?.frontmatter?.description || ''}
    />

export default LectureTemplate
