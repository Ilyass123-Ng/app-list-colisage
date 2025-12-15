
function Stats({Items}){
    const Completed = Items.filter((elem)=>{
       return elem.packed === true ;
    })
   const NumPacked = Completed.length ;
     const NumItems = Items.length ;
     const pourcentage =( NumPacked * 100 ) / NumItems ;
    return(
            <div className="bg-dark text-white py-3">
      <div className="container">

            <p className="mb-0 text-center h6">
                vous avez {NumItems} items dans son List ,Et vous avez déjà fait { NumPacked} {NumItems && NumPacked ? "pourcentage "+ pourcentage + "%": ""} 
            </p>
            </div>
        </div>
    )
}
export default Stats ;