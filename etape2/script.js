"use strict";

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
