/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme')

module.exports = {
    darkMode: 'media',
    content: [
        `./src/pages/**/*.{js,jsx,ts,tsx}`,
        `./src/components/**/*.{js,jsx,ts,tsx}`,
        `./posts/**/*.{md,mdx}`,
        // Add a component here when you start using it
        'node_modules/flowbite-react/lib/esm/components/{Banner,Button,Card,Modal,Timeline}/**/*.js'
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    100: '#66fcf1',
                    300: '#49cbb6',
                    500: '#45a29e'
                }
            },
        },
        fontFamily: {
            sans: [
                '"Inter Variable"', '"Noto Sans KR"',  ...defaultTheme.fontFamily.sans
            ],
            serif: [
                '"Source Serif 4 Variable"', '"Noto Sans KR"', ...defaultTheme.fontFamily.serif
            ],
            body: [
                '"Inter Variable"', '"Noto Sans KR"',  ...defaultTheme.fontFamily.sans
            ],
            mono: [
                '"Ubuntu Mono"',  ...defaultTheme.fontFamily.mono
            ]
        },
    },
    plugins: [
        require('flowbite'),
        require('flowbite/plugin'),
        require('flowbite-typography'),
    ],
}
