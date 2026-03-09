import axios from 'axios';

async function test() {
  try {
    const res = await axios.get('https://subastas.justiciacordoba.gob.ar/');
    console.log(res.data.substring(0, 1000));
  } catch (e) {
    console.error(e);
  }
}
test();
