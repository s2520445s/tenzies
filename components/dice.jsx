export default function Dice(props)
{
    return(
        <button className={props.isHeld ? "held":""} onClick={()=>props.hold(props.id)}
        aria-label={`Dice with value ${props.value},${props.isHeld?"held":"not held"}`}
        aria-pressed={props.isHeld}
        >{props.value} {props.key}
        </button>
    )
}
