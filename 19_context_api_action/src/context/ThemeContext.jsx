import React, { createContext, useState } from 'react'

export const ThemeContextProvider = createContext(null)

const ThemeContext = (props) => {


    const [theme, setTheme] = useState(second)
    return (
        <ThemeContextProvider.Provider value={{theme, setTheme}}>
            {props.children}
        </ThemeContextProvider.Provider>
  )
}

export default ThemeContext