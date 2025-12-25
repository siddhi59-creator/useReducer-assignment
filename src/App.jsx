import { useReducer } from "react";

/* ---------- Initial State ---------- */
const initialState = {
  step: 1,
  formData: {
    name: "",
    email: "",
    username: "",
    password: ""
  },
  isSubmitted: false
};

/* ---------- Reducer ---------- */
function formReducer(state, action) {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value
        }
      };

    case "NEXT_STEP":
      return {
        ...state,
        step: state.step + 1
      };

    case "PREVIOUS_STEP":
      return {
        ...state,
        step: state.step - 1
      };

    case "SUBMIT_FORM":
      return {
        ...state,
        isSubmitted: true
      };

    case "RESET_FORM":
      return initialState;

    default:
      return state;
  }
}

/* ---------- Component ---------- */
export default function App() {
  const [state, dispatch] = useReducer(formReducer, initialState);

  /* ---------- Handlers ---------- */
  function handleChange(e) {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value
    });
  }

  function next() {
    dispatch({ type: "NEXT_STEP" });
  }

  function back() {
    dispatch({ type: "PREVIOUS_STEP" });
  }

  function submit() {
    dispatch({ type: "SUBMIT_FORM" });
  }

  function reset() {
    dispatch({ type: "RESET_FORM" });
  }

  /* ---------- UI ---------- */
  return (
    <div style={{ padding: "30px", maxWidth: "400px" }}>
      <h2>Multi-Step Registration</h2>

      {/* STEP 1 */}
      {state.step === 1 && (
        <>
          <h3>Step 1: Personal Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={state.formData.name}
            onChange={handleChange}
          />
          <br /><br />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={state.formData.email}
            onChange={handleChange}
          />
          <br /><br />

          <button onClick={next}>Next</button>
        </>
      )}

      {/* STEP 2 */}
      {state.step === 2 && (
        <>
          <h3>Step 2: Account Details</h3>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={state.formData.username}
            onChange={handleChange}
          />
          <br /><br />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={state.formData.password}
            onChange={handleChange}
          />
          <br /><br />

          <button onClick={back}>Back</button>{" "}
          <button onClick={next}>Next</button>
        </>
      )}

      {/* STEP 3 */}
      {state.step === 3 && !state.isSubmitted && (
        <>
          <h3>Step 3: Review & Submit</h3>

          <p><b>Name:</b> {state.formData.name}</p>
          <p><b>Email:</b> {state.formData.email}</p>
          <p><b>Username:</b> {state.formData.username}</p>

          <button onClick={back}>Back</button>{" "}
          <button onClick={submit}>Submit</button>
        </>
      )}

      {/* SUBMITTED */}
      {state.isSubmitted && (
        <>
          <h3>✅ Form Submitted Successfully</h3>
          <button onClick={reset}>Register Again</button>
        </>
      )}
    </div>
  );
}
