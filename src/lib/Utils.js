//we will use tailwind merge to allow us to easily combine classnames without writing alot of lines of classnames in one single line

import {clsx} from 'clsx';
import {twMerge} from 'tailwind-merge'

export const cn = (...inputs) => {
    return twMerge(clsx(inputs));
}

//basically if meko button mai classname pass karni hai , toh using this ham ek he as in list mai pass kar skte hai
//<button className = {cn("fixed max-sm:hidden top-5 right-5 z-50 p-2")}>