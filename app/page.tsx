export default function Next(){
 const d={name:"Sri",roll:"101",dept:"CSE",img:"/profile.jpg"}

 return(
  <div style={{
    minHeight:"100vh",
    background:"#f2f6ff",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  }}>
    <div style={{
      background:"#fff",
      padding:"30px",
      borderRadius:"15px",
      boxShadow:"0 10px 30px rgba(0,0,0,0.1)",
      textAlign:"center",
      width:"300px"
    }}>
      <img 
        src={d.img} 
        width="120" 
        style={{ 
          borderRadius:"50%", 
          marginBottom:"15px",
          border:"3px solid #4f46e5"
        }}
      />
      <h2 style={{color:"#333"}}>{d.name}</h2>
      <p style={{color:"#555"}}>Roll No: {d.roll}</p>
      <p style={{color:"#555"}}>Dept: {d.dept}</p>
    </div>
  </div>
 )
}
