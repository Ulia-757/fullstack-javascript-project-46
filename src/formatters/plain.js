const isComplex = (value) => (
    typeof value === 'object' && value !== null
);

const formatValue = (value) => {
    if (isComplex(value)) {
        return '[complex value]';
    }

    if (typeof value === 'string') {
        return `'${value}'`;
    }

    return String(value);
};

const plain = (tree) => {
    const iter = (nodes, path) => nodes.flatMap((node) => {
        const property = path === '' ? node.key : `${path}.${node.key}`;

        switch (node.type) {
            case 'added':
                return `Property '${property}' was added with value: ${formatValue(node.value)}`;
            case 'removed':
                return `Property '${property}' was removed`;
            case 'changed':
                return `Property '${property}' was updated. From ${formatValue(node.value1)} to ${formatValue(node.value2)}`;
            case 'nested':
                return iter(node.children, property);
            case 'unchanged':
                return [];
            default:
                throw new Error(`Unknown type: ${node.type}`);
        }
    });

    return iter(tree, '').join('\n');
};

export default plain;