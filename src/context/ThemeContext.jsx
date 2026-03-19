import {useContext,createContext,useState} from "react";


/*------------------------------------------ Creation de la boite vide---------------------------------*/
const ThemeContext = createContext()
/*------------------------------------------ Creation de la boite vide---------------------------------*/

export const ThemeProvider = ({children}) => {

    const [isDark,setDark] = useState(false)

    const toggleDark = ()=>{

        setDark(prev  => !prev)

    }


    return <>

     <ThemeContext.Provider value={{isDark , toggleDark}}>  // ajout des valeurs dans le prodiver

         {children}
     </ThemeContext.Provider>

    </>

}

export const  useTheme = () => useContext(ThemeContext)  // export useTheme