import "dotenv/config";

const getOpenRouterResponse = async (message)=> {
const options = {
  method: "POST",
  headers:{
     "Content-Type": "application/json",
    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
  },
  body: JSON.stringify({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "user", 
        content: message
      }
    ]   
  })
};


  try{
     const response = await fetch("https://openrouter.ai/api/v1/chat/completions", options);
     const data = await response.json();
     //console.log(data.choices[0].message.content);
     return data.choices[0].message.content;

  }catch(err){
    console.log(err);
  }

}

export default getOpenRouterResponse;