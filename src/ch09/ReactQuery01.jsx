import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080", 
});

api.interceptors.request.use((config) => {
    const accessToken = localStorage.getItem("AccessToken");
    if(!!accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
});

// 전역 상태 관리(서버) - 서버 응답데이터 캐싱
function ReactQuery01() {
    const queryClient = new QueryClient({

    }); //캐싱 데이터



    return <QueryClientProvider client={queryClient}>
        <Box1></Box1>
        <Box2></Box2>
    </QueryClientProvider>
}

export default ReactQuery01;

function Box1() {
    const principalQuery = useQuery({
        queryKey: ["principalQuery"], //쿼리키는 배열로
        queryFn: async () => {
            return await api.get("/api/auth/principal");
        },
    });

    console.log(principalQuery.isLoading);
    console.log(principalQuery.data);
    
    return <div>

    </div>
}

function Box2() { //위에서 box1이 실행되고 캐싱메모리에 저장되어있다 밑에 function 호출안함 / 2번 get요청할거 한번 요청하고 캐싱에 저장
    const principalQuery = useQuery({
        queryKey: ["principalQuery"], //쿼리키는 배열로
        queryFn: async () => {
            return await api.get("/api/auth/principal");
        },
    });

    console.log(principalQuery.isLoading);
    console.log(principalQuery.data);
    
    return <div>

    </div>
}
// 하도 맛있대서..궁금해서 뚜껑열고 한입맛보고 감ㅋㅋㅋㅋㅋ별로일 줄 알았는데 생각보다 맛있??