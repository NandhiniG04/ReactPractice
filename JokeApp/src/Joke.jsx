import { useState,useEffect } from "react";
function Joke(props){
    const[joke,setJoke]=useState("");
    const[loading,setLoading]=useState(true);

    useEffect(()=>{  
        setTimeout(()=>{
        setLoading(false);
        getJoke();
        },1000) 
    },[])


    function getJoke(){
        setLoading();
        fetch("https://official-joke-api.appspot.com/random_joke")
        .then(joke=>joke.json())
        .then(result=>setJoke(result))
        .catch(err=>console.log(err));
    }

    function getSelectedJoke(){
        fetch(`https://official-joke-api.appspot.com/jokes/${props.selected}/random`)
        .then(joke=>joke.json())
        .then(result=>setJoke(result[0]))
        .catch(err=>console.log(err));
    }


    return(
        <>
        {loading && <p>Loading...</p>}
        <h1>Joke Generator</h1>
        <h2>{joke?.setup}</h2>
        <p>{joke?.punchline}</p>
        <button onClick={getJoke}>Get Joke</button>
        <button onClick={getSelectedJoke}>GetSelectedJoke</button>
        </>
    )
}
export default Joke;