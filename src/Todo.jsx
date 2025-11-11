import { Component } from "react";

export class Todo extends Component {
    state = {
        userInput: '',
        todoList: []
    }

    onChangeEvent(e) {
        this.setState({userInput: e})
    }
    
    addItem(input) {
        if (input === '') {
            alert("Please enter an action")
        } else {
        let listArray = this.state.todoList;
        listArray.push(input);
        this.setState ({ todoList: listArray, userInput: ""})
        }
    }

    deleteItem() {
        let listArray = this.state.todoList;
        listArray = [];
        this.setState({todoList: listArray})
    }

    crossedWord(event) {
        const li = event.target;
        li.classList.toggle("crossed")
    }

    onFormSubmit(e) {
        e.preventDefault();
    }

    render() {
        return (
            <form onSubmit={this.onFormSubmit}>
            <div className="container">
                <input type="text" 
                placeholder="What should you do?" 
                onChange={(e) => {this.onChangeEvent(e.target.value)}}
                value={this.state.userInput}/>
                <button className="add btn" onClick={() => this.addItem(this.state.userInput)}>add</button>
                <ul>
                    {this.state.todoList.map((item, index) => (
                        <li key={index} onClick={this.crossedWord}>{item}</li>
                    ))}
                </ul>
                <button className="delete btn" onClick={() => this.deleteItem()}>delete</button>
            </div>
            </form>
        )
    }
}