import JSXStudy from "./JSXStudy"

function App01() {

    // const currentComponent = "JSXStudy";
    const currentComponent = 1;
    
    const componentObj = {
        // JSXStudy: <JSXStudy></JSXStudy>,
        1: <JSXStudy/>,
    }

    return componentObj[currentComponent];
}

export default App01;