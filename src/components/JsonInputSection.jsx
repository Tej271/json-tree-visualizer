import { useState } from 'react';

const JsonInputSection = () => {
  const [jsonString, setJsonString] = useState('');
  const [isValidJson, setIsValidJson] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');


  const handleChange = (event) => {
    const inputValue = event.target.value;
    setJsonString(inputValue);

    try {
      JSON.parse(inputValue);
      setIsValidJson(true);
      setErrorMessage('');
    } catch (e) {
      setIsValidJson(false);
      setErrorMessage(e);
    }
  };


  return (
    <div>
      <h2>Enter JSON Data:</h2>
      <textarea
        id="json-input"
        value={jsonString}
        onChange={handleChange}
        rows="10"
        cols="50"
        style={{ borderColor: isValidJson ? 'initial' : 'red', border: '2px solid' }}
      />
      {!isValidJson && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <button disabled={!isValidJson || jsonString.trim() === ''}
        style={{backgroundColor: '#0a0a23', color: 'white'}}
      >Submit</button>
    </div>
  )
}

export default JsonInputSection