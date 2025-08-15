import { useEffect, useState } from "react";
import { Container, Row, Col, Button, Form, Table, Modal } from "react-bootstrap";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaEdit, FaTrash  } from "react-icons/fa";
import { MdAddTask } from "react-icons/md";


function Landing() {
  const [todos, setTodos] = useState([]);
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [editData, setEditData] = useState({ id: null, title: "", description: "", status: "pending" });
  const [showEditModal, setShowEditModal] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // Redirect if not logged in
  useEffect(() => {
    if (!token) navigate("/signin");
  }, [token, navigate]);

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Add Todo
  const handleAddTodo = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/todos", formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData({ title: "", description: "" });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Todo
  const handleDeleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/todos/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  // Open Edit Modal
  const handleEditClick = (todo) => {
    setEditData(todo);
    setShowEditModal(true);
  };

  // Update Todo
  const handleUpdateTodo = async () => {
    try {
      await axios.put(`http://localhost:5000/api/todos/${editData._id}`, editData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShowEditModal(false);
      fetchTodos();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <Container className="mt-5 mb-4 min-height: 100vh pb-5">
        

        {/* Add Todo Form */}
        <Form onSubmit={handleAddTodo} className="mb-4">
          <Row>
            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </Col>
            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Col>
            <Col md={4}>
              <Button type="submit" variant="primary">Add Todo <MdAddTask /></Button>
            </Col>
          </Row>
        </Form>

        {/* Todo Table */}
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {todos.length > 0 ? todos.map(todo => (
              <tr key={todo._id}>
                <td>{todo.title}</td>
                <td>{todo.description}</td>
                <td>{todo.status}</td>
                <td>
                  <Button size="sm" variant="warning" className="me-2" onClick={() => handleEditClick(todo)}>Edit <FaEdit /></Button>
                  <Button size="sm" variant="danger" onClick={() => handleDeleteTodo(todo._id)}>Delete <FaTrash /></Button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="4" className="text-center">No todos found</td>
              </tr>
            )}
          </tbody>
        </Table>

        {/* Edit Todo Modal */}
        <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Edit Todo</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  type="text"
                  value={editData.description}
                  onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                />
              </Form.Group>
              <Form.Group>
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={editData.status}
                  onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                >
                  <option className="text-danger" value="pending">Pending</option>
                  <option className="text-success" value="completed">Completed</option>
                </Form.Select>
              </Form.Group>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
            <Button variant="primary" onClick={handleUpdateTodo}>Save Changes</Button>
          </Modal.Footer>
        </Modal>
      </Container>

      <Footer />
    </>
  );
}

export default Landing;
