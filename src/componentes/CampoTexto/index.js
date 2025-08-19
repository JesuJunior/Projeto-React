import './campotexto.css'

const CampoTexto = (props) => {

    const newplace = `${props.placeholder}...`

    return (
        <div className='campo_texto'>
            <label>
                {props.label}
            </label>
            <input placeholder = {newplace}/>
        </div>
    )
}

export default CampoTexto