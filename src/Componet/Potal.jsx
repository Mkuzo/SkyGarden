import { useState } from "react";
import { createPortal } from "react-dom";
export default function Potal({setClose,close,remove}){
    function closing(){
        setClose(true)
        // alert("hgauybyfvtjsvg te6")
    }
    return createPortal(
        <div>
            <div className="portal-container">
                <div className="portal-card">
                    <h1>Are You Sure You Want To Remove This Item</h1>
                    <div className="portal-button">
                        <button onClick={remove}>Yes</button>
                        <button onClick={closing}>Cancel</button>
                    </div>
                </div>
            </div>
        </div>,document.getElementById('root2')
    )
}