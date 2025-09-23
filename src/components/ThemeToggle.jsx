import { useEffect, useState } from "react";
import {Moon, Sun} from "lucide-react";
import {cn} from '@/lib/Utils';

export const ThemeToggle = () => {
    const[isDarkMode, setIsDarkMode] = useState(false);

    //right when the page rendered we want to get the stored theme
    useEffect(() => {
        const storedTheme = localStorage.getItem("theme")
        if(storedTheme === "dark"){
            setIsDarkMode(true)
            document.documentElement.classList.add("dark");
        }
        else{
            localStorage.setItem("theme", "light");
            setIsDarkMode(false);
        }
    }, [])

    const toggleTheme = () => {
        if(isDarkMode){
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setIsDarkMode(false);
        }
        else{
            document.documentElement.classList.add("dark");
            //this means that even if we refresh page this , the theme will be dark if ts dark or light
            localStorage.setItem("theme","dark");
            setIsDarkMode(true);
        }
    }

    return (
        <button onClick={toggleTheme} className={cn("fixed max-sm:hidden top-5 right-5 z-50 transition-colors duration-300",
        "focus:outline-hidden")}>
            {isDarkMode ? (<Sun className="h-6 w-6 text-yellow-300"/>) : (<Moon className="h-6 w-6 text-blue-900"/> )} 
        </button>
    )
}