"use strict";

let lignes = 0;
let total_points = 0;

let persons = [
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

function update_summary() {
    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");
    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Total point(s)= " + total_points;
}


function doInsert(nom, prenom, points) {
    lignes++;
    total_points += points;
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
    update_summary();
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
    tbody.querySelectorAll("tr").forEach(function (r, index) {
        r.cells[0].innerText = index + 1;
    });
    document.getElementById("chk_all").checked = false;
    update_summary();
}

// dupliquer les lignes cochées
function duplicateRow() {
    const tbody = document.querySelector("#tbody_persons");
    const checked = tbody.querySelectorAll(".col_chkbox input:checked");

    if (checked.length === 0) {
        window.alert("Sélectionnez au moins une ligne à dupliquer !");
        return;
    }

    const copies = [];
    checked.forEach(function (chk) {
        const row = chk.closest("tr");
        copies.push({
            nom: row.cells[1].innerText,
            prenom: row.cells[2].innerText,
            points: parseInt(row.cells[3].innerText)
        });
    });

    for (const c of copies) {
        persons.push(c);
        doInsert(c.nom, c.prenom, c.points);
    }

    document.getElementById("chk_all").checked = false;
    update_summary();
}

//tout sélectionner
function toggleAll() {
    const etat = document.getElementById("chk_all").checked;
    const rows = document.querySelectorAll("#tbody_persons tr");
    for (const row of rows) {
        if (row.style.display !== "none") {
            row.querySelector(".col_chkbox input").checked = etat;
        }
    }
}

//filtraage nom / prénom / id
function filterRows() {
    const terme = document.getElementById("search").value.trim().toLowerCase();
    const rows = document.querySelectorAll("#tbody_persons tr");
    for (const row of rows) {
        const texte = (
            row.cells[0].innerText + " " +
            row.cells[1].innerText + " " +
            row.cells[2].innerText
        ).toLowerCase();
        row.style.display = texte.includes(terme) ? "" : "none";
    }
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