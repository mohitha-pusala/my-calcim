function KeyTile(props){
    const {handleButton, value}=props;
    return <button
        onClick={(e)=>{handleButton(value,'button')}}>
    {value}</button>
}

export default KeyTile;