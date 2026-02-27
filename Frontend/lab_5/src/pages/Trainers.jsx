import { useState, useEffect } from "react";

const Trainers = () => {
	const [trainers, setTrainers] = useState([]);
	const [editingTrainer, setEditingTrainer] = useState(null);
	const [showCreateForm, setShowCreateForm] = useState(false);
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		specialization: "",
		experienceYears: "",
		hourlyRate: "",
		available: true,
	});

	const fetchTrainers = async () => {
		try {
			const response = await fetch("http://localhost:5000/api/trainers");
			const data = await response.json();
			setTrainers(data);
		} catch (error) {
			console.error("Error fetching trainers:", error);
		}
	};

	useEffect(() => {
		//eslint-disable-next-line
		fetchTrainers();
	}, []);

	const deleteTrainer = async (id) => {
		if (window.confirm("Are you sure you want to delete this trainer?")) {
			try {
				await fetch(`http://localhost:5000/api/trainers/${id}`, { method: "DELETE" });
				fetchTrainers();
			} catch (error) {
				console.error("Error deleting trainer:", error);
			}
		}
	};

	const handleEditClick = (trainer) => {
		setEditingTrainer(trainer);
		setShowCreateForm(false);
		setFormData({
			name: trainer.name,
			email: trainer.email || "",
			specialization: trainer.specialization ? trainer.specialization.join(", ") : "",
			experienceYears: trainer.experienceYears || "",
			hourlyRate: trainer.hourlyRate || "",
			available: trainer.available !== undefined ? trainer.available : true,
		});
	};

	const handleCreateClick = () => {
		setEditingTrainer(null);
		setShowCreateForm(true);
		setFormData({
			name: "",
			email: "",
			specialization: "",
			experienceYears: "",
			hourlyRate: "",
			available: true,
		});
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
		const url = editingTrainer
			? `http://localhost:5000/api/trainers/${editingTrainer._id}`
			: "http://localhost:5000/api/trainers";
		const method = editingTrainer ? "PUT" : "POST";

		const payload = {
			...formData,
			specialization: formData.specialization
				.split(",")
				.map((s) => s.trim())
				.filter((s) => s !== ""),
		};

		try {
			await fetch(url, {
				method: method,
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			setEditingTrainer(null);
			setShowCreateForm(false);
			fetchTrainers();
			setFormData({
				name: "",
				email: "",
				specialization: "",
				experienceYears: "",
				hourlyRate: "",
				available: true,
			});
		} catch (error) {
			console.error(`Error ${editingTrainer ? "updating" : "creating"} trainer:`, error);
		}
	};

	return (
		<div>
			<h2>Trainers List</h2>
			<button onClick={handleCreateClick}>Add New Trainer</button>
			<br />
			<br />
			<div>
				{trainers.map((trainer) => (
					<div key={trainer._id} className="data-item">
						<p>
							<b>Name:</b> {trainer.name}
						</p>
						<p>
							<b>Email:</b> {trainer.email}
						</p>
						<p>
							<b>Specialization:</b> {trainer.specialization?.join(", ") || "None"}
						</p>
						<p>
							<b>Experience:</b> {trainer.experienceYears} years
						</p>
						<p>
							<b>Hourly Rate:</b> ${trainer.hourlyRate}
						</p>
						<p>
							<b>Available:</b> {trainer.available ? "Yes" : "No"}
						</p>
						<button onClick={() => handleEditClick(trainer)}>Edit</button>
						<button onClick={() => deleteTrainer(trainer._id)}>Delete</button>
					</div>
				))}
			</div>

			{(showCreateForm || editingTrainer) && (
				<div>
					<h3>{editingTrainer ? "Edit Trainer" : "Create New Trainer"}</h3>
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
							<label>Specialization:</label>
							<select
								name="specialization"
								multiple
								value={formData.specialization.split(", ").filter((s) => s !== "")}
								onChange={(e) => {
									const values = Array.from(
										e.target.selectedOptions,
										(option) => option.value,
									);
									setFormData({
										...formData,
										specialization: values.join(", "),
									});
								}}
								required
								style={{ height: "100px" }}
							>
								<option value="yoga">Yoga</option>
								<option value="cardio">Cardio</option>
								<option value="strength">Strength</option>
								<option value="pilates">Pilates</option>
								<option value="cross fit">Cross Fit</option>
							</select>
							<small>Hold Ctrl (or Cmd) to select multiple</small>
						</div>
						<div>
							<label>Experience (Years):</label>
							<input
								type="number"
								name="experienceYears"
								value={formData.experienceYears}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Hourly Rate ($):</label>
							<input
								type="number"
								name="hourlyRate"
								value={formData.hourlyRate}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Available:</label>
							<input
								type="checkbox"
								name="available"
								checked={formData.available}
								onChange={handleFormChange}
							/>
						</div>
						<button type="submit">
							{editingTrainer ? "Update Trainer" : "Create Trainer"}
						</button>
						<button
							type="button"
							onClick={() => {
								setEditingTrainer(null);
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

export default Trainers;
