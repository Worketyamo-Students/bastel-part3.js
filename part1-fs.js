const fs = require("fs").promises;

// async function readusers(){
//     try{
//         const data = await fs.readFile("./data/user.json", "utf-8");
//         const users = JSON.parse(data);
//         console.log(users);
//     }catch(err){
//         console.error("Error reading user data:", err);
//     }
// }

// async function adduser(user){
//     try{
//         const data = await fs.readFile("./data/user.json", "utf-8");
//         const users = JSON.parse(data);
//         users.push(user);
//         await fs.writeFile("./data/user.json", JSON.stringify(users));
//         console.log("User added successfully");
//     }catch(err){
//         console.error("Error adding user:", err);
//     }
// }


async function readUsers() {
    try {
        const contenu = JSON.parse(await fs.readFile("./data/user.json", "utf-8"));
        console.log(contenu);
    } catch (error) {
        console.log("Error reading user data:", error);
    }
}
// readUsers()

// question 3
async function addUser(user) {
    try {
        const contenu = JSON.parse(await fs.readFile("./data/user.json", "utf-8"));
        // console.log(contenu);
        // console.log(user)
        const newUser = {
            id: contenu.length + 1,
            name: user.name,
            role: user.role
        }
        const neWContenu = contenu.concat(newUser);
        console.log(neWContenu);
        await fs.writeFile("./data/user.json", JSON.stringify(neWContenu));
    } catch (error) {
        console.log("Error adding user:", error);
    }
}
// addUser({
//         name: "lo",
//         role: "admin"
//     })

// question 4
function main() {
    addUser({
        name: "bob",
        role: "user"
    })
    readUsers()
}
main()



