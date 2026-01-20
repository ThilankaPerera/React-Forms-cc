import React from 'react';
import '../ExpenseForm.css';

class ExpenseForm extends React.Component {
  constructor(props) {
    super(props);

    // INITIAL STATE (IMPORTANT)
    this.state = {
      item: {
        name: '',
        amount: '',
        date: '',
        category: ''
      }
    };

    // BIND HANDLERS
    this.handleNameChange = this.handleNameChange.bind(this);
    this.handleAmountChange = this.handleAmountChange.bind(this);
    this.handleDateChange = this.handleDateChange.bind(this);
    this.handleCategoryChange = this.handleCategoryChange.bind(this);
  }

  handleNameChange(e) {
    this.setState({
      item: { ...this.state.item, name: e.target.value }
    });
  }

  handleAmountChange(e) {
    this.setState({
      item: { ...this.state.item, amount: e.target.value }
    });
  }

  handleDateChange(e) {
    this.setState({
      item: { ...this.state.item, date: e.target.value }
    });
  }

  handleCategoryChange(e) {
    this.setState({
      item: { ...this.state.item, category: e.target.value }
    });
  }

  onSubmit = (e) => {
    e.preventDefault();
    alert(JSON.stringify(this.state.item, null, 2));
  };

  render() {
    return (
      <div id="expenseForm">
        <form onSubmit={this.onSubmit}>

          <label htmlFor="name">Title</label>
          <input
            type="text"
            id="name"
            value={this.state.item.name}
            onChange={this.handleNameChange}
          />

          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            id="amount"
            value={this.state.item.amount}
            onChange={this.handleAmountChange}
          />

          <label htmlFor="date">Spend Date</label>
          <input
            type="date"
            id="date"
            value={this.state.item.date}
            onChange={this.handleDateChange}
          />

          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={this.state.item.category}
            onChange={this.handleCategoryChange}
          >
            <option value="">Select</option>
            <option value="Food">Food</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Academic">Academic</option>
          </select>

          <input type="submit" value="Submit" />
        </form>
      </div>
    );
  }
}

export default ExpenseForm;
