import React, {Component} from "react";
import './search-panel.css';


export default class SearchPanel extends Component{
   state = {
      term: ''
   };
   onSearchChange = (e) => {
      this.props.onSearchChange(e.target.value)
      this.setState({
         term: e.target.value
      });
   };
   render(){
      return (
         <input type="text" 
         className="form-control search-input" 
         placeholder='Type to search'
         onChange={this.onSearchChange}
         value= {this.state.term}/>
      );
   };
};
   
