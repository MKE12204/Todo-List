import React, {Component} from 'react';
import AppHeader from '../app-header';
import SearchPanel from '../search-panel';
import TodoList from '../todo-list';
import ItemStatusFilter from '../item-status-filter'
import ItemAddForm from '../item-add-form/item-add-form';
import './app.css';


export default class App extends Component {
    maxId = 100;
    
    state ={
    todoData: [],
    term: '',
    filter: 'All'
    };

    createTodoItem(label) {
        return {
            label,
            important: false,
            done: false,
            id: this.maxId++
        }
    };

    deleteItem=(id)=>{
        this.setState(({ todoData }) => {
            const idx = todoData.findIndex((el) => el.id === id);
            const newArray = [
                ...todoData.slice(0,idx),
                ...todoData.slice(idx + 1)
            ]; 
            return {
            todoData: newArray
        };    
        });
        
    };

    addForm = (text) => {
        const newItem = {
            label: text,
            important: false,
            id: this.maxId++
        };


        this.setState(({todoData}) => {
            const newArr = [
                ...todoData,
                newItem
            ];
            return{
                todoData: newArr
            };
        });
    };

    toggleProperty(arr, id,propName){
          const idx = arr.findIndex((el) => el.id === id);
          const oldItem = arr[idx];
          const newItem = {...oldItem, 
            [propName]:!oldItem[propName]};
          return [
          ...arr.slice(0,idx),
          newItem,
          ...arr.slice(idx + 1)
          ];
    };

    onToggleImportant = (id) => {
        this.setState(({todoData}) => {
            return{
            todoData: this.toggleProperty(this.state.todoData, id,'important')
          }
        });
    };

    onToggleDone = (id) => {
          this.setState(({todoData}) => {
            return{
            todoData: this.toggleProperty(this.state.todoData, id,'done')
          }
        });
    };

    onSearchChange = (term) => {
        this.setState({term});

    };

    searchItem = (items, term) => {
        if(term.length === 0){
            return items
        }

        return items.filter((item)=> {
            return item.label.toLowerCase().indexOf(term.toLowerCase()) > -1;
        });
    };

      onAll = () =>{
         this.setState({
            filter: 'All'
        });
    };

    onActive = () => {
        this.setState({
            filter: 'Active'
        });
    };
    
    onDone = () => {
        this.setState({
            filter: 'Done'
        });
    };

    filterItem = (items, filter) => {
                if(filter === 'All'){
                return items
                }else if(filter==='Active'){
                    return items.filter((item)=> {
                        return !item.done;
                    });
                }else if( filter === 'Done'){
                return items.filter((item) => {
                    return item.done
                });
            }
               
    };

    render(){
        const {todoData, term, filter} = this.state;
        const searchedItems = this.searchItem(todoData, term);
        const visItems = this.filterItem(searchedItems, filter);
        const doneCount = this.state.todoData.filter((el)=>el.done).length;
        const todoCount = this.state.todoData.length - doneCount;

        return(
            <div className='todo-app'>
                <AppHeader toDo={todoCount} done={doneCount} />
                <div className='top-panel d-flex'>
                <SearchPanel onSearchChange = {this.onSearchChange}/>
                <ItemStatusFilter 
                onAll={this.onAll}
                onActive={this.onActive}
                onDone={this.onDone}
                filter={filter}/>
                </div>
                <TodoList todos={visItems}
                onDeleted = {this.deleteItem}
                onToggleImportant = {this.onToggleImportant}
                onToggleDone = {this.onToggleDone}/>

                <ItemAddForm onAdd = {this.addForm}/>
            </div>
            );
        };
    }