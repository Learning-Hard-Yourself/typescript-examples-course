export type ListProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => string;
  keyExtractor: (item: T) => string | number;
  emptyMessage?: string;
};

export function List<T>(props: ListProps<T>): string {
  const { items, renderItem, keyExtractor, emptyMessage = "No items" } = props;

  if (items.length === 0) {
    return `<div class="empty">${emptyMessage}</div>`;
  }

  const listItems = items
    .map((item, index) =>
      `<li key="${keyExtractor(item)}">${renderItem(item, index)}</li>`
    )
    .join("\n");

  return `<ul class="list">\n${listItems}\n</ul>`;
}
