// array se duplicate remove karna tha
console.log(check([1,2,1,3]))

function check(a){
    let result = [];


    for(let i = 0; i<a.length; i++){
       let match = false;

       for(let j = 0; j<result.length; j++){
        if(a[i] === result[j]){
            match  = true;
            break;
        }
       }

       if(!match){
        result[result.length] = a[i]
       }
    }

    return result;
}

