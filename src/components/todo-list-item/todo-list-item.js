import React, {Component} from "react";
import './todo-list-item.css';

export default class TodoListItem  extends Component{
    render(){
    const {label, onDeleted, 
        onToggleDone,
        onToggleImportant, 
        important, done} = this.props;

    let classNames = 'todo-list-item'
    if(done) {
        classNames += ' done'
    };

    if(important){
        classNames += ' important'
    }
    return (
    <span className= {classNames}>
    <span className="todo-list-item-label" 
    onClick={onToggleDone}> { label } </span>
    <span className="todo-list-item-buttons">
    <button type="button" className="btn btn-outline-success btn-sm float-right"
    onClick={onToggleImportant}>
            <i className="fa fa-exclamation"></i>
        </button>

    <button type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={onDeleted}>
        <i className="bi bi-trash"></i>
      </button> 
      </span>
    </span>
    );
    };
}




