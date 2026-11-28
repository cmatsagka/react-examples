import { Component } from 'react';

class ClassInput extends Component {
	constructor(props) {
		super(props);

		this.state = {
			todos: ['Just some demo tasks', 'As an example'],
			inputVal: '',
		};

		this.handleInputChange = this.handleInputChange.bind(this);
		this.handleSubmit = this.handleSubmit.bind(this);
		this.handleDelete = this.handleDelete.bind(this);
		this.handleSaveEdit = this.handleSaveEdit.bind(this);
	}

	handleInputChange(e) {
		this.setState((state) => ({
			inputVal: e.target.value,
		}));
	}

	handleSubmit(e) {
		e.preventDefault();
		if (!this.state.inputVal.trim()) return;

		this.setState((state) => ({
			todos: state.todos.concat(state.inputVal),
			inputVal: '',
		}));
	}

	handleDelete(indexToDelete) {
		this.setState((state) => ({
			todos: state.todos.filter((_, index) => index !== indexToDelete),
		}));
	}

	handleSaveEdit(indexToSave, updatedText) {
		const trimmed = updatedText.trim();
		if (!trimmed) return;

		this.setState((state) => ({
			todos: state.todos.map((todo, index) =>
				index === indexToSave ? trimmed : todo
			),
		}));
	}

	render() {
		return (
			<section>
				<h3>{this.props.name}</h3>
				{/* The input field to enter To-Do's */}
				<form onSubmit={this.handleSubmit}>
					<label htmlFor="task-entry">Enter a task: </label>
					<input
						type="text"
						name="task-entry"
						value={this.state.inputVal}
						onChange={this.handleInputChange}
					/>
					<button type="submit">Submit</button>
				</form>
				<h4>All the tasks!</h4>
				{/* The list of all the To-Do's, displayed */}
				<Count count={this.state.todos.length} />
				<ul>
					{this.state.todos.map((todo, index) => (
						<TodoItem
							key={index}
							index={index}
							todo={todo}
							onSave={this.handleSaveEdit}
							onDelete={this.handleDelete}
						/>
					))}
				</ul>
			</section>
		);
	}
}

class Count extends Component {
	render() {
		return <p>Total tasks: {this.props.count}</p>;
	}
}

class TodoItem extends Component {
	constructor(props) {
		super(props);

		this.state = {
			isEditing: false,
			draft: props.todo,
		};

		this.handleStartEdit = this.handleStartEdit.bind(this);
		this.handleDraftChange = this.handleDraftChange.bind(this);
		this.handleReSubmit = this.handleReSubmit.bind(this);
	}

	handleStartEdit() {
		this.setState({
			isEditing: true,
			draft: this.props.todo,
		});
	}

	handleDraftChange(e) {
		this.setState({
			draft: e.target.value,
		});
	}

	handleReSubmit() {
		this.props.onSave(this.props.index, this.state.draft);
		this.setState({
			isEditing: false,
		});
	}

	render() {
		const { todo, index, onDelete } = this.props;
		const { isEditing, draft } = this.state;

		return (
			<li>
				{isEditing ? (
					<>
						<input
							type="text"
							value={draft}
							onChange={this.handleDraftChange}
						/>
						<button type="button" onClick={this.handleReSubmit}>
							Resubmit
						</button>
					</>
				) : (
					<>
						{todo}
						<button type="button" onClick={this.handleStartEdit}>
							Edit
						</button>
					</>
				)}
				<button type="button" onClick={() => onDelete(index)}>
					X
				</button>
			</li>
		);
	}
}

export default ClassInput;
