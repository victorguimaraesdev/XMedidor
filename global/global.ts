import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
    *{
        padding: 0;
        margin: 0;
        box-sizing: border-box;
        transition: transform 1s ease-in-out;
    }

    :root {
        --primaryColor: #f8f8f8;
        --secondaryColor: #ffffff;
        --suppColor: #3a3a3a;
        --suppColor2: #909090
    }

    body {
        font-family: "Nunito", sans-serif;
        font-optical-sizing: auto;
        font-style: normal;
    }
`