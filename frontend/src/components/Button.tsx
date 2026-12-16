
import React from 'react'

interface ButtonProps {
    textButton: string;
    variant: "yellow" | "darkblue";
    type: "submit" | "button";
    ariaLabel: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>
};

const Button = ({ textButton, variant,type , ariaLabel, onClick }: ButtonProps) => {
    const variants = {
        yellow: "self-center rounded-md bg-[#EBB019] px-4 py-2 font-medium text-[#090C2C] transition-colors duration-300 hover:bg-[#D49E1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white w-50 md:w-100 md:text-xl md:mt-5" ,
        darkblue: "w-full cursor-pointer rounded-md border border-[#EBB019] bg-[#090C2C] px-3 py-1.5 text-sm font-bold text-[#EBB019] transition-colors duration-200 hover:bg-[#EBB019] hover:text-[#090C2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md: w-100"
    }
    return(

    <button type={type} className={`${variants[variant]}`} onClick={onClick} aria-label={ariaLabel}>
        {textButton}
    </button>

    )
}

export default Button
