btns = document.querySelectorAll(".btn")
screen = document.getElementById("screen")
const ops = ['+','-','x','/','.','%']

function ops_changer(current,value){
  let newStr = ""
  
      for(let i = 0; i < current.length - 1; i++){
        newStr += current[i]
      }
      newStr += value
    
  
  return newStr;
}


function tokenizer(current){
  const newArray = [];
  let newStr = ""
  for(let i = 0;i < current.length; i++){
    
    if(ops.includes(current[i])){
      const temp = parseInt(newStr)
      newArray.push(temp)
      newStr = "" 
      newArray.push(current[i])
      continue;
    }
    newStr += current[i]
    
  }
  if(newStr !== ""){
    newArray.push(parseInt(newStr))
  }
  return newArray;
}

function reducer(arr,target){
  let result = 0
  for(let i = 0; i < arr.length; i++){
    if(!target.includes(arr[i])){
      continue;
    }
    const left = arr[i-1]
    const ops = arr[i]
    const right = arr[i+1]

    if(ops === '+')result = left + right
    if(ops === '-')result = left - right
    if(ops === 'x')result = left * right
    if(ops === '/')result = left / right

    arr.splice(i-1,3,result)
    i--;
  }
  return arr;
}

// above are functions //

btns.forEach((btn) => {
  btn.addEventListener("click",()=>{
    const value = btn.textContent
    const current = screen.textContent
    const lastIdx = current[current.length-1]

    
    if(btn.dataset.type === "number"){
      screen.textContent += value;
      return;
    }

    
    //numbers

    if(btn.dataset.type === "operator"){

      if(btn.id === "equal"){
        let newArray = tokenizer(current)
        token = reducer(newArray,['x','/'])
        token = reducer(token,['+','-'])
        screen.textContent = [token[0]]
        return;
      }


    }
    
    // operators

    if(btn.dataset.type === "action"){

      if(btn.id === "back"){
        screen.textContent = screen.textContent.slice(0,-1)
        return;
      }

      // to back input

      if(btn.id === "clear"){
        screen.textContent = ""
        return;
      }
      // to clear screen
    }

    if(ops.includes(value) && ops.includes(lastIdx)){
        screen.textContent = ops_changer(current,value) 
      return;
    }

    // change operators

    screen.textContent += value

    // input value


    
  })
});

