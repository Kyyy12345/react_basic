import { create } from "zustand";

// const useName = create();
export const useName = create((set) => ({
    name: "",
    setName: (newName) => set({"name": newName}),

}))

export const useUserInfo = create((set) => ({
    userInfos: [],
    userInfo: {
        username: "",
        email: "",
        phone: "",
    },
    setUserInfo: (user) => set({
        userInfo: user
    })
    // setUserInfo2: (key, value) => set(state => ({userInfo: {...state.userInfo, [key]: value,}}))

}))


export const useUserInfoList = create((set) => ({
    userInfoList: [],
    setUserInfoList: (user) => set((state) => ({
        userInfoList: [
            ...state.userInfoList,
            user,
        ]
    })),

}))