"use client";
import { useState } from "react";
import Item from "./Item"
function PackingList({ items ,onUpdateArray , onVide , onChangePacked}) {
  const [selectTri, setSelectTri] = useState("");
   const [cherche,setCherche] = useState("")
     function handleSubmit(e){
      e.preventDefault();
      setSelectTri('');
      setCherche('');
     }

    const Completed = items.filter((elem)=>{
     return elem.packed === true ;
    })
    const Uncompleted = items.filter((elem)=>{
     return elem.packed === false ;
    })
/* function switch avec variable anyArray */
 const getAnyArry = () => {
       switch (selectTri) {
            case 'Completed':
                return Completed;
            case 'Uncompleted':
                return Uncompleted;
            case 'Tout':
                return items;
                default :
                return items;
        }
    };
  
function Cherche_Item(){
  if (cherche.trim() !== "") {
   const SearcheItem = items.filter((elem) =>{
    return elem.description.includes(cherche)
   });
   return SearcheItem ;
}
}
 const FilterSelect = getAnyArry();
 const Searche = Cherche_Item()
 function AnnyArray(){
  if (cherche.trim() !== ""){
    return Searche ;
  }else{
    return FilterSelect ;
  }
 }
 const AnyArray = AnnyArray();
   function deleteItem(id){
     const delete_item = items.filter((elem)=>{
          return elem.id !== id ;
     }
    )
    onUpdateArray(delete_item)
}console.log(items.map((elem)=>elem
));

  return (
    <form className="mt-3" onSubmit={handleSubmit}>
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white">
          <div className="row g-2 align-items-center">
            <div className="col-12 col-md-4">
              <select
                className="form-select form-select-sm"
                value={selectTri}
                onChange={e => setSelectTri(e.target.value)}
              >
                <option value="">Sort by input order</option>
                <option value="Tout">Tout</option>
                <option value="Uncompleted">Uncompleted</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            <div className="col-12 col-md-4">
              <input
                className="form-control form-control-sm"
                type="text"
                placeholder="Search item..."
                value={cherche}
                onChange={e => setCherche(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-4 d-flex justify-content-md-end">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm me-2"
                onClick={onVide}
              >
                Clear list
              </button>
              <button
                type="submit"
                className="btn btn-outline-primary btn-sm"
              >
                Reset filters
              </button>
            </div>
          </div>
        </div>

        <ul className="list-group list-group-flush">
          {AnyArray.map(elem => (
            <Item
              key={elem.id}
              item={elem}
              ondelete={deleteItem}
              onChangePacked={onChangePacked}
            />
          ))}
          {AnyArray.length === 0 && (
            <li className="list-group-item text-center text-muted">
              Aucun item trouvé.
            </li>
          )}
        </ul>
      </div>
    </form>
  );
}
export default PackingList;
