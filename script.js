function insert_Row() {
    //Write your code here
  let table = document.getElementById("sampleTable");
	let newRow = document.createElement("tr");

	let cell1 = document.createElement("td");
	let cell2 = document.createElement("td");

	cell1.innerText = "New Cell1";
	cell2.innerText = "New Cell2";

	newRow.appendChild(cell1);
	newRow.appendChild(cell2);

	table.children[0].prepend(newRow);
}
