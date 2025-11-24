import PropTypes from 'prop-types'              // con esta biblioteca arreglamos el error de concertar 
import { Button }  from './styles'             // Esta importacion al styles.js es para conseguir editarlo 

function DefaultButton ({children, theme, ...props}) {         // en props llegan todas las informaciones restantes de children 


    return (

        <Button {...props} theme={theme}> {children} </Button>               // ---> Este seria el nombre del boton exportado a cualquier parte de la aplicacion
    )
        

}

DefaultButton.prototype = {

    children: PropTypes.node.isRequired,                         // ---> Este archivo es creado por react y es un archivo de trato particular, del cual se tendrá que hacer este proceso
    theme: PropTypes.string
}


export default DefaultButton