import "./App.css";

function App(){
    const array=[10,20,30]
    return (
        <div className="parent">{array.map((item) => (
            <div key={item}>
            <h1>hello{item}</h1>
        <h2>Anil {item}</h2>
        </div>
        ))}
        </div>
        )
    }
export default App