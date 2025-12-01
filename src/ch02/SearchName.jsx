// 문제
// input 하나를 만들고 입력된 값과 일치하는 나이를 h2태그 안에 출력하시오
// 이름이 없으면 '값 없음'을 출력

import { useState } from "react";

function SearchName() {
    const profiles = [
        {
            name: "김준일",
            age: "32",
        },
        {
            name: "김준이",
            age: "33",
        },
        {
            name: "김준삼",
            age: "34",
        },
    ]

    const [ result , setResult ] = useState("값 없음");
    const [ inputValue, setInputValue] = useState("");

    const handleOnChange = (event) => {
        setInputValue(event.target.value);
        setResult("찾은 결과 없음");

        //first find
        for (let i = 0; i < profiles.length; i++) {
            const profile = profiles[i];
            if (profiles.name === event.target.value) {
                setResult(profile.age);
                break;
            }
        }

        // for each(last find) break 못 거는 이유 콜백"함수"라서 함수라서 함수라서 함수라서
        profiles.forEach((profile) => {
            if (profile === event.target.value) {
                setResult(profile.age);
            }
        })

        // filter([]에 든 인덱스에 따라)
        const foundProfiles = profiles.filter((profile) => {
            return profile === event.target.value;
        })
        if (!!foundProfiles.length) {
            setResult(foundProfiles[0].age);
        }

        // find(first)
        const foundProfile = profiles.find((profile) => {
            return profile === event.target.value;
        })
        if (!!foundProfile) {
            setResult(foundProfile.age); 
        }


    }

    return <>
        <input type="text" onChange={handleOnChange} value={inputValue}/>
        <h2>{result}</h2>
    </>
}

export default SearchName;