
import test from "node:test";
import assert from "node:assert/strict";

import {
    createTask,
    filterTasks
} from "../src/js/task-utils.js";

// 1. teszt: Új feladat létrehozása
test("Új feladat sikeresen létrejön", () => {
    const task = createTask("Beadandó elkészítése");

    assert.equal(task.title, "Beadandó elkészítése");
    assert.equal(task.completed, false);
    assert.ok(task.id);
});

// 2. teszt: Üres feladat elutasítása
test("Üres feladat létrehozása hibát eredményez", () => {
    assert.throws(
        () => createTask("   "),
        /nem lehet üres/
    );
});

// 3. teszt: Túl hosszú feladat elutasítása
test("120 karakternél hosszabb feladat elutasítása", () => {
    const longTitle = "A".repeat(121);

    assert.throws(
        () => createTask(longTitle),
        /maximum 120 karakter/
    );
});

// 4. teszt: Aktív feladatok szűrése
test("Csak az aktív feladatokat jeleníti meg", () => {
    const tasks = [
        { id: "1", title: "Feladat 1", completed: false },
        { id: "2", title: "Feladat 2", completed: true }
    ];

    const result = filterTasks(tasks, "active");

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "1");
});

// 5. teszt: Teljesített feladatok szűrése
test("Csak a teljesített feladatokat jeleníti meg", () => {
    const tasks = [
        { id: "1", title: "Feladat 1", completed: false },
        { id: "2", title: "Feladat 2", completed: true }
    ];

    const result = filterTasks(tasks, "completed");

    assert.equal(result.length, 1);
    assert.equal(result[0].id, "2");
});

// 6. teszt: Összes feladat megjelenítése
test("Az összes szűrő minden feladatot visszaad", () => {
    const tasks = [
        { id: "1", title: "Feladat 1", completed: false },
        { id: "2", title: "Feladat 2", completed: true }
    ];

    const result = filterTasks(tasks, "all");

    assert.equal(result.length, 2);
});
