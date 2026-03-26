import React from 'react';

interface LayoutShellProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

/**
 * Global Layout Shell
 * Defines the standard horizontal padding and container behavior for all major sections.
 * Matches the Hero component's layout.
 */
export const LayoutShell: React.FC<LayoutShellProps> = ({ children, className = '', id }) => {
    return (
        <div id={id} className={`relative z-20 container mx-auto px-12 md:px-20 lg:px-24 2xl:px-8 ${className}`}>
            {children}
        </div>
    );
};

/**
 * Inner Content Shell
 * Defines the standard content width and alignment.
 */
export const ContentShell: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
    return (
        <div className={`w-full max-w-6xl flex flex-col items-start ${className}`}>
            {children}
        </div>
    );
};

/**
 * Standard max-width for main text containers (headlines, body copy).
 */
export const TEXT_MAX_WIDTH = "w-full max-w-xl md:max-w-xl lg:max-w-[40rem] 2xl:max-w-[48rem]";

/**
 * Standard max-width for narrower elements like strategy lines and button rows.
 */
export const NARROW_MAX_WIDTH = "w-full max-w-xl md:max-w-xl lg:max-w-[38rem] 2xl:max-w-[45rem]";
