
function IOPanel(props){

    const {handleInputExpression, inputExpr, evaluateExpression}=props;

    return <div className="io-panel">
        <input type="text"
            value={inputExpr}
            onChange={(e)=>{
                handleInputExpression(e.target.value,'input')}
            }
            onKeyDown={(e)=>{
                if(e.key=='Enter')
                    evaluateExpression()}
            }
            />
        <button id="backspace"
            onClick={(e)=>handleInputExpression(null,'backspace')}>
            ⌫</button>
    </div>
}

export default IOPanel;