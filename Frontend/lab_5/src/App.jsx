import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Users from "./pages/Users";
import Trainers from "./pages/Trainers";
import Workouts from "./pages/Workouts";
import Bookings from "./pages/Bookings";

function App() {
	return (
		<Router>
			<div>
				<nav>
					<ul>
						<li>
							<Link to="/">Home</Link>
						</li>
						<li>
							<Link to="/users">Users</Link>
						</li>
						<li>
							<Link to="/trainers">Trainers</Link>
						</li>
						<li>
							<Link to="/workouts">Workouts</Link>
						</li>
						<li>
							<Link to="/bookings">Bookings</Link>
						</li>
					</ul>
				</nav>

				<Routes>
					<Route path="/" element={<h2>Welcome to Gym Management System</h2>} />
					<Route path="/users" element={<Users />} />
					<Route path="/trainers" element={<Trainers />} />
					<Route path="/workouts" element={<Workouts />} />
					<Route path="/bookings" element={<Bookings />} />
				</Routes>
			</div>
		</Router>
	);
}

export default App;
