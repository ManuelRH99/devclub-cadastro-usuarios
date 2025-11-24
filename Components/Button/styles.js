import styled from "styled-components";

export const Button = styled.button`
border: ${ props => props.theme === 'primary' ? 'none' : 'border: #ffff;'} ;
background: ${props => props.theme === 'primary' ? 'linear-gradient(180deg, #fe7e5d 0%, #ff6378 100%)' : 'transparent'} ;
font-size: 16px;
color: #fff;
padding: 16px 32px;
width: fit-content;
cursor: pointer;
border-radius: 30px;

&:hover{
   opacity: ${ props => props.theme === 'primary' ? '.8' : '.14'};   // acá conseguimos colocar una opacidad mayor al segundo botón 
} 
   


&:active {
   opacity: 0.5;
}

`

