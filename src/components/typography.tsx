import React from 'react'
import { twMerge } from 'tailwind-merge'
import {Link} from "gatsby";

type HeadingProps = React.ComponentPropsWithoutRef<'h1'>

const H1 = ({children, className, ...props}: HeadingProps) =>
    <h1 {...props} className={twMerge('text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight', className)}>{children}</h1>

const H2 = ({children, className, ...props}: HeadingProps) =>
    <h2 {...props} className={twMerge('text-4xl font-bold text-gray-900 dark:text-white tracking-tight', className)}>{children}</h2>

const H3 = ({children, className, ...props}: HeadingProps) =>
    <h3 {...props} className={twMerge('text-3xl font-bold text-gray-900 dark:text-white tracking-tight', className)}>{children}</h3>

const H4 = ({children, className, ...props}: HeadingProps) =>
    <h4 {...props} className={twMerge('text-2xl font-bold text-gray-900 dark:text-white tracking-tight', className)}>{children}</h4>

const H5 = ({children, className, ...props}: HeadingProps) =>
    <h5 {...props} className={twMerge('text-xl font-bold text-gray-900 dark:text-white tracking-tight', className)}>{children}</h5>

const H6 = ({children, className, ...props}: HeadingProps) =>
    <h6 {...props} className={twMerge('text-lg font-semibold text-gray-900 dark:text-white tracking-tight', className)}>{children}</h6>

const P = ({children, className}: { children?: React.ReactNode, className?: string }) =>
    <p className={twMerge('text-md text-gray-500 font-serif dark:text-gray-400 leading-7 mb-2', className)}>{children}</p>

const PFirst = ({children, className}: { children?: React.ReactNode, className?: string }) =>
    <p className={
        twMerge(
        `text-gray-500 dark:text-gray-400 tracking-tight 
        first-letter:uppercase first-letter:text-4xl first-letter:font-bold 
        first-letter:text-gray-900 first-letter:me-3 first-letter:float-start
        dark:first-letter:text-gray-100 text-md font-serif mb-2 leading-7`, className
        )}>{children}
    </p>

const Span = ({children, className}: { children?: React.ReactNode, className?: string }) =>
    <span className={
        twMerge(`text-gray-500 dark:text-gray-400`, className)}>{children}
    </span>

const A = ({children, className, href, ...props}: React.ComponentPropsWithoutRef<'a'>) =>
    <a {...props} href={href} target={href?.startsWith('#') ? undefined : '_blank'} className={twMerge('font-medium text-blue-600 hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-700 underline', className)}>{children}</a>

const InnerLink = ({children, className, href}: { children?: React.ReactNode, className?: string, href: string }) =>
    <Link to={href} className={twMerge('font-medium text-blue-600 hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-700 underline', className)}>{children}</Link>

const TextLink = ({children, className}: { children?: React.ReactNode, className?: string }) =>
    <span className={twMerge('font-medium text-blue-600 hover:text-blue-800 dark:text-blue-500 dark:hover:text-blue-700 underline', className)}>{children}</span>

export {
    H1, H2, H3, H4, H5, H6, P, PFirst, A, Span, InnerLink, TextLink
}