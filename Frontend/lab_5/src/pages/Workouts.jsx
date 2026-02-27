import { useState, useEffect, useCallback } from "react";

const Workouts = () => {
	const [workouts, setWorkouts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [editingWorkout, setEditingWorkout] = useState(null);
	const [showCreateForm, setShowCreateForm] = useState(false);
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		difficulty: "beginner",
		durationMinutes: "",
		type: "other",
	});

	const fetchWorkouts = useCallback(async () => {
		try {
			const response = await fetch("http://localhost:5000/api/workouts");
			const data = await response.json();
			setWorkouts(data);
		} catch (error) {
			console.error("Error fetching workouts:", error);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		fetchWorkouts();
	}, [fetchWorkouts]);

	const deleteWorkout = async (id) => {
		if (window.confirm("Are you sure you want to delete this workout?")) {
			try {
				await fetch(`http://localhost:5000/api/workouts/${id}`, { method: "DELETE" });
				fetchWorkouts();
			} catch (error) {
				console.error("Error deleting workout:", error);
			}
		}
	};

	const handleEditClick = (workout) => {
		setEditingWorkout(workout);
		setShowCreateForm(false);
		setFormData({
			title: workout.title,
			description: workout.description || "",
			difficulty: workout.difficulty,
			durationMinutes: workout.durationMinutes || "",
			type: workout.type || "other",
		});
	};

	const handleCreateClick = () => {
		setEditingWorkout(null);
		setShowCreateForm(true);
		setFormData({
			title: "",
			description: "",
			difficulty: "beginner",
			durationMinutes: "",
			type: "other",
		});
	};

	const handleFormChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const url = editingWorkout
			? `http://localhost:5000/api/workouts/${editingWorkout._id}`
			: "http://localhost:5000/api/workouts";
		const method = editingWorkout ? "PUT" : "POST";

		try {
			await fetch(url, {
				method: method,
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData),
			});
			setEditingWorkout(null);
			setShowCreateForm(false);
			fetchWorkouts();
			setFormData({
				title: "",
				description: "",
				difficulty: "beginner",
				durationMinutes: "",
				type: "other",
			});
		} catch (error) {
			console.error(`Error ${editingWorkout ? "updating" : "creating"} workout:`, error);
		}
	};

	if (loading) return <div>Loading...</div>;

	return (
		<div>
			<h2>Workouts List</h2>
			<button onClick={handleCreateClick}>Add New Workout</button>
			<br />
			<br />
			<div>
				{workouts.map((workout) => (
					<div key={workout._id} className="data-item">
						<p>
							<b>Title:</b> {workout.title}
						</p>
						<p>
							<b>Type:</b> {workout.type}
						</p>
						<p>
							<b>Difficulty:</b> {workout.difficulty}
						</p>
						<p>
							<b>Duration:</b> {workout.durationMinutes} mins
						</p>
						<p>
							<b>Description:</b> {workout.description}
						</p>
						<button onClick={() => handleEditClick(workout)}>Edit</button>
						<button onClick={() => deleteWorkout(workout._id)}>Delete</button>
					</div>
				))}
			</div>

			{(showCreateForm || editingWorkout) && (
				<div>
					<h3>{editingWorkout ? "Edit Workout" : "Create New Workout"}</h3>
					<form onSubmit={handleSubmit}>
						<div>
							<label>Title:</label>
							<input
								type="text"
								name="title"
								value={formData.title}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Description:</label>
							<textarea
								name="description"
								value={formData.description}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Difficulty:</label>
							<select
								name="difficulty"
								value={formData.difficulty}
								onChange={handleFormChange}
							>
								<option value="beginner">Beginner</option>
								<option value="intermediate">Intermediate</option>
								<option value="advanced">Advanced</option>
							</select>
						</div>
						<div>
							<label>Duration (Minutes):</label>
							<input
								type="number"
								name="durationMinutes"
								value={formData.durationMinutes}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Type:</label>
							<select name="type" value={formData.type} onChange={handleFormChange}>
								<option value="strength">Strength</option>
								<option value="cardio">Cardio</option>
								<option value="yoga">Yoga</option>
								<option value="pilates">Pilates</option>
								<option value="cross fit">Cross Fit</option>
								<option value="other">Other</option>
							</select>
						</div>
						<button type="submit">
							{editingWorkout ? "Update Workout" : "Create Workout"}
						</button>
						<button
							type="button"
							onClick={() => {
								setEditingWorkout(null);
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

export default Workouts;
