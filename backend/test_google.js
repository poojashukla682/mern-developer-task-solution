const google = require('googlethis');
async function test() {
  try {
    const res = await google.search('capital of india');
    console.log(res.knowledge_panel.description || res.results[0].description);
  } catch (err) {
    console.error(err);
  }
}
test();
