import RubberSegment from './bits/RubberSegment';

const names = { research: 'Research', guides: 'Guides', 'threat-intel': 'Threat intel' };

export default function ArchiveFilter({ categories }) {
  const items = [{value:'all', label:'All'}, ...categories.map(value => ({value, label:names[value] ?? value}))];
  function filter(value) {
    for (const section of document.querySelectorAll('#archive [data-category]')) {
      section.hidden = value !== 'all' && section.dataset.category !== value;
    }
  }
  return <div className="mb-5">
    <RubberSegment items={items} aria-label="Filter archive by category" onChange={filter}
      equalSlots={false} trackColor="var(--secondary)" thumbColor="var(--foreground)"
      textColor="var(--foreground)" activeTextColor="var(--background)" />
  </div>;
}
