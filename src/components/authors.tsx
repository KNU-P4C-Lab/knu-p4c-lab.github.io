import React from 'react'
import {graphql, useStaticQuery} from 'gatsby'
import {Span} from './typography'

// Lists the authors of a publication, with the members on the People page in bold
const Authors = ({names}: { names: readonly (string | null)[] }) => {
    const {people} = useStaticQuery<Queries.LabMemberNamesQuery>(graphql`
        query LabMemberNames {
            people: allMdx(filter: {fields: {postType: {eq: "people"}}}) {
                nodes {
                    frontmatter {
                        name
                    }
                }
            }
        }
    `)
    const members = new Set(people.nodes.map(node => node.frontmatter?.name?.trim()))

    return (
        <Span>
            {names.map((name, i) =>
                <React.Fragment key={i}>
                    {i > 0 && ', '}
                    {members.has(name?.trim()) ?
                        <strong className='font-semibold text-gray-900 dark:text-white'>{name}</strong> : name}
                </React.Fragment>
            )}
        </Span>
    )
}

export default Authors
