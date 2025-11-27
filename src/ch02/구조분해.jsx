
function 구조분해() {
    const nums = [ 1, 2, 3, 4, 5 ];
    // const num1 = nums[0];
    // const num2 = nums[1];
    // const num3 = nums[2];
    // const num4 = nums[3];
    // const num5 = nums[4];
    const [ num1, num2, num3, num4, num5 ] = nums;

    console.log(`숫자1: ${num1}`);
    console.log(`숫자1: ${num1}`);
    console.log(`숫자1: ${num1}`);
    console.log(`숫자1: ${num1}`);
    console.log(`숫자1: ${num1}`);
    console.log(`숫자1: ${num1}`);
    console.log(`숫자1: ${num1}`);

    const user = {
        username: "aaa",
        password: "1234",
        name: "김준일",
        email: "email",
        phone: "010-1111-2222",
        address: "동래구",
        roles: [
            {
                roleId: 1,
                roleName: "ROLE_USER",
            },  
            {
                roleId: 2,
                roleName: "ROLE_ADMIN",
            },  
        ]
    }

    // const username = user.username;
    // const password = user.password;
    // const name = user.name;

    const { 
        name, 
        username, 
        roles:[
            {roleId:roleId1, roleName:roleName1}, 
            {roleId:roleId2, roleName:roleName2}
        ] } = user;
    // const { roleId, roleName } = role; 

    console.log(`사용자이름: ${username}`);
    console.log(`사용자이름: ${username}`);
    console.log(`권한명1: ${roleName1}`);
    console.log(`권한명2: ${roleName2}`);
}


export default 구조분해;