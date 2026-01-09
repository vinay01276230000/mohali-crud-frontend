import { useEffect, useState } from "react";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";
import {
  getUsersApi,
  addUserApi,
  updateUserApi,
  deleteUserApi,
} from "./services/userApi";

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
  });
  const [editId, setEditId] = useState(null);

  // GET USERS
  const fetchUsers = async () => {
    const res = await getUsersApi();
    setUsers(res.data.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CREATE & UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.age) return;

    if (editId) {
      await updateUserApi(editId, form);
      setEditId(null);
    } else {
      await addUserApi(form);
    }

    setForm({ name: "", email: "", age: "" });
    fetchUsers();
  };

  // EDIT
  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email,
      age: user.age,
    });
    setEditId(user._id); // MongoDB id
  };

  // DELETE
  const handleDelete = async (id) => {
    await deleteUserApi(id);
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">
          User CRUD 
        </h1>

        <UserForm
          form={form}
          setForm={setForm}
          editId={editId}
          onSubmit={handleSubmit}
        />

        <UserTable
          users={users}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;
