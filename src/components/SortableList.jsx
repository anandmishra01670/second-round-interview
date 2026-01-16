import { useCallback, useState } from "react"

export default function SortableList() {

    const [itemInput, setItemInput] = useState("");
    const [items, setItems] = useState([]);
    const addItem = () => {
        setItems(prev => [...prev, itemInput]);
        setItemInput("");
    }

    const sortAscending = useCallback(() => {
        setItems(prev => [...prev].sort());

    }, []);



    const sortDescending = useCallback(() => {
        setItems(prev => [...prev].sort().reverse());
    }, []);

    const handleDelete = useCallback((itemToDelete) =>{
        let updatedItems = items.filter(item=> item !== itemToDelete);
        setItems(updatedItems);
    },[])

    return (
        <>
            <h1>Sortable List</h1>
            <input type="text" placeholder="Add a new item" value={itemInput}
                onChange={(e) => setItemInput(e.target.value)}
            />
            <div className="buttons">
                <button onClick={addItem}>Add Item</button>
                <button onClick={sortAscending}>Sort Ascending</button>
                <button onClick={sortDescending}>Sort Descending</button>
            </div>

            <ul>
                {items.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}
                        <button onClick={()=>handleDelete(item)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </>
    )
}