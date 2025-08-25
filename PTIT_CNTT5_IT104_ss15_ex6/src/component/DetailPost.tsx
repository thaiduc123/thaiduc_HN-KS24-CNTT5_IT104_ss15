import { Component } from "react";

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
}

export default class DetailPost extends Component<{ post: Post }> {
  render() {
    return (
      <div style={{borderBottom: "2px solid gray"}}>
        <p>ID:{this.props.post.id}</p>
        <p>TITLE: {this.props.post.title}</p>
        <p>Content: {this.props.post.content}</p>
        <p>Author: {this.props.post.author}</p>
      </div>
    );
  }
}