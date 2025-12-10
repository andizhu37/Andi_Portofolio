import '../css/Skill.css';  
import { Link } from 'react-router-dom';

function Skill() {
  return (
    <div className="skill-content">
      <h1>Skill Page</h1>
      <h2> Here is my project that I have made to improve my skill :</h2>
      <div className='skill-list'>
        <div>
          <h2> Anime List Web </h2>
          <p> A React-based web application that displays a list of anime using data from a public API. Features include anime search, detailed info, and a favorites list. Built with reusable components, efficient state management, and a modern, responsive UI. </p>
          <a href="https://anime-list-web-pink.vercel.app/" className='btn'>Go To Project</a>
        </div>
        <div>
          <h2> Indonesia Candi </h2>
          <p> A 3D educational game built with Unity, Players can learning about temple in Indonesia, answer quiz, and the game has interactive mechanics, character control, and optimized performance using C# scripting and Unity’s physics and animation systems. this app can be play in android. </p>
          <a href="https://greendi.itch.io/indonesia-candi" className='btn'>Go To Project</a>
        </div>
        <div>
          <h2>Calculator</h2>
          <p> Here is the example of my Simple Project calculator program </p>
          <Link to="/Calculator" className='btn'>Go To Project</Link>
          
          <h2>To Do List</h2>
          <p> Here is the example of my To Do List program </p>
          <Link to="/ToDoList" className='btn'>Go To Project</Link>
        </div>
      </div>
    </div>
  );
}

export default Skill;