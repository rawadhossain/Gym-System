import { useState, useEffect } from "react";

const Bookings = () => {
	const [bookings, setBookings] = useState([]);
	const [users, setUsers] = useState([]);
	const [trainers, setTrainers] = useState([]);
	const [showCreateForm, setShowCreateForm] = useState(false);
	const [formData, setFormData] = useState({
		user: "",
		trainer: "",
		workoutType: "strength",
		date: "",
		notes: "",
	});

	const fetchData = async () => {
		try {
			const [bookingsRes, usersRes, trainersRes] = await Promise.all([
				fetch("http://localhost:5000/api/bookings"),
				fetch("http://localhost:5000/api/users"),
				fetch("http://localhost:5000/api/trainers"),
			]);

			const [bookingsData, usersData, trainersData] = await Promise.all([
				bookingsRes.json(),
				usersRes.json(),
				trainersRes.json(),
			]);

			setBookings(bookingsData);
			setUsers(usersData);
			setTrainers(trainersData);
		} catch (error) {
			console.error("Error fetching data:", error);
		}
	};

	useEffect(() => {
		//eslint-disable-next-line
		fetchData();
	}, []);

	const handleFormChange = (e) => {
		setFormData({ ...formData, [e.target.name]: e.target.value });
	};

	const handleCreateClick = () => {
		setShowCreateForm(true);
		setFormData({
			user: "",
			trainer: "",
			workoutType: "strength",
			date: "",
			notes: "",
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await fetch("http://localhost:5000/api/bookings", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				setShowCreateForm(false);
				fetchData();
				setFormData({
					user: "",
					trainer: "",
					workoutType: "strength",
					date: "",
					notes: "",
				});
			} else {
				const errorData = await response.json();
				alert(`Error: ${errorData.message}`);
			}
		} catch (error) {
			console.error("Error creating booking:", error);
		}
	};

	return (
		<div>
			<h2>Bookings List</h2>
			<button onClick={handleCreateClick}>Create New Booking</button>
			<br />
			<br />
			<div>
				{bookings.map((booking) => (
					<div key={booking._id} className="data-item">
						<p>
							<b>User:</b> {booking.user?.name || "N/A"}
						</p>
						<p>
							<b>Trainer:</b> {booking.trainer?.name || "N/A"}
						</p>
						<p>
							<b>Workout Type:</b> {booking.workoutType}
						</p>
						<p>
							<b>Date & Time:</b> {new Date(booking.scheduleTime).toLocaleString()}
						</p>
						<p>
							<b>Status:</b> {booking.status}
						</p>
						<p>
							<b>Notes:</b> {booking.notes}
						</p>
					</div>
				))}
			</div>

			{showCreateForm && (
				<div>
					<h3>Create New Booking</h3>
					<form onSubmit={handleSubmit}>
						<div>
							<label>User:</label>
							<select
								name="user"
								value={formData.user}
								onChange={handleFormChange}
								required
							>
								<option value="">Select User</option>
								{users.map((u) => (
									<option key={u._id} value={u._id} name="user">
										{u.name} ({u.membershipType})
									</option>
								))}
							</select>
						</div>
						<div>
							<label>Trainer:</label>
							<select
								name="trainer"
								value={formData.trainer}
								onChange={handleFormChange}
								required
							>
								<option value="">Select Trainer</option>
								{trainers.map((t) => (
									<option key={t._id} value={t._id} name="trainer">
										{t.name} ({t.specialization?.join(", ") || "None"})
									</option>
								))}
							</select>
						</div>
						<div>
							<label>Workout Type:</label>
							<select
								name="workoutType"
								value={formData.workoutType}
								onChange={handleFormChange}
								required
							>
								<option value="strength">Strength</option>
								<option value="cardio">Cardio</option>
								<option value="yoga">Yoga</option>
								<option value="pilates">Pilates</option>
								<option value="cross fit">Cross Fit</option>
								<option value="other">Other</option>
							</select>
						</div>
						<div>
							<label>Schedule Time:</label>
							<input
								type="datetime-local"
								name="date"
								value={formData.date}
								onChange={handleFormChange}
								required
							/>
						</div>
						<div>
							<label>Notes:</label>
							<textarea
								name="notes"
								value={formData.notes}
								onChange={handleFormChange}
							/>
						</div>
						<button type="submit">Create Booking</button>
						<button type="button" onClick={() => setShowCreateForm(false)}>
							Cancel
						</button>
					</form>
				</div>
			)}
		</div>
	);
};

export default Bookings;
