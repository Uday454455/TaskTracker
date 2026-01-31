export default function Progresstracker({tasks}) {
  const completedTasks = tasks.filter((t)=>t.completed).length;
  const totaltasks = tasks.length;
  const percenteage = totaltasks == 0 ? 0: (completedTasks/totaltasks) * 100;
    return(
        <div>
            <h1>Progress Tracker Component</h1>
            <div className="progress-tracker"></div>
            <p>{completedTasks} of {totaltasks} tasks completed</p> 
            <div className="progress-bar">
            <div 
            style={{width: `${percenteage}%` , height: '20px' , backgroundColor: 'green'}}
            ></div>
            </div>
        </div>
    );
}