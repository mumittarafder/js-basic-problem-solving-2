const bubbleLoader = () => {
    return new Promise((resolve, reject) => {
        let success = Math.random();
        if(success < .10){
            resolve(success);
        }
        else{
            reject(success);
        }
    })
}

bubbleLoader()
    .then(data => console.log("mission successful", data))
    .catch(error => console.log("mission failed", error));


fetch('')
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(error => console.error(error))


async function loadData(){
    const res = await fetch('')
    const data = res.json()
    console.log(data)
}

const taskLoader = async() => {
    const res = await fetch('')
    const data = await res.json()
    console.log(data)
}

// promise async await structure

async function getUser(url){
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    return data;
}

const loadUser = async() => {
    let response = await fetch('')
    let data = await response.json();
    console.log(data);
}
