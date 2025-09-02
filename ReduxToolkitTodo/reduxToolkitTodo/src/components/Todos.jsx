import { useSelector,useDispatch } from "react-redux";
import { useState } from "react";
import { addTodo, removeTodo,updateTodo } from "../features/todo/todoSlice";

function Todos() {
  const todos = useSelector(state => state.todo.todos);
  const[editText,setEditText]=useState('');
  const[editId,setEditId]=useState('');
  const dispatch=useDispatch();

  function editTextHandler(id){
    if (editText.trim() !== '') {
      dispatch(updateTodo({id,text:editText}))
      setEditId(null);
      setEditText('');
    }
  }
  function handleEdit(todo){
    setEditId(todo.id);
    setEditText(todo.text);
  }
  function handleDelete(id){
    dispatch(removeTodo(id));
  }
  return (
    <div>
      <ul>
        {todos.map((todo)=>(
          <li key={todo.id}>
            {editId==todo.id ?(
              <>
                <input type="text" placeholder="Enter Your Todo" value={editText} onChange={(e)=>{setEditText(e.target.value)}} />
                <button type="button" onClick={()=>editTextHandler(todo.id)}>Save</button>
              </>
              

            ):(
              <>
                <div>{todo.text}</div>
                <button onClick={()=>handleEdit(todo)}>Edit</button>
                <button onClick={()=>handleDelete(todo.id)}>Delete</button>
              </>
              

            )}

          </li>
        ))
        }
      </ul>
      
    </div>
  )
}

export default Todos
