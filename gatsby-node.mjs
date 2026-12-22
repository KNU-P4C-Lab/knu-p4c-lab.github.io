import path from 'path'
import readingTime from 'reading-time'
import slugify from 'slugify'

const TYPES = ['lectures', 'news', 'people', 'projects', 'publications', 'notice']

const RE_TYPES = TYPES.reduce((res, item) => {
    res[item]  = RegExp(`/posts/${item}`)
    return res
}, {})

// The address comes from the file name, so renaming a post changes its address.
// Do not use node.id here: it depends on the absolute path of the checkout.
const toSlug = (filePath) => {
    const slug = slugify(path.parse(filePath).name, {lower: true, strict: true})
    if (!slug) {
        throw new Error(`Use Latin letters or digits in the file name to give this post an address: ${filePath}`)
    }
    return slug
}

// Declared so that the notice can leave shortTitle out without breaking the build
export const createSchemaCustomization = ({actions}) => {
    actions.createTypes(`
        type Mdx implements Node {
            frontmatter: MdxFrontmatter
        }
        type MdxFrontmatter {
            shortTitle: String
        }
    `)
}

export const onCreateNode = async ({ node, actions}) => {
    const { createNodeField } = actions
    if (node.internal.type === 'Mdx') {
        const absolutePath = node.internal.contentFilePath || ''
        const type = TYPES.find((type) => RE_TYPES[type].test(absolutePath))
        if (type) {
            if (type !== 'notice') {
                createNodeField({node: node, name: 'postType', value: type})
                createNodeField({node: node, name: 'sitePath', value: `/${type}/${toSlug(absolutePath)}`})
            } else {
                createNodeField({node: node, name: 'postType', value: 'notice'})
                createNodeField({node: node, name: 'sitePath', value: `/notice`})
            }
        }
        createNodeField({node, name: `timeToRead`, value: readingTime(node.body)})
    }
}

// flowbite-react does not declare itself free of side effects, so without this rule
// the whole library is bundled instead of the few components in use.
export const onCreateWebpackConfig = ({actions}) => {
    actions.setWebpackConfig({
        module: {
            rules: [{test: /[\\/]node_modules[\\/]flowbite-react[\\/]/, sideEffects: false}]
        }
    })
}

export const createPages = async ({graphql, actions, reporter}) => {
    const { createPage } = actions
    const result = await graphql(`
        query createPages {
            allMdx {
                nodes {
                    id
                    fields {
                        postType
                        sitePath
                    }
                    internal {
                        contentFilePath
                    }
                }
            }
        }
    `)
    const { allMdx } = result.data

    const sources = new Map()

    allMdx.nodes.forEach(node => {
        const {sitePath} = node.fields
        if (sources.has(sitePath)) {
            reporter.panicOnBuild(`Two posts share the address ${sitePath}:\n${sources.get(sitePath)}\n${node.internal.contentFilePath}`)
        }
        sources.set(sitePath, node.internal.contentFilePath)

        const templatePath = path.resolve(`src/components/${node.fields.postType}-template.tsx`)

        if (node.fields.sitePath) {
            createPage({
                path: node.fields.sitePath,
                component: `${templatePath}?__contentFilePath=${node.internal.contentFilePath}`,
                context: {
                    id: node.id
                }
            })
        }
    })
}