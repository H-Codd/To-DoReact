import { useState, KeyboardEvent } from "react"
import * as C from "./styles.ts"

type Props = {
    onEnter: (taskName:string) => void
}

export const InputList = ({onEnter}:Props) => {
    const [inputText, setInputText] = useState("");

    const handleKeyUp = (e: KeyboardEvent) => {
        if(e.code === 'Enter' && inputText !== ""){
            onEnter(inputText);
        }
    }
    return(
        <C.Container>
            <div className="image">+</div>
            <input type="text" placeholder="Adicione uma tarefa" value={inputText} onKeyUp={handleKeyUp} onChange={e => setInputText(e.target.value)}/>
        </C.Container>
    )
}