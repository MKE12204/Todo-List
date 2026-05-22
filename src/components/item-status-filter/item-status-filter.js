import React, {Component}  from "react";
import './item-status-filter.css'

export default class ItemStatusFilter extends Component{ 
    onAll = () =>{
        this.props.onAll();
    };

    onActive = () => {
        this.props.onActive();
    };
    
    onDone = () => {
        this.props.onDone();
    };
    render(){
        const {filter} = this.props
        const allI = filter === 'All' ? 'btn-info' : 'btn-outline-secondary'
        const allActive = filter === 'Active' ? 'btn-info' : 'btn-outline-secondary'
        const allDone = filter === 'Done' ? 'btn-info' : 'btn-outline-secondary'

        return (
            <div className='btn-group'>
                <button type="button"
                    className={`btn ${allI}`}
                    onClick={this.onAll}>All</button>
                <button type='button'
                    className={`btn ${allActive}`}
                    onClick={this.onActive}>Active</button>
                <button type='button'
                    className={`btn ${allDone}`}
                    onClick={this.onDone}>Done</button>
            </div>
        )     
    }
}



