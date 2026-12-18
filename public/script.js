const map = document.getElementById('map');
const tooltip = document.getElementById('tooltip');

async function showMap(country) {
	const mapResponse = await fetch(`maps/${country}.svg`);
	const svg = await mapResponse.text();
	map.innerHTML = svg;

	const dataResponse = await fetch(`/api/regions/${country}`);
	const wineData = await dataResponse.json();

	const regions = map.querySelectorAll('.region');

	for (const region of regions) {
		const label = map.querySelector(`.label[data-region="${region.id}"]`);

		region.addEventListener('mouseenter', () => {
			bringToFront(region);
			label.classList.add('active');
			showTooltip(region.dataset.name, wineData[region.id]);
		});

		region.addEventListener('mousemove', (event) => {
			tooltip.style.left = `${event.clientX + 16}px`;
			tooltip.style.top = `${event.clientY + 16}px`;
		});

		region.addEventListener('mouseleave', () => {
			label.classList.remove('active');
			tooltip.hidden = true;
		});
	}
}

function showTooltip(name, info) {
	if (info) {
		tooltip.innerHTML = `
      <strong>${name}</strong>
      <p>Druer: ${info.grapes.join(', ')}</p>
      <p>Kjente viner: ${info.wines.join(', ')}</p>
    `;
	} else {
		tooltip.innerHTML = `
      <strong>${name}</strong>
      <p>Ingen informasjon ennå.</p>
    `;
	}

	tooltip.hidden = false;
}

function bringToFront(element) {
	const parent = element.parentNode;
	if (element !== parent.lastElementChild) {
		parent.appendChild(element);
	}
}

showMap('italy');
