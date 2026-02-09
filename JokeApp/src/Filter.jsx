import { useState,useEffect } from "react";
import Joke from "./Joke";
function Filter(){

    const[category,setCategory]=useState([]);
    const[selectedCategory,setselectedCategory]=useState();
    useEffect(()=>{
        fetch("https://official-joke-api.appspot.com/types")
        .then(res=>res.json())
        .then(result=>setCategory(result))
        .catch
        (err=>console.log(err));

    },[])
    console.log(category);

    function handleSelected(event){
        setselectedCategory(event.target.value);
        console.log(event.target.value);
    }
    return(
        <>
        <select name="category" id="" onChange={(event)=>handleSelected(event)}>
            {category.map((data)=>{
                return <option value={data}>{data}</option>
            })}
        </select>
        <Joke category={category} selected={selectedCategory}></Joke>
        </>
    )
}
export default Filter;