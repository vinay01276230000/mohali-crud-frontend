const UserForm = ({ form, setForm, editId, onSubmit }) => {
  return (
    <>
      <div className="grid grid-cols-3 gap-3 mb-4">
        <input
          className="border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />
        <input
          className="border p-2 rounded"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />
        <input
          className="border p-2 rounded"
          placeholder="Age"
          value={form.age}
          onChange={(e) =>
            setForm({ ...form, age: e.target.value })
          }
        />
      </div>

      <button
        onClick={onSubmit}
        className={`px-4 py-2 rounded text-white ${
          editId ? "bg-green-600" : "bg-blue-600"
        }`}
      >
        {editId ? "Update User" : "Add User"}
      </button>
    </>
  );
};

export default UserForm;
