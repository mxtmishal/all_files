import React, {useContext} from "react";
import ThemeContext from "./contexts/ThemeContext";


export default function Home() {
    const {theme,setTheme} = useContext(ThemeContext)

    console.log("theme inside the home container",theme)

    return (
        <div style={{
            Color: theme === "light" ? "#fff" : "#333",
        }}>  
            <h1>Home </h1>
            <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Change Theme</button>
        </div>

    )
}
