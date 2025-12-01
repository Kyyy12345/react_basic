import { useState } from "react";

function Search_practice() {
    const profiles = [
        {
            name: "김준일",
            age: 32,
        }, 
        {
            name: "김준이",
            age: 33,
        }, 
        {
            name: "김준이",
            age: 333,
        },
        {
            name: "김준삼",
            age: 34,
        },
    ]

    const [retult, setResult] = useState("찾은 결과 없음");
    const [inputValue, setInputValue] = useState("");

    const handleOnChange = (e) => {
        setInputValue(e.target.value);
        setResult("찾은 결과 없음");

        for (let i = 0; i < profiles.length; i++) {
            const profile = profiles[i];
            if (profile.name === e.target.value) {
                setResult(profile.age);
                break;
            }
        }

        const foreach = profiles.forEach(profile => {
            if (profile.name === e.target.value ) {
                setResult(profile.age);
                return;
            }
        })

        const foundProfiles = profiles.find(profile => {
            return profile.name === e.target.value;
        })
        if (!!foundProfiles.length) {
            setResult(foundProfiles[0].age);
        }
    }
    return <></>
}

export default Search_practice;