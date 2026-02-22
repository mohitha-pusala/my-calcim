import { useState } from "react";
import IOPanel from "./IOPanel";
import MainKeysPanel from "./MainKeysPanel";

function CalculatorCard(){
    const [inputExpr,setInputExpr]=useState('')

    function handleInputExpression(expressionValue,inputType){
        if(inputType=='input'){
            if(/^[0-9+\-*/%().]*$/.test(expressionValue))
                setInputExpr(expressionValue);
        }
        else if(inputType=='button'){
            if(expressionValue=='C')
                setInputExpr('');
            else
                setInputExpr(prev => prev+expressionValue);
        }
        else if(inputType=='backspace')
            setInputExpr(prev=>prev.slice(0,-1));
    }

    function evaluateExpression(){
        try{
            setInputExpr(String(eval(inputExpr)));
        }catch{
            setInputExpr('Error');
            setTimeout(()=>{
                setInputExpr('')
            },2000);
        }
    }

    return <div className="calculator-card">
        <IOPanel handleInputExpression={handleInputExpression}
            inputExpr={inputExpr}
            evaluateExpression={evaluateExpression}/>
        <MainKeysPanel handleInputExpression={handleInputExpression}
            evaluateExpression={evaluateExpression}/>
    </div>
}

export default CalculatorCard;