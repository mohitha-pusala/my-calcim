import KeyTile from "./KeyTile";

function MainKeysPanel(props){
    const nums=[1,2,3,4,5,6,7,8,9];
    const ops=['(',')','+','-','*','/'];
    let len=nums.length;
    const {handleInputExpression, evaluateExpression}=props;

    return <div className="main-keys-panel">
        <div className="numbers-ops-keys">
            <div className="numbers-keys">
                {
                    nums.map((number, index)=>{
                        return (<KeyTile
                            value={number}
                            handleButton={handleInputExpression}
                            key={index}/>)
                    })
                }
            </div>
            <div className="ops-keys">
                {
                    ops.map((op, index)=>{
                    return (<KeyTile value={op}
                        handleButton={handleInputExpression}
                        key={len+index+1}/>)
                    })
                }
            </div>
        </div>
        <div className="submit-panel">
            <KeyTile value="." handleButton={handleInputExpression}/>
            <KeyTile value="0" handleButton={handleInputExpression}/>
            <KeyTile value="%" handleButton={handleInputExpression}/>
            <KeyTile value="C" handleButton={handleInputExpression}/>
            <button id="evaluate" onClick={evaluateExpression}>=</button>
        </div>
    </div>
}

export default MainKeysPanel;