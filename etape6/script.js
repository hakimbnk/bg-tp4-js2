"use strict";

let lignes = 0;
let total_points = 0;


const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementById("tbody_persons");

    table.innerHTML += `
        <tr class="row">
            <td class="col_number">${num}</td>
            <td class="col_text">${nom}</td>
            <td class="col_text">${prenom}</td>
            <td class="col_number">${points}</td>
            <td class="col_chkbox"><input type="checkbox"/></td>
        </tr>`;
}

function doInsert(nom, prenom, points) {
    lignes++;
    total_points += points;
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
    update_summary();
}

function update_summary() {
    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");
    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Total point(s)= " + total_points;
}

function doNewData() {
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    const points = parseInt(elt_points.value); 

    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        window.alert("Formulaire incomplet !");
    } else {
        doInsert(nom, prenom, points);
        persons.push({ nom: nom, prenom: prenom, points: points });

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

function deleteRow() {
    if (lignes === 0) {
        window.alert("Le tableau est vide !");
        return;
    }

    const tbody = document.querySelector("#tbody_persons");
    const checked = tbody.querySelectorAll(".col_chkbox input:checked");

    if (checked.length === 0) {
        window.alert("Sélectionnez au moins une ligne !");
        return;
    }

    if (!window.confirm("Supprimer " + checked.length + " ligne(s) ?")) {
        return;
    }

    const rows = Array.from(tbody.querySelectorAll("tr"));

    let supprimees = 0; 
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        if (row.querySelector(".col_chkbox input").checked) {
            total_points -= parseInt(row.cells[3].innerText); 
            lignes--;
            persons.splice(i - supprimees, 1);
            supprimees++;
            row.remove();
        }
    }

    const restantes = tbody.querySelectorAll("tr");
    restantes.forEach(function (r, index) {
        r.cells[0].innerText = index + 1;
    });

    update_summary();
}

function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

function consoleTableau() {
    console.log(persons);
}

init();
