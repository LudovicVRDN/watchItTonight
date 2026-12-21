
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'yellow' | 'darkblue'
}

const baseClasses =
    'cursor-pointer rounded-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50'

const variants = {
    yellow: 'bg-brand-gold px-4 py-2 font-medium text-brand-navy hover:bg-brand-gold-hover',
    darkblue: 'border border-brand-gold bg-brand-navy px-3 py-1.5 text-sm font-bold text-brand-gold hover:bg-brand-gold hover:text-brand-navy',
}

const Button = ({
    variant = 'yellow',
    type = 'button',
    className = '',
    children,
    ...props
}: ButtonProps) => {
    return (
        <button
            type={type}
            className={`${baseClasses} ${variants[variant]} ${className}  `}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button
