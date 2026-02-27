import { useState, useEffect } from "react";

const Users = () => {
	const [users, setUsers] = useState([]);
	const [editingUser, setEditingUser] = useState(null);
	const [showCreateForm, setShowCreateForm] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		membershipType: "basic",
		age: "",
		active: true,
	});

	const fetchUsers = async () => {
		try {
			const response = await fetch("http://localhost:5000/api/users");
			const data = await response.json();
			setUsers(data);
		} catch (error) {
			console.error("Error fetching users:", error);
		}
	};

	useEffect(() => {
		//eslint-disable-next-line
		fetchUsers();
	}, []);

	const deleteUser = async (id) => {
		if (window.confirm("Are you sure you want to delete this user?")) {
			try {
				await fetch(`http://localhost:5000/api/users/${id}`, { method: "DELETE" });
				fetchUsers();
			} catch (error) {
				console.error("Error deleting user:", error);
			}
		}
	};

	const handleEditClick = (user) => {
		setEditingUser(user);
		setShowCreateForm(false);
		setFormData({
			name: user.name,
			email: user.email,
			membershipType: user.membershipType,
			age: user.age || "",
			active: user.active,
		});
	};

	const handleCreateClick = () => {
		setEditingUser(null);
		setShowCreateForm(true);
		setFormData({ name: "", email: "", membershipType: "basic", age: "", active: true });
	};

	const handleFormChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData({
			...formData,
			[name]: type === "checkbox" ? checked : value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const url = editingUser
			? `http://localhost:5000/api/users/${editingUser._id}`
			: "http://localhost:5000/api/users";
		const method = editingUser ? "PUT" : "POST";

		try {
			await fetch(url, {
				method: method,
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData),
			});
			setEditingUser(null);
			setShowCreateForm(false);
			fetchUsers();
			setFormData({ name: "", email: "", membershipType: "basic", age: "", active: true });
		} catch (error) {
			console.error(`Error ${editingUser ? "updating" : "creating"} user:`, error);
		}
	};

	return (
		<div>
			<h2>Users List</h2>
			<button onClick={handleCreateClick}>Add New User</button>
			<br />
			<br />
			<div>
				{users.map((user) => (
					<div key={user._id} className="data-item">
						<p>
							<b>Name:</b> {user.name}
						</p>
						<p>
							<b>Email:</b> {user.email}
						</p>
						<p>
							<b>Age:</b> {user.age}
						</p>
						<p>
							<b>Membership:</b> {user.membershipType}
						</p>
						<p>
							<b>Active:</b> {user.active ? "Yes" : "No"}
						</p>
						<button onClick={() => handleEditClick(user)}>Edit</button>
						<button onClick={() => deleteUser(user._id)}>Delete</button>
					</div>
				))}
			</div>

			{(showCreateForm || editingUser) && (
				<div>
					<h3>{editingUser ? "Edit User" : "Create New User"}</h3>
					<form onSubmit={handleSubmit}>
						<div>
							<label>Name:</label>
							<input
								type="text"
								name="name"
								value={formData.name}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Email:</label>
							<input
								type="email"
								name="email"
								value={formData.email}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Membership Type:</label>
							<select
								name="membershipType"
								value={formData.membershipType}
								onChange={handleFormChange}
								required
							>
								<option value="basic">Basic</option>
								<option value="premium">Premium</option>
								<option value="elite">Elite</option>
							</select>
						</div>
						<div>
							<label>Active:</label>
							<input
								type="checkbox"
								name="active"
								checked={formData.active}
								onChange={handleFormChange}
							/>
						</div>
						<div>
							<label>Age:</label>
							<input
								type="number"
								name="age"
								value={formData.age}
								onChange={handleFormChange}
								required
							/>
						</div>
						<button type="submit">{editingUser ? "Update User" : "Create User"}</button>
						<button
							type="button"
							onClick={() => {
								setEditingUser(null);
								setShowCreateForm(false);
							}}
						>
							Cancel
						</button>
					</form>
				</div>
			)}
		</div>
	);
};

export default Users;
