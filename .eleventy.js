const pluginNavigation = require('@11ty/eleventy-navigation')
const markdownIt = require('markdown-it')

module.exports = function (eleventyConfig) {
    eleventyConfig.addPlugin(pluginNavigation)

    eleventyConfig.addFilter('windhamNavItemActive', function (item, pageUrl) {
        if (!item || pageUrl === undefined || pageUrl === null) return false
        const norm = (u) => {
            if (u === undefined || u === null) return ''
            let s = String(u)
            if (s !== '/' && s.endsWith('/')) s = s.slice(0, -1)
            return s
        }
        const p = norm(pageUrl)
        if (norm(item.url) === p) return true
        const kids = item.children
        if (!kids || !kids.length) return false
        return kids.some((c) => norm(c.url) === p)
    })

    eleventyConfig.addShortcode('yearNow', () => String(new Date().getFullYear()))

    eleventyConfig.setLibrary(
        'md',
        markdownIt({
            html: true,
            breaks: true,
            linkify: true,
            typographer: true
        })
    )

    eleventyConfig.addLayoutAlias('base', 'base.njk')

    eleventyConfig.addPassthroughCopy({
        'src/assets/img': 'assets/img',
        'src/assets/css': 'assets/css',
        'src/assets/js': 'assets/js',
        'src/files': 'files',
        'src/favicon.png': 'favicon.png',
        'src/robots.txt': 'robots.txt'
    })

    eleventyConfig.setDataDeepMerge(true)

    const pathPrefix = process.env.BASE_PATH || '/'

    return {
        pathPrefix,
        dir: {
            input: 'src',
            output: 'dist',
            includes: '_includes',
            layouts: '_layouts',
            data: '_data'
        },
        passthroughFileCopy: true,
        templateFormats: ['njk', 'md', 'html'],
        htmlTemplateEngine: 'njk',
        markdownTemplateEngine: 'njk'
    }
}
