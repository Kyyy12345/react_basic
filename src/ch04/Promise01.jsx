import { useEffect } from "react";

function Promise01() {
    const axios = {
        get: (url) => {
            return new Promise((rs, rj) => {
                console.log(url + "로 요청");
                setTimeout(() => {
                    console.log("응답");
                    rs({
                        status: 200,
                        data: [ 10, 20, 30, 40, 50],
                    });
                }, 2000);
            });
        }
    }

    const getRequest = async (url) => {
        const r = await axios.get(url);
        console.log(r);
        console.log(r.status);
        console.log(r.data);
        return r;
        
    }

    useEffect(() => {
        const a = async () => {
            await getRequest();
            
        };
        a();
    }, []);



    return <></>
}

export default Promise01;

