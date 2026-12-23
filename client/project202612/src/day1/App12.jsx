import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function App(){

    return <>
        <Stack spacing={2} direction="row">
            <Button variant="text" size="large">Text</Button>
            <Button variant="contained" color="info">Contained</Button>
            <Button variant="outlined">Outlined</Button>
        </Stack>
    </>
}

export default App;