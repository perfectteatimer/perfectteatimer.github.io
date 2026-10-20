const destinations = [...document.querySelectorAll('#destinations button')];
const pins = [...document.querySelectorAll('#places g')];
function plotCity(id) {
  const button = destinations.find(el => el.dataset.place === id);
  if (button.getAttribute('aria-pressed') === 'true') return;
  destinations.forEach(city => city.setAttribute('aria-pressed', String(city === button)));
  get('selected-city').textContent = button.textContent;
  const point = pins[id].getAttribute('transform');
  get('destination').setAttribute('transform',point);
  get('highlight').setAttribute('href','#line-'+id);
  const {e:x, f:y} = pins[id].transform.baseVal.getItem(0).matrix;
  const labelY = y > 480 || Math.abs(x-447)<40 ? -38 : x < 300 ? 210-y : 65;
  const labelX = x > 840 ? -36 : x < 200 ? 0 : x < 350 ? 28 : 32;
  get('leader').setAttribute('d', 'M0 0L'+labelX+' '+(labelY>0 ? labelY-23 : labelY+8));
  get('city-name').setAttribute('x',labelX);
  get('city-name').setAttribute('y',labelY);
  get('city-name').textContent=button.textContent;
}
// Keep a 22px tap radius at every map size. Nearby cities share the space by distance.
const atlas = get('atlas');
function selectPin(event) {
  const screen = get('places').getScreenCTM();
  const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(screen.inverse());
  let closest, radius = 22 / screen.a;
  for (const pin of pins) {
    const {e:x, f:y} = pin.transform.baseVal.getItem(0).matrix;
    const distance = Math.hypot(point.x-x,point.y-y);
    if (distance <= radius) {
      closest = pin;
      radius = distance;
    }
  }
  atlas.classList.toggle('over-pin', Boolean(closest));
  if (closest) plotCity(closest.dataset.place);
}
atlas.addEventListener('click',selectPin);
atlas.addEventListener('pointermove',event => {
  if (event.pointerType === 'mouse') selectPin(event);
});
for (const el of destinations) {
  const select = () => plotCity(el.dataset.place);
  el.addEventListener('click',select);
  el.addEventListener('pointerenter',e=>{ if(e.pointerType==='mouse')select() });
  el.addEventListener('focus',select);
}
plotCity('17');
