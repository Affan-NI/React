// import './App.css'

import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import Alert from '@mui/material/Alert';
function App() {
  return (
    <>
    
    <h1>Material UI Demo</h1>
      <Button variant="contained" >Click me!</Button>
      <Button variant="contained" disabled >Click me2!</Button>
      <Button variant="contained" color="success" size="small" >Click me3!</Button>
      <Button variant="contained" startIcon={<DeleteIcon />} >Delete</Button>
      <br />
      <Alert severity="error">Delete Button is given above.</Alert>
    </>
  )
}

export default App
