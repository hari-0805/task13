import {createContext, useReducer} from "react";
export const ThemeContext = createContext();
const reducer = (state,action)=>{
    if(action.type=="TOGGLE"){
        return state==="dark"?"light":"dark";
    }
    return state;
};
export const ThemeProvider=({children})=>{
    const [theme,dispatch]=useReducer(reducer,"dark");
    return(
        <ThemeContext.Provider value={{theme,dispatch}}>
            {children}
        </ThemeContext.Provider>
    );
};