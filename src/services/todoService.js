import axios from 'axios';

const BASE_URL = 'https://localhost:7228/api/Todo';

export const getAllTodos = () => axios.get(BASE_URL);

export const getTodoById = (id) => axios.get(`${BASE_URL}/${id}`);

export const createTodo = (todo) => axios.post(BASE_URL, todo);

export const updateTodo = (id, todo) => axios.put(`${BASE_URL}/${id}`, todo);

export const deleteTodo = (id) => axios.delete(`${BASE_URL}/${id}`);

export const searchTodos = (keyword) => 
    axios.get(`${BASE_URL}/search?keyword=${keyword}`);

export const getTodosByCategory = (category) => 
    axios.get(`${BASE_URL}/category/${category}`);