import React, { Component } from 'react'

export default class AppClass extends Component {
    constructor(props) {
        super(props)

        this.state = {
            count: 0,
        }
    }

    increment = () => {
        this.setState

        ({ count: this.state.count + 1 })
    }

    decrement = () => {
        this.setState({ count: this.state.count - 1 })
    }
  render() {
    return (
      <div>AppClass</div>
    )
  }
}
