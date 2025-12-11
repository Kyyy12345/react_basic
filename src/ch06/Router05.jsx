import { Route, Routes, useLocation, useParams } from "react-router";
import { BrowserRouter, Link, useSearchParams } from "react-router";

//params - useParams()
function Router05() {
    return <BrowserRouter>

        <div>
            <Link to={"/p1/junil/32"}>p1</Link>
            <div></div>
            <Link to={"/p2/junyi/33"}>p2</Link>
        </div>
        <Routes>
            <Route path="/p1/:name/:age" element={<Page1/>}></Route>
            <Route path="/p2/:name/:age" element={<Page2/>}></Route>
        </Routes>
    </BrowserRouter>
}

function Page1() {
    //const params = useParams();
    // console.log(params);
    const { name, age } = useParams();
    
    
    return <div>
        <h3>이름: {name}</h3>
        <h3>나이: {age}</h3>
    </div>
}

function Page2() {
    //const params = useParams();
    // console.log(params);
    const { name, age } = useParams();

    // const location = useLocation();
    // console.log(location);

    const { pathname } = useLocation();
    
    
    
    return <div>
        <h3>이름: {name}</h3>
        <h3>나이: {age}</h3>
    </div>
}

export default Router05;