// Write your code here.
import {Component} from 'react'
import './index.css'

class LettersCalculator extends Component {
  state = {searchInput: ''}

  onChangeSearchInput = event => {
    this.setState({
      searchInput: event.target.value,
    })
  }

  render() {
    const {searchInput} = this.state
    return (
      <div className="bg-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/stop-watch-with-calculator-img.png"
          className="image"
          alt="letters calculator"
        />
        <div className="text-container">
          <h1 className="heading">Calculate the Letters you enter</h1>
          <p>
            <label className="label-text" htmlFor="searchInput">
              Enter the phrase
            </label>
          </p>
          <input
            value={searchInput}
            onChange={this.onChangeSearchInput}
            id="searchInput"
            type="text"
            placeholder="Enter the phrase"
          />
          <p className="word-count">No.of letters: {searchInput.length}</p>
        </div>
      </div>
    )
  }
}
export default LettersCalculator
