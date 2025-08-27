import React from 'react'
import "./list.css"

let placeholeder = document.createElement("li");
placeholeder.className = "placeholder";

class List extends React.Component {
  constructor(props) {
    super(props);
    this.state = { ...props };
  }

  //dragStart
  dragStart = (e) => {
    this.dragged = e.currentTarget;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", this.dragged);
  }

  //dragEnd
  dragEnd = (e) => {
    this.dragged.style.display = "block";
    this.dragged.parentNode.removeChild(placeholeder);

    //update state
    let data = this.state.colors;
    let from = Number(this.dragged.dataset.id);
    let to = Number(this.over.dataset.id);
    if(from < to) to--;
    // if(this.nodePlacement == "after") to++;

    data.splice(to, 0, data.splice(from, 1)[0]);
    this.setState({ colors: data });

  }

  //dragOver
  dragOver = (e) => {
    e.preventDefault();
    this.dragged.style.display = "none";
    if (e.target.className == "placeholder") return;
    this.over = e.target;
    e.target.parentNode.insertBefore(placeholeder, e.target);
  }

  render() {
    const listItems = this.state.colors.map((item, i) => {
      return (
        <li
           style = {{backgroundColor : item}}
          data-id={i}
          key={i}
          draggable="true"
          onDragStart = {this.dragStart.bind(this)} 
          onDragEnd = {this.dragEnd.bind(this)}   
          >
          {item}
        </li>
      );
    
    });
  
    return <ul 
    onDragOver = {this.dragOver.bind(this)}
    >{listItems}</ul>;
  }
}

export default List;

