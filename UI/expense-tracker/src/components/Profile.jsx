export default function Profile(){
    const [user,setUser] = useState({})
    function getAuthConfig() {
    const token = localStorage.getItem("token");

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  }

    useEffect(()=>{
        async function loadUser(){
            
        const response=await axios.get("http://localhost:8080/api/user/",
            getAuthConfig()
        )
        console.log(response)
        setUser(response.data)
        }
        loadUser();
    },[])
    
    return(
        <>

        </>
    )
}