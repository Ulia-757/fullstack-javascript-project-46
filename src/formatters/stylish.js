const indentSize = 4;

const getIndent = (depth) => ' '.repeat(depth * indentSize - 2);

const stringify = (value, depth) => {
    if (!(typeof value === 'object' && value !== null && !Array.isArray(value))) {
        return String(value);
    }

    const indent = ' '.repeat(depth * indentSize);
    const bracketIndent = ' '.repeat((depth - 1) * indentSize);

    const lines = Object.entries(value).map(
        ([key, val]) => `${indent}${key}: ${stringify(val, depth + 1)}`,
    );

    return ['{', ...lines, `${bracketIndent}}`].join('\n');
};

const stylish = (tree) => {
    const iter = (nodes, depth) => {
        const indent = getIndent(depth);

        return nodes.flatMap((node) => {
            switch (node.type) {
                case 'added':
                    return `${indent}+ ${node.key}: ${stringify(node.value, depth + 1)}`;
                case 'removed':
                    return `${indent}- ${node.key}: ${stringify(node.value, depth + 1)}`;
                case 'unchanged':
                    return `${indent}  ${node.key}: ${stringify(node.value, depth + 1)}`;
                case 'changed':
                    return [
                        `${indent}- ${node.key}: ${stringify(node.value1, depth + 1)}`,
                        `${indent}+ ${node.key}: ${stringify(node.value2, depth + 1)}`,
                    ];
                case 'nested':
                    return `${indent}  ${node.key}: {\n${iter(node.children, depth + 1).join('\n')}\n${' '.repeat(depth * indentSize)}}`;
                default:
                    throw new Error(`Unknown type: ${node.type}`);
            }
        });
    };

    return `{\n${iter(tree, 1).join('\n')}\n}`;
};

export default stylish;