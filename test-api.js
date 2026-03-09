import axios from 'axios';

async function test() {
  try {
    const res = await axios.post('http://localhost:3000/api/subastas/sync/cordoba');
    console.log(res.data);
  } catch (e) {
    console.error(e.message);
  }
}
test();
