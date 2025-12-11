import { createRoot } from 'react-dom/client'
import Hello from './Hello';
import { Fragment } from 'react/jsx-runtime';
import App01 from './ch01/App01';
import App02 from './ch02/App02';
import Counter from './ch02/Counter';
import App02_02 from './ch02/App02_02';
import App02_03 from './ch02/App02_03';
import App02_04 from './ch02/App02_04';
import App02_05 from './ch02/App02_05';
import 구조분해 from './ch02/구조분해';
import Inputs from './ch02/Inputs';
import SearchName from './ch02/SearchName';
import UseEffect01 from './ch03/UseEffect01';
import UseEffect03 from './ch03/UseEffect03';
import App02_03_practice from './ch02/App02_03_pratice';
import App02_04_practice from './ch02/App02_04_practice';
import InputSample from './ch03/InputSample';
import UseEffect04 from './ch03/UseEffect04';
import Axios03 from './ch04/Axios03';
import axios from 'axios';
import Axios04 from './ch04/Axios04';
import Axios05 from './ch04/Axios05';
import Auth01 from './ch05/Auth01';
import Auth02 from './ch05/Auth02';
import Router01 from './ch06/Router01';
import Router02 from './ch06/Router02';
import Router03 from './ch06/Router03';
import Router04 from './ch06/Router04';
import Router05 from './ch06/Router05';
import Css01 from './ch07/Css01';
import Css02 from './ch07/Css02';
import Css from './ch07/Css';
import Zustand01 from './ch08/Zustand01';
import Zustand02 from './ch08/Zustand02';
import UserInfoBox from './ch08/UserInfoBox';
import Zustand03 from './ch08/Zustand03';
import ReactQuery01 from './ch09/ReactQuery01';
import ReactQuery02 from './ch09/ReactQuery02';

// 컴포넌트 만드세요 -> src 폴더 안에 대문자로 시작하는 기능을 만들겠다는 의미
// 무조건 함수 만들거고 만들어진 함수로 함수를 export할거임


// const currentApp = "ch01_5"; //14

// const appObj = {
//     "ch01": <App01/>,
//     "ch01_1": <h1>ch01_1 렌더링</h1>,
//     "ch01_2": BoxComponent(),
//     "ch01_3": <BoxComponent/>,
//     "ch01_4": <BoxComponent></BoxComponent>,
//     "ch01_5": TitleComponent(),
// }

// const root = document.getElementById('root');
// createRoot(root).render(appObj[currentApp]); // react의 전체 체상위로 만들거야

// function BoxComponent() {
//     // return <div>{TitleComponent()}</div>
//     // return <div><TitleComponent title="타이틀" title2="타이틀2" /></div>
//     return <div>{TitleComponent({title: "타이틀", title2: "타이틀2"})}</div>
// }

// function TitleComponent({title, title2}) { // 변수는 입맛대로
//     console.log(title); // a는 객체
//     console.log(title2); // a는 객체
    
    
//     return <h1>{title2}</h1>
// }

const currentApp = "ch01_2";

const appObj = {
    ch01: <App01 />,
    ch02: <App02 />,
    counter: <Counter/>,
    ch02_2: <App02_02/>,
    ch02_3: <App02_03/>,
    ch02_4: <App02_04/>,
    ch02_5: <App02_05/>,
    // 구조분해: <구조분해/>,
    inputs: <Inputs />,
    searchName: <SearchName/>,
    useEffect: <UseEffect01/>,
    useEffect3: <UseEffect03/>,
    prac02_03: <App02_03_practice/>,
    prac02_04: <App02_04_practice/>,
    inputsample: <InputSample/>,
    useEffect4: <UseEffect04/>,
    axios03: <Axios03/>,
    axios04: <Axios04/>,
    axios05: <Axios05/>,
    auth01: <Auth01/>,
    auth02: <Auth02/>,
    router01: <Router01/>,
    router02: <Router02/>,
    router03: <Router03/>,
    router04: <Router04/>,
    router05: <Router05/>,
    css: <Css/>,
    css01: <Css01/>,
    css02: <Css02/>,
    zustand01: <Zustand01/>,
    zustand02: <Zustand02/>,
    zustand03: <Zustand03/>,
    userInfoBox: <UserInfoBox/>,
    reactQuery01: <ReactQuery01/>,
    reactQuery02: <ReactQuery02/>,
}

createRoot(document.getElementById("root")).render(appObj.reactQuery02); //화면에 그려 한번만 호출 / counter가 다시 호출된다


