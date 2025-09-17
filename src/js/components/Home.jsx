import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const [inputValue, setInputValue] = useState("")
	const [lista, setLista] = useState([
		'Write',
		'Read',
		'Listen',
	])

	const handleInputChange = (e) => {
		setInputValue(e.target.value)
	}

	const handleKeyUp = (e) => {
		if (e.key === "Enter") {
			console.log("Se grega la tarea");
			setLista([...lista, inputValue])
			setInputValue("")
		}
	}
	const handleDelete = (index) => {
		console.log("Elimibar tarea ${index}");
		const nuevasTareas = lista.filter((_, i) => i !== index);
		setLista(nuevasTareas);
	}

	return (
		<div className="text-center">
			<h1>To-do List</h1>
			<form className="text-center" onSubmit={(e) => e.preventDefault()}>
				<input type="text" value={inputValue} onChange={handleInputChange} onKeyUp={handleKeyUp}
					placeholder="Escribe una tarea..."
				/>
			</form>
			<div>
				{lista.map((tarea, index) => (
					<p key={index}>{tarea}{" "}
						<span onClick={() => handleDelete(index)}>.  .  .  .  .  .  .X</span> </p>
				))}
				<p>Total de tareas por hacer: {lista.length}</p>
			</div>
		</div>
	);
};

export default Home;