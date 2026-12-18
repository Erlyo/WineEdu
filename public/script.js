const map = document.getElementById('map');

async function showMap(country) {
	const response = await fetch(`maps/${country}.svg`);
	const svg = await response.text();
	map.innerHTML = svg;

	const regions = map.querySelectorAll('.region');

	for (const region of regions) {
		const label = map.querySelector(`.label[data-region="${region.id}"]`);

		region.addEventListener('mouseenter', () => {
			bringToFront(region);
			label.classList.add('active');
		});

		region.addEventListener('mouseleave', () => {
			label.classList.remove('active');
		});
	}
}

function bringToFront(element) {
	const parent = element.parentNode;
	if (element !== parent.lastElementChild) {
		parent.appendChild(element);
	}
}

showMap('italy');
