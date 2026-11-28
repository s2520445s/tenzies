export default function Dice(props)
{
    return(
        <button className={props.isHeld ? "held":""} onClick={()=>props.hold(props.id)}>{props.value} {props.key}</button>
    )
}
