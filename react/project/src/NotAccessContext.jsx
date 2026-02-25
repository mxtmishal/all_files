import React, { useContext} from "react";
import ThemeContext from "./contexts/ThemeContext";

const NotAccessContext = () => {
    const {theme} = useContext(ThemeContext)
    console.log(theme)
    return (
        <div>NotAccessContext</div>
    )
}
export default  NotAccessContext
