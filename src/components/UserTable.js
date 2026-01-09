const UserTable = ({ users, onEdit, onDelete }) => {
  return (
    <table className="w-full mt-6 border">
      <thead>
        <tr className="bg-gray-200">
          <th className="border p-2">Name</th>
          <th className="border p-2">Email</th>
          <th className="border p-2">Age</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="4" className="text-center p-4">
              No users found
            </td>
          </tr>
        ) : (
          users.map((u) => (
            <tr key={u._id} className="text-center">
              <td className="border p-2">{u.name}</td>
              <td className="border p-2">{u.email}</td>
              <td className="border p-2">{u.age}</td>
              <td className="border p-2 space-x-3">
                <button
                  onClick={() => onEdit(u)}
                  className="text-blue-600 font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(u._id)}
                  className="text-red-600 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default UserTable;
