# Student Management UI

A browser-based registration demo using HTML, CSS and JavaScript. Add a record, see the student count update, and remove entries from the table without reloading.

## Run locally

[Download the ZIP](https://github.com/vamshi0011/Student-Management-System-UI/archive/refs/heads/main.zip) and extract it, or clone the repository.

```sh
git clone https://github.com/vamshi0011/Student-Management-System-UI.git
cd Student-Management-System-UI
```

Open [index.html](index.html) in your browser. Keep [style.css](style.css) and [script.js](script.js) in the same folder. No server or build tools are required.

## Try the registration flow

1. Select **Register New Student** and enter an invented name and roll number.
2. Select a department. Enter a GPA above 10 to check how the form handles invalid input.
3. Change the GPA to 8.50, save and check the row count.
4. Delete the first row and add another record. The new record receives a fresh ID even after deletion.

## Scope

Records are stored in memory. Reloading restores the sample rows. Use fictional records only. This interface has no authentication, persistent database or backend service.

## Credits

[Vamshi Badugu](https://github.com/vamshi0011) · [Project contributors](https://github.com/vamshi0011/Student-Management-System-UI/graphs/contributors) · [MIT licence](LICENSE)
