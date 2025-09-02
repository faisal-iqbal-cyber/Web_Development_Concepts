import 'bootstrap/dist/css/bootstrap.min.css';

import { useState, useCallback, useEffect, useRef } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap'; // Importing React Bootstrap components

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState('');

  // useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@#$%^&*-_+=[]{}~`';

    for (let i = 0; i < length; i++) {  // Starting from 0 for better readability
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);
 
  passwordRef.current?.select()
 passwordRef.current?.setSelectionRange(0,99)
 window.navigator.clipboard.writeText(password)

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed,passwordGenerator]);

  return (
    <Container className="bg-light my-4 py-5 rounded">
      <h1 className="text-center text-black mb-4">Password Generator</h1>

      <Row className="mb-4">
        <Col xs={12} md={8} className="mx-auto">
          <Form.Group className="d-flex align-items-center">
            <input 
              type="text"
              className ="form-control me-2"
              value={password}
              placeholder="Password"
              readOnly
              ref={passwordRef}
              
            />
            <Button variant="primary" onClick={copyPasswordToClipboard}>
              Copy
            </Button>
          </Form.Group>
        </Col>
      </Row>

      <Row >
        <Col>
          <Form.Label>Length: {length}</Form.Label>
          <Form.Range
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </Col>

        <Col>
          <Form.Check
            type="checkbox"
            label="Numbers"
            checked={numberAllowed}
            onChange={() => setNumberAllowed((prev) => !prev)}
          />
        </Col>

        <Col>
          <Form.Check
            type="checkbox"
            label="Special Characters"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
          />
        </Col>
      </Row>
    </Container>
  );
}

export default App;
