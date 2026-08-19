import React from 'react';
import { useState } from 'react';

function App() {
  const [inpvalues, setinputvalue] = useState([]);

  function handeladd(e) {
    e.preventDefault();

    if (
      /^[a-zA-Z0-9]+( [a-zA-Z0-9]+)*$/.test(
        e.target.elements.title.value
      )
    ) {
      setinputvalue([
        ...inpvalues,
        e.target.elements.title.value
      ]);

      e.target.elements.title.value = "";
    } else {
      alert("Please enter letters or numbers with spaces between words");
    }
  }

  function handeldelete(e) {
    const itemToDelete =
      e.target.previousElementSibling.textContent;

    setinputvalue(
      inpvalues.filter(item => item !== itemToDelete)
    );
  }

  function handlechecked(e) {
    if (e.target.checked) {
      e.target.nextElementSibling.style.textDecoration = "line-through";
      e.target.nextElementSibling.style.opacity = "0.5";
    } else {
      e.target.nextElementSibling.style.textDecoration = "none";
      e.target.nextElementSibling.style.opacity = "1";
    }
  }

  return (
    <>
      <div className="min-vh-100 bg-light d-flex justify-content-center align-items-center p-3">

        <div
          className="bg-white shadow-lg rounded-4 p-4 p-md-5"
          style={{ width: "100%", maxWidth: "650px" }}
        >

          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="fw-bold mb-1">
              My Tasks
            </h1>

            <p className="text-muted mb-0">
              Organize your day and get things done.
            </p>
          </div>

          {/* Add Task */}
          <form
            onSubmit={(e) => handeladd(e)}
            className="d-flex gap-2 mb-4"
          >
            <input
              type="text"
              name="title"
              placeholder="Enter a new task..."
              className="form-control form-control-lg rounded-3"
            />

            <button
              type="submit"
              className="btn btn-dark px-4 rounded-3"
            >
              <i className="bi bi-plus-lg"></i>
              <span className="ms-2">Add</span>
            </button>
          </form>

          {/* Tasks */}
          <div>
            {inpvalues.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-clipboard-check fs-1"></i>

                <p className="mt-3 mb-0">
                  No tasks yet
                </p>

                <small>
                  Add your first task above.
                </small>
              </div>
            ) : (
              inpvalues.map((item, index) => (
                <div
                  key={index}
                  className="d-flex align-items-center justify-content-between bg-light rounded-3 p-3 mb-2"
                >

                  <div className="d-flex align-items-center gap-3">

                    <input
                      type="checkbox"
                      className="form-check-input fs-5 m-0"
                      onChange={(e) => handlechecked(e)}
                    />

                    <p className="mb-0 fw-medium">
                      {item}
                    </p>

                  </div>

                  <button
                    className="btn btn-sm btn-outline-danger border-0"
                    onClick={(e) => handeldelete(e)}
                  >
                    <i className="bi bi-trash3-fill"></i>
                  </button>

                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {inpvalues.length > 0 && (
            <div className="border-top mt-4 pt-3 text-muted small">
              <i className="bi bi-list-check me-1"></i>
              {inpvalues.length} task{inpvalues.length > 1 ? "s" : ""}
            </div>
          )}

        </div>

      </div>
    </>
  );
}

export default App;